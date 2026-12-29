(()=>{var Th=0,Kl=1,Ah=2;var Rc=1,ul=2,Cn=3,$n=0,ft=1,Dt=2;var qn=0,$i=1,jl=2,Ql=3,e0=4,Rh=5,pi=100,Ch=101,Ph=102,t0=103,n0=104,Lh=200,Ih=201,Dh=202,Uh=203,ya=204,Ma=205,Nh=206,Oh=207,Fh=208,Bh=209,zh=210,Hh=211,kh=212,Vh=213,Gh=214,Wh=0,Xh=1,qh=2,Ur=3,Yh=4,Zh=5,Jh=6,$h=7,Cc=0,Kh=1,jh=2,Yn=0,Qh=1,eu=2,tu=3,nu=4,iu=5;var Pc=300,Qi=301,es=302,Sa=303,ba=304,mo=306,ts=1e3,on=1001,Ea=1002,At=1003,i0=1004;var Bo=1005;var _t=1006,su=1007;var Ds=1008;var Zn=1009,ru=1010,ou=1011,dl=1012,Lc=1013,Xn=1014,gn=1015,Us=1016,Ic=1017,Dc=1018,gi=1020,au=1021,an=1023,lu=1024,cu=1025,_i=1026,ns=1027,fl=1028,Uc=1029,hu=1030,Nc=1031,Oc=1033,zo=33776,Ho=33777,ko=33778,Vo=33779,s0=35840,r0=35841,o0=35842,a0=35843,Fc=36196,l0=37492,c0=37496,h0=37808,u0=37809,d0=37810,f0=37811,p0=37812,m0=37813,g0=37814,_0=37815,x0=37816,v0=37817,y0=37818,M0=37819,S0=37820,b0=37821,Go=36492,E0=36494,w0=36495,uu=36283,T0=36284,A0=36285,R0=36286;var Nr=2300,Or=2301,Wo=2302,C0=2400,P0=2401,L0=2402;var Bc=3e3,xi=3001,du=3200,pl=3201,ml=0,fu=1,Kt="",ot="srgb",In="srgb-linear",gl="display-p3",go="display-p3-linear",Fr="linear",st="srgb",Br="rec709",zr="p3";var Li=7680;var I0=519,pu=512,mu=513,gu=514,zc=515,_u=516,xu=517,vu=518,yu=519,D0=35044;var U0="300 es",wa=1035,Ln=2e3,Hr=2001,Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xo=Math.PI/180,Ta=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function Mu(i,e){return(i%e+e)%e}function qo(i,e,t){return(1-t)*i+t*e}function N0(i){return(i&i-1)===0&&i!==0}function Aa(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ss(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],g=s[0],m=s[3],p=s[6],y=s[1],x=s[4],S=s[7],E=s[2],A=s[5],I=s[8];return r[0]=a*g+o*y+l*E,r[3]=a*m+o*x+l*A,r[6]=a*p+o*S+l*I,r[1]=c*g+h*y+u*E,r[4]=c*m+h*x+u*A,r[7]=c*p+h*S+u*I,r[2]=d*g+f*y+_*E,r[5]=d*m+f*x+_*A,r[8]=d*p+f*S+_*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,_=t*u+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=u*g,e[1]=(s*c-h*n)*g,e[2]=(o*n-s*a)*g,e[3]=d*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Yo.makeScale(e,t)),this}rotate(e){return this.premultiply(Yo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yo=new Ve;function Hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Su(){let i=kr("canvas");return i.style.display="block",i}var O0={};function Cs(i){i in O0||(O0[i]=!0,console.warn(i))}var F0=new Ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),B0=new Ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),lr={[In]:{transfer:Fr,primaries:Br,toReference:i=>i,fromReference:i=>i},[ot]:{transfer:st,primaries:Br,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[go]:{transfer:Fr,primaries:zr,toReference:i=>i.applyMatrix3(B0),fromReference:i=>i.applyMatrix3(F0)},[gl]:{transfer:st,primaries:zr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(B0),fromReference:i=>i.applyMatrix3(F0).convertLinearToSRGB()}},bu=new Set([In,go]),et={enabled:!0,_workingColorSpace:In,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(i){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!i},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!bu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=lr[e].toReference,s=lr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return lr[i].primaries},getTransfer:function(i){return i===Kt?Fr:lr[i].transfer}};function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ii,Vr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ii===void 0&&(Ii=kr("canvas")),Ii.width=e.width,Ii.height=e.height;let n=Ii.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ii}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eu=0,Gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=cs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jo(s[a].image)):r.push(Jo(s[a]))}else r=Jo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wu=0,Wt=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=on,s=on,r=_t,a=Ds,o=an,l=Zn,c=i.DEFAULT_ANISOTROPY,h=Kt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=cs(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Cs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===xi?ot:Kt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ts:e.x=e.x-Math.floor(e.x);break;case on:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ts:e.y=e.y-Math.floor(e.y);break;case on:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Cs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ot?xi:Bc}set encoding(e){Cs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===xi?ot:Kt}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Pc;Wt.DEFAULT_ANISOTROPY=1;var it=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,S=(f+1)/2,E=(p+1)/2,A=(h+d)/4,I=(u+g)/4,O=(_+m)/4;return x>S&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=I/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=O/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=I/r,s=O/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ra=class extends Kn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Cs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===xi?ot:Kt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Gr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wr=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ca=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],g=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=g;return}if(u!==g||l!==d||c!==f||h!==_){let m=1-o,p=l*d+c*f+h*_+u*g,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let E=Math.sqrt(x),A=Math.atan2(E,p*y);m=Math.sin(m*A)/E,o=Math.sin(o*A)/E}let S=o*y;if(l=l*m+d*S,c=c*m+f*S,h=h*m+_*S,u=u*m+g*S,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*f-c*d,e[t+1]=l*_+h*d+c*u-o*f,e[t+2]=c*_+h*f+o*d-l*u,e[t+3]=h*_-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this._onChangeCallback(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(z0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(z0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $o.copy(this).projectOnVector(e),this.sub($o)}reflect(e){return this.sub($o.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$o=new C,z0=new jn,Un=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)),cr.applyMatrix4(e.matrixWorld),this.union(cr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),hr.subVectors(this.max,bs),Di.subVectors(e.a,bs),Ui.subVectors(e.b,bs),Ni.subVectors(e.c,bs),Hn.subVectors(Ui,Di),kn.subVectors(Ni,Ui),ci.subVectors(Di,Ni);let t=[0,-Hn.z,Hn.y,0,-kn.z,kn.y,0,-ci.z,ci.y,Hn.z,0,-Hn.x,kn.z,0,-kn.x,ci.z,0,-ci.x,-Hn.y,Hn.x,0,-kn.y,kn.x,0,-ci.y,ci.x,0];return!Ko(t,Di,Ui,Ni,hr)||(t=[1,0,0,0,1,0,0,0,1],!Ko(t,Di,Ui,Ni,hr))?!1:(ur.crossVectors(Hn,kn),t=[ur.x,ur.y,ur.z],Ko(t,Di,Ui,Ni,hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},En=[new C,new C,new C,new C,new C,new C,new C,new C],nn=new C,cr=new Un,Di=new C,Ui=new C,Ni=new C,Hn=new C,kn=new C,ci=new C,bs=new C,hr=new C,ur=new C,hi=new C;function Ko(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hi.fromArray(i,r);let o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Tu=new Un,Es=new C,jo=new C,Ns=class{constructor(e=new C,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(jo)),this.expandByPoint(Es.copy(e.center).sub(jo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},wn=new C,Qo=new C,dr=new C,Vn=new C,ea=new C,fr=new C,ta=new C,is=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qo.copy(e).add(t).multiplyScalar(.5),dr.copy(t).sub(e).normalize(),Vn.copy(this.origin).sub(Qo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(dr),o=Vn.dot(this.direction),l=-Vn.dot(dr),c=Vn.lengthSq(),h=Math.abs(1-a*a),u,d,f,_;if(h>0)if(u=a*l-o,d=a*o-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qo).addScaledVector(dr,d),f}intersectSphere(e,t){wn.subVectors(e.center,this.origin);let n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,n,s,r){ea.subVectors(t,e),fr.subVectors(n,e),ta.crossVectors(ea,fr);let a=this.direction.dot(ta),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,e);let l=o*this.direction.dot(fr.crossVectors(Vn,fr));if(l<0)return null;let c=o*this.direction.dot(ea.cross(Vn));if(c<0||l+c>a)return null;let h=-o*Vn.dot(ta);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,_,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,_,g,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,_,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),a=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,_=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+_*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,_=c*h,g=c*u;t[0]=d+g*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,_=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,_=o*h,g=o*u;t[0]=l*h,t[4]=_*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,_=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=_*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+_,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,f=a*c,_=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=f*u-_,t[2]=_*u-f,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Au,e,Ru)}lookAt(e,t,n){let s=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Gn.crossVectors(n,qt),Gn.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Gn.crossVectors(n,qt)),Gn.normalize(),pr.crossVectors(qt,Gn),s[0]=Gn.x,s[4]=pr.x,s[8]=qt.x,s[1]=Gn.y,s[5]=pr.y,s[9]=qt.y,s[2]=Gn.z,s[6]=pr.z,s[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],y=n[3],x=n[7],S=n[11],E=n[15],A=s[0],I=s[4],O=s[8],v=s[12],w=s[1],F=s[5],G=s[9],j=s[13],P=s[2],k=s[6],R=s[10],D=s[14],z=s[3],N=s[7],H=s[11],W=s[15];return r[0]=a*A+o*w+l*P+c*z,r[4]=a*I+o*F+l*k+c*N,r[8]=a*O+o*G+l*R+c*H,r[12]=a*v+o*j+l*D+c*W,r[1]=h*A+u*w+d*P+f*z,r[5]=h*I+u*F+d*k+f*N,r[9]=h*O+u*G+d*R+f*H,r[13]=h*v+u*j+d*D+f*W,r[2]=_*A+g*w+m*P+p*z,r[6]=_*I+g*F+m*k+p*N,r[10]=_*O+g*G+m*R+p*H,r[14]=_*v+g*j+m*D+p*W,r[3]=y*A+x*w+S*P+E*z,r[7]=y*I+x*F+S*k+E*N,r[11]=y*O+x*G+S*R+E*H,r[15]=y*v+x*j+S*D+E*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+g*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],_=e[12],g=e[13],m=e[14],p=e[15],y=u*m*c-g*d*c+g*l*f-o*m*f-u*l*p+o*d*p,x=_*d*c-h*m*c-_*l*f+a*m*f+h*l*p-a*d*p,S=h*g*c-_*u*c+_*o*f-a*g*f-h*o*p+a*u*p,E=_*u*l-h*g*l-_*o*d+a*g*d+h*o*m-a*u*m,A=t*y+n*x+s*S+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return e[0]=y*I,e[1]=(g*d*r-u*m*r-g*s*f+n*m*f+u*s*p-n*d*p)*I,e[2]=(o*m*r-g*l*r+g*s*c-n*m*c-o*s*p+n*l*p)*I,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*I,e[4]=x*I,e[5]=(h*m*r-_*d*r+_*s*f-t*m*f-h*s*p+t*d*p)*I,e[6]=(_*l*r-a*m*r-_*s*c+t*m*c+a*s*p-t*l*p)*I,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*I,e[8]=S*I,e[9]=(_*u*r-h*g*r-_*n*f+t*g*f+h*n*p-t*u*p)*I,e[10]=(a*g*r-_*o*r+_*n*c-t*g*c-a*n*p+t*o*p)*I,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*I,e[12]=E*I,e[13]=(h*g*s-_*u*s+_*n*d-t*g*d-h*n*m+t*u*m)*I,e[14]=(_*o*s-a*g*s-_*n*l+t*g*l+a*n*m-t*o*m)*I,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,_=r*u,g=a*h,m=a*u,p=o*u,y=l*c,x=l*h,S=l*u,E=n.x,A=n.y,I=n.z;return s[0]=(1-(g+p))*E,s[1]=(f+S)*E,s[2]=(_-x)*E,s[3]=0,s[4]=(f-S)*A,s[5]=(1-(d+p))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(_+x)*I,s[9]=(m-y)*I,s[10]=(1-(d+g))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Oi.set(s[0],s[1],s[2]).length(),a=Oi.set(s[4],s[5],s[6]).length(),o=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],sn.copy(this);let c=1/r,h=1/a,u=1/o;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,t.setFromRotationMatrix(sn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Ln){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,_;if(o===Ln)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Hr)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ln){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,f=(n+s)*h,_,g;if(o===Ln)_=(a+r)*u,g=-2*u;else if(o===Hr)_=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Oi=new C,sn=new pt,Au=new C(0,0,0),Ru=new C(1,1,1),Gn=new C,pr=new C,qt=new C,H0=new pt,k0=new jn,Xr=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return H0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(H0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return k0.setFromEuler(this),this.setFromQuaternion(k0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xr.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cu=0,V0=new C,Fi=new jn,Tn=new pt,mr=new C,ws=new C,Pu=new C,Lu=new jn,G0=new C(1,0,0),W0=new C(0,1,0),X0=new C(0,0,1),Iu={type:"added"},Du={type:"removed"},Ht=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Xr,n=new jn,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ve}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(G0,e)}rotateY(e){return this.rotateOnAxis(W0,e)}rotateZ(e){return this.rotateOnAxis(X0,e)}translateOnAxis(e,t){return V0.copy(e).applyQuaternion(this.quaternion),this.position.add(V0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(G0,e)}translateY(e){return this.translateOnAxis(W0,e)}translateZ(e){return this.translateOnAxis(X0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mr.copy(e):mr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(ws,mr,this.up):Tn.lookAt(mr,ws,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(Tn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Iu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Du)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,Pu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Lu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new C(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=new C,An=new C,na=new C,Rn=new C,Bi=new C,zi=new C,q0=new C,ia=new C,sa=new C,ra=new C,gr=!1,Yi=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),rn.subVectors(e,t),s.cross(rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){rn.subVectors(s,t),An.subVectors(n,t),na.subVectors(e,t);let a=rn.dot(rn),o=rn.dot(An),l=rn.dot(na),c=An.dot(An),h=An.dot(na),u=a*c-o*o;if(u===0)return r.set(-2,-1,-1);let d=1/u,f=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Rn),Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getUV(e,t,n,s,r,a,o,l){return gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),gr=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Rn),l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(a,Rn.y),l.addScaledVector(o,Rn.z),l}static isFrontFacing(e,t,n,s){return rn.subVectors(n,t),An.subVectors(e,t),rn.cross(An).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),rn.cross(An).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),gr=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Bi.subVectors(s,n),zi.subVectors(r,n),ia.subVectors(e,n);let l=Bi.dot(ia),c=zi.dot(ia);if(l<=0&&c<=0)return t.copy(n);sa.subVectors(e,s);let h=Bi.dot(sa),u=zi.dot(sa);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Bi,a);ra.subVectors(e,r);let f=Bi.dot(ra),_=zi.dot(ra);if(_>=0&&f<=_)return t.copy(r);let g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(zi,o);let m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return q0.subVectors(r,s),o=(u-h)/(u-h+(f-_)),t.copy(s).addScaledVector(q0,o);let p=1/(m+g+d);return a=g*p,o=d*p,t.copy(n).addScaledVector(Bi,a).addScaledVector(zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},_r={h:0,s:0,l:0};function oa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=Mu(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=oa(a,r,e+1/3),this.g=oa(a,r,e),this.b=oa(a,r,e-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(e,t=ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ot){let n=kc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Zo(e.r),this.g=Zo(e.g),this.b=Zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ot){return et.fromWorkingColorSpace(It.copy(this),e),Math.round(Rt(It.r*255,0,255))*65536+Math.round(Rt(It.g*255,0,255))*256+Math.round(Rt(It.b*255,0,255))}getHexString(e=ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(It.copy(this),t);let n=It.r,s=It.g,r=It.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=ot){et.fromWorkingColorSpace(It.copy(this),e);let t=It.r,n=It.g,s=It.b;return e!==ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(_r);let n=qo(Wn.h,_r.h,t),s=qo(Wn.s,_r.s,t),r=qo(Wn.l,_r.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},It=new Xe;Xe.NAMES=kc;var Uu=0,Qn=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=$i,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=Ma,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=I0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==I0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wt=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var dt=new C,xr=new se,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=D0,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn('THREE.BufferAttribute: "updateRange" is deprecated and removed in r169. Use "addUpdateRange()" instead.'),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ss(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==D0&&(e.usage=this.usage),e}};var qr=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Yr=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Nu=0,$t=new pt,aa=new Ht,Hi=new C,Yt=new Un,Ts=new Un,Et=new C,xt=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hc(e)?Yr:qr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,n){return $t.makeTranslation(e,t,n),this.applyMatrix4($t),this}scale(e,t,n){return $t.makeScale(e,t,n),this.applyMatrix4($t),this}lookAt(e){return aa.lookAt(e),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ye(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors(Yt.min,Ts.min),Yt.expandByPoint(Et),Et.addVectors(Yt.max,Ts.max),Yt.expandByPoint(Et)):(Yt.expandByPoint(Ts.min),Yt.expandByPoint(Ts.max))}Yt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Et.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Et));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Et.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(e,c),Et.add(Hi)),s=Math.max(s,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<o;w++)c[w]=new C,h[w]=new C;let u=new C,d=new C,f=new C,_=new se,g=new se,m=new se,p=new C,y=new C;function x(w,F,G){u.fromArray(s,w*3),d.fromArray(s,F*3),f.fromArray(s,G*3),_.fromArray(a,w*2),g.fromArray(a,F*2),m.fromArray(a,G*2),d.sub(u),f.sub(u),g.sub(_),m.sub(_);let j=1/(g.x*m.y-m.x*g.y);isFinite(j)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-g.y).multiplyScalar(j),y.copy(f).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(j),c[w].add(p),c[F].add(p),c[G].add(p),h[w].add(y),h[F].add(y),h[G].add(y))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let w=0,F=S.length;w<F;++w){let G=S[w],j=G.start,P=G.count;for(let k=j,R=j+P;k<R;k+=3)x(n[k+0],n[k+1],n[k+2])}let E=new C,A=new C,I=new C,O=new C;function v(w){I.fromArray(r,w*3),O.copy(I);let F=c[w];E.copy(F),E.sub(I.multiplyScalar(I.dot(F))).normalize(),A.crossVectors(O,F);let j=A.dot(h[w])<0?-1:1;l[w*4]=E.x,l[w*4+1]=E.y,l[w*4+2]=E.z,l[w*4+3]=j}for(let w=0,F=S.length;w<F;++w){let G=S[w],j=G.start,P=G.count;for(let k=j,R=j+P;k<R;k+=3)v(n[k+0]),v(n[k+1]),v(n[k+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,_=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[_++]=c[f++]}return new Gt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Y0=new pt,ui=new is,vr=new Ns,Z0=new C,ki=new C,Vi=new C,Gi=new C,la=new C,yr=new C,Mr=new se,Sr=new se,br=new se,J0=new C,$0=new C,K0=new C,Er=new C,wr=new C,He=class extends Ht{constructor(e=new xt,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(la.fromBufferAttribute(u,e),a?yr.addScaledVector(la,h):yr.addScaledVector(la.sub(t),h))}t.add(yr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),ui.copy(e.ray).recast(e.near),!(vr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(vr,Z0)===null||ui.origin.distanceToSquared(Z0)>(e.far-e.near)**2))&&(Y0.copy(r).invert(),ui.copy(e.ray).applyMatrix4(Y0),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,E=x;S<E;S+=3){let A=o.getX(S),I=o.getX(S+1),O=o.getX(S+2);s=Tr(this,p,e,n,c,h,u,A,I,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let y=o.getX(m),x=o.getX(m+1),S=o.getX(m+2);s=Tr(this,a,e,n,c,h,u,y,x,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,E=x;S<E;S+=3){let A=S,I=S+1,O=S+2;s=Tr(this,p,e,n,c,h,u,A,I,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let y=m,x=m+1,S=m+2;s=Tr(this,a,e,n,c,h,u,y,x,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ou(i,e,t,n,s,r,a,o){let l;if(e.side===ft?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===$n,o),l===null)return null;wr.copy(o),wr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wr);return c<t.near||c>t.far?null:{distance:c,point:wr.clone(),object:i}}function Tr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ki),i.getVertexPosition(l,Vi),i.getVertexPosition(c,Gi);let h=Ou(i,e,t,n,ki,Vi,Gi,Er);if(h){s&&(Mr.fromBufferAttribute(s,o),Sr.fromBufferAttribute(s,l),br.fromBufferAttribute(s,c),h.uv=Yi.getInterpolation(Er,ki,Vi,Gi,Mr,Sr,br,new se)),r&&(Mr.fromBufferAttribute(r,o),Sr.fromBufferAttribute(r,l),br.fromBufferAttribute(r,c),h.uv1=Yi.getInterpolation(Er,ki,Vi,Gi,Mr,Sr,br,new se),h.uv2=h.uv1),a&&(J0.fromBufferAttribute(a,o),$0.fromBufferAttribute(a,l),K0.fromBufferAttribute(a,c),h.normal=Yi.getInterpolation(Er,ki,Vi,Gi,J0,$0,K0,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};Yi.getNormal(ki,Vi,Gi,u.normal),h.face=u}return h}var Ut=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function _(g,m,p,y,x,S,E,A,I,O,v){let w=S/I,F=E/O,G=S/2,j=E/2,P=A/2,k=I+1,R=O+1,D=0,z=0,N=new C;for(let H=0;H<R;H++){let W=H*F-j;for(let te=0;te<k;te++){let V=te*w-G;N[g]=V*y,N[m]=W*x,N[p]=P,c.push(N.x,N.y,N.z),N[g]=0,N[m]=0,N[p]=A>0?1:-1,h.push(N.x,N.y,N.z),u.push(te/I),u.push(1-H/O),D+=1}}for(let H=0;H<O;H++)for(let W=0;W<I;W++){let te=d+W+k*H,V=d+W+k*(H+1),Z=d+(W+1)+k*(H+1),ee=d+(W+1)+k*H;l.push(te,V,ee),l.push(V,Z,ee),z+=6}o.addGroup(f,z,v),f+=z,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=ss(i[t]);for(let s in n)e[s]=n[s]}return e}function Fu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vc(i){return i.getRenderTarget()===null?i.outputColorSpace:et.workingColorSpace}var Bu={clone:ss,merge:zt},zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zu,this.fragmentShader=Hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=Fu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Zr=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Ln}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ct=class extends Zr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wi=-90,Xi=1,Pa=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(Wi,Xi,e,t);s.layers=this.layers,this.add(s);let r=new Ct(Wi,Xi,e,t);r.layers=this.layers,this.add(r);let a=new Ct(Wi,Xi,e,t);a.layers=this.layers,this.add(a);let o=new Ct(Wi,Xi,e,t);o.layers=this.layers,this.add(o);let l=new Ct(Wi,Xi,e,t);l.layers=this.layers,this.add(l);let c=new Ct(Wi,Xi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Jr=class extends Wt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Qi,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},La=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Cs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===xi?ot:Kt),this.texture=new Jr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ut(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ft,blending:qn});r.uniforms.tEquirect.value=t;let a=new He(s,r),o=t.minFilter;return t.minFilter===Ds&&(t.minFilter=_t),new Pa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ca=new C,ku=new C,Vu=new Ve,Pn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ca.subVectors(n,t).cross(ku.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vu.getNormalMatrix(e),s=this.coplanarPoint(ca).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new Ns,Ar=new C,Fs=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],_=s[9],g=s[10],m=s[11],p=s[12],y=s[13],x=s[14],S=s[15];if(n[0].setComponents(l-r,d-c,m-f,S-p).normalize(),n[1].setComponents(l+r,d+c,m+f,S+p).normalize(),n[2].setComponents(l+a,d+h,m+_,S+y).normalize(),n[3].setComponents(l-a,d-h,m-_,S-y).normalize(),n[4].setComponents(l-o,d-u,m-g,S-x).normalize(),t===Ln)n[5].setComponents(l+o,d+u,m+g,S+x).normalize();else if(t===Hr)n[5].setComponents(o,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ar.x=s.normal.x>0?e.max.x:e.min.x,Ar.y=s.normal.y>0?e.max.y:e.min.y,Ar.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gu(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,_=i.createBuffer();i.bindBuffer(h,_),i.bufferData(h,u,d),c.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,_=h.updateRanges;if(i.bindBuffer(u,c),f.count===-1&&_.length===0&&i.bufferSubData(u,0,d),_.length!==0){for(let g=0,m=_.length;g<m;g++){let p=_[g];t?i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Nn=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],_=[],g=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let x=0;x<c;x++){let S=x*u-r;_.push(S,-y,0),g.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let x=y+c*p,S=y+c*(p+1),E=y+1+c*(p+1),A=y+1+c*p;f.push(x,S,A),f.push(S,E,A)}this.setIndex(f),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(g,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xu=`#ifdef USE_ALPHAHASH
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
#endif`,qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$u=`#ifdef USE_AOMAP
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
#endif`,Ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ju=`#ifdef USE_BATCHING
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
#endif`,Qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,sd=`#ifdef USE_BUMPMAP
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,fd=`#define PI 3.141592653589793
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
} // validated`,pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,md=`vec3 transformedNormal = objectNormal;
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
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Md=`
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
}`,Sd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ld=`#ifdef USE_GRADIENTMAP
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
}`,Id=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Od=`uniform bool receiveShadow;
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
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vd=`PhysicalMaterial material;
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
#endif`,Gd=`struct PhysicalMaterial {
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
}`,Wd=`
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,$d=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ef=`#if defined( USE_POINTS_UV )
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
#endif`,tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rf=`#ifdef USE_MORPHNORMALS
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
#endif`,of=`#ifdef USE_MORPHTARGETS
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
#endif`,af=`#ifdef USE_MORPHTARGETS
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
#endif`,lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ff=`#ifdef USE_NORMALMAP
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
#endif`,pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ef=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cf=`float getShadowMask() {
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
}`,Pf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lf=`#ifdef USE_SKINNING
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
#endif`,If=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Df=`#ifdef USE_SKINNING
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
#endif`,Uf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Of=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ff=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bf=`#ifdef USE_TRANSMISSION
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
#endif`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xf=`uniform sampler2D t2D;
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`#include <common>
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
}`,Kf=`#if DEPTH_PACKING == 3200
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
}`,jf=`#define DISTANCE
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
}`,Qf=`#define DISTANCE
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`uniform float scale;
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
}`,ip=`uniform vec3 diffuse;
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
}`,sp=`#include <common>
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
}`,rp=`uniform vec3 diffuse;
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
}`,op=`#define LAMBERT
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
}`,ap=`#define LAMBERT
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
}`,lp=`#define MATCAP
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
}`,cp=`#define MATCAP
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
}`,hp=`#define NORMAL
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
}`,up=`#define NORMAL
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
}`,dp=`#define PHONG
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
}`,fp=`#define PHONG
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
}`,pp=`#define STANDARD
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
}`,mp=`#define STANDARD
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
}`,gp=`#define TOON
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
}`,_p=`#define TOON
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
}`,xp=`uniform float size;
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
}`,vp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Mp=`uniform vec3 color;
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
}`,Sp=`uniform float rotation;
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
}`,bp=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Wu,alphahash_pars_fragment:Xu,alphamap_fragment:qu,alphamap_pars_fragment:Yu,alphatest_fragment:Zu,alphatest_pars_fragment:Ju,aomap_fragment:$u,aomap_pars_fragment:Ku,batching_pars_vertex:ju,batching_vertex:Qu,begin_vertex:ed,beginnormal_vertex:td,bsdfs:nd,iridescence_fragment:id,bumpmap_pars_fragment:sd,clipping_planes_fragment:rd,clipping_planes_pars_fragment:od,clipping_planes_pars_vertex:ad,clipping_planes_vertex:ld,color_fragment:cd,color_pars_fragment:hd,color_pars_vertex:ud,color_vertex:dd,common:fd,cube_uv_reflection_fragment:pd,defaultnormal_vertex:md,displacementmap_pars_vertex:gd,displacementmap_vertex:_d,emissivemap_fragment:xd,emissivemap_pars_fragment:vd,colorspace_fragment:yd,colorspace_pars_fragment:Md,envmap_fragment:Sd,envmap_common_pars_fragment:bd,envmap_pars_fragment:Ed,envmap_pars_vertex:wd,envmap_physical_pars_fragment:Fd,envmap_vertex:Td,fog_vertex:Ad,fog_pars_vertex:Rd,fog_fragment:Cd,fog_pars_fragment:Pd,gradientmap_pars_fragment:Ld,lightmap_fragment:Id,lightmap_pars_fragment:Dd,lights_lambert_fragment:Ud,lights_lambert_pars_fragment:Nd,lights_pars_begin:Od,lights_toon_fragment:Bd,lights_toon_pars_fragment:zd,lights_phong_fragment:Hd,lights_phong_pars_fragment:kd,lights_physical_fragment:Vd,lights_physical_pars_fragment:Gd,lights_fragment_begin:Wd,lights_fragment_maps:Xd,lights_fragment_end:qd,logdepthbuf_fragment:Yd,logdepthbuf_pars_fragment:Zd,logdepthbuf_pars_vertex:Jd,logdepthbuf_vertex:$d,map_fragment:Kd,map_pars_fragment:jd,map_particle_fragment:Qd,map_particle_pars_fragment:ef,metalnessmap_fragment:tf,metalnessmap_pars_fragment:nf,morphcolor_vertex:sf,morphnormal_vertex:rf,morphtarget_pars_vertex:of,morphtarget_vertex:af,normal_fragment_begin:lf,normal_fragment_maps:cf,normal_pars_fragment:hf,normal_pars_vertex:uf,normal_vertex:df,normalmap_pars_fragment:ff,clearcoat_normal_fragment_begin:pf,clearcoat_normal_fragment_maps:mf,clearcoat_pars_fragment:gf,iridescence_pars_fragment:_f,opaque_fragment:xf,packing:vf,premultiplied_alpha_fragment:yf,project_vertex:Mf,dithering_fragment:Sf,dithering_pars_fragment:bf,roughnessmap_fragment:Ef,roughnessmap_pars_fragment:wf,shadowmap_pars_fragment:Tf,shadowmap_pars_vertex:Af,shadowmap_vertex:Rf,shadowmask_pars_fragment:Cf,skinbase_vertex:Pf,skinning_pars_vertex:Lf,skinning_vertex:If,skinnormal_vertex:Df,specularmap_fragment:Uf,specularmap_pars_fragment:Nf,tonemapping_fragment:Of,tonemapping_pars_fragment:Ff,transmission_fragment:Bf,transmission_pars_fragment:zf,uv_pars_fragment:Hf,uv_pars_vertex:kf,uv_vertex:Vf,worldpos_vertex:Gf,background_vert:Wf,background_frag:Xf,backgroundCube_vert:qf,backgroundCube_frag:Yf,cube_vert:Zf,cube_frag:Jf,depth_vert:$f,depth_frag:Kf,distanceRGBA_vert:jf,distanceRGBA_frag:Qf,equirect_vert:ep,equirect_frag:tp,linedashed_vert:np,linedashed_frag:ip,meshbasic_vert:sp,meshbasic_frag:rp,meshlambert_vert:op,meshlambert_frag:ap,meshmatcap_vert:lp,meshmatcap_frag:cp,meshnormal_vert:hp,meshnormal_frag:up,meshphong_vert:dp,meshphong_frag:fp,meshphysical_vert:pp,meshphysical_frag:mp,meshtoon_vert:gp,meshtoon_frag:_p,points_vert:xp,points_frag:vp,shadow_vert:yp,shadow_frag:Mp,sprite_vert:Sp,sprite_frag:bp},pe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},mn={basic:{uniforms:zt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:zt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:zt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:zt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:zt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:zt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:zt([pe.points,pe.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:zt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:zt([pe.common,pe.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:zt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:zt([pe.sprite,pe.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:zt([pe.common,pe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:zt([pe.lights,pe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};mn.physical={uniforms:zt([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Rr={r:0,b:0,g:0};function Ep(i,e,t,n,s,r,a){let o=new Xe(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function _(m,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?g(o,l):x&&x.isColor&&(g(x,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===mo)?(h===void 0&&(h=new He(new Ut(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:ss(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=et.getTransfer(x.colorSpace)!==st,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new He(new Nn(2,2),new ln({name:"BackgroundMaterial",uniforms:ss(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=et.getTransfer(x.colorSpace)!==st,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function g(m,p){m.getRGB(Rr,Vc(i)),n.buffers.color.setClear(Rr.r,Rr.g,Rr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,g(o,l)},render:_}}function wp(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(P,k,R,D,z){let N=!1;if(a){let H=g(D,R,k);c!==H&&(c=H,f(c.object)),N=p(P,D,R,z),N&&y(P,D,R,z)}else{let H=k.wireframe===!0;(c.geometry!==D.id||c.program!==R.id||c.wireframe!==H)&&(c.geometry=D.id,c.program=R.id,c.wireframe=H,N=!0)}z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(N||h)&&(h=!1,O(P,k,R,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(P){return n.isWebGL2?i.bindVertexArray(P):r.bindVertexArrayOES(P)}function _(P){return n.isWebGL2?i.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function g(P,k,R){let D=R.wireframe===!0,z=o[P.id];z===void 0&&(z={},o[P.id]=z);let N=z[k.id];N===void 0&&(N={},z[k.id]=N);let H=N[D];return H===void 0&&(H=m(d()),N[D]=H),H}function m(P){let k=[],R=[],D=[];for(let z=0;z<s;z++)k[z]=0,R[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:R,attributeDivisors:D,object:P,attributes:{},index:null}}function p(P,k,R,D){let z=c.attributes,N=k.attributes,H=0,W=R.getAttributes();for(let te in W)if(W[te].location>=0){let Z=z[te],ee=N[te];if(ee===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),Z===void 0||Z.attribute!==ee||ee&&Z.data!==ee.data)return!0;H++}return c.attributesNum!==H||c.index!==D}function y(P,k,R,D){let z={},N=k.attributes,H=0,W=R.getAttributes();for(let te in W)if(W[te].location>=0){let Z=N[te];Z===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor));let ee={};ee.attribute=Z,Z&&Z.data&&(ee.data=Z.data),z[te]=ee,H++}c.attributes=z,c.attributesNum=H,c.index=D}function x(){let P=c.newAttributes;for(let k=0,R=P.length;k<R;k++)P[k]=0}function S(P){E(P,0)}function E(P,k){let R=c.newAttributes,D=c.enabledAttributes,z=c.attributeDivisors;R[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),z[P]!==k&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,k),z[P]=k)}function A(){let P=c.newAttributes,k=c.enabledAttributes;for(let R=0,D=k.length;R<D;R++)k[R]!==P[R]&&(i.disableVertexAttribArray(R),k[R]=0)}function I(P,k,R,D,z,N,H){H===!0?i.vertexAttribIPointer(P,k,R,z,N):i.vertexAttribPointer(P,k,R,D,z,N)}function O(P,k,R,D){if(n.isWebGL2===!1&&(P.isInstancedMesh||D.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let z=D.attributes,N=R.getAttributes(),H=k.defaultAttributeValues;for(let W in N){let te=N[W];if(te.location>=0){let V=z[W];if(V===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){let Z=V.normalized,ee=V.itemSize,xe=t.get(V);if(xe===void 0)continue;let me=xe.buffer,Pe=xe.type,ve=xe.bytesPerElement,we=n.isWebGL2===!0&&(Pe===i.INT||Pe===i.UNSIGNED_INT||V.gpuType===Lc);if(V.isInterleavedBufferAttribute){let Se=V.data,L=Se.stride,re=V.offset;if(Se.isInstancedInterleavedBuffer){for(let $=0;$<te.locationSize;$++)E(te.location+$,Se.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let $=0;$<te.locationSize;$++)S(te.location+$);i.bindBuffer(i.ARRAY_BUFFER,me);for(let $=0;$<te.locationSize;$++)I(te.location+$,ee/te.locationSize,Pe,Z,L*ve,(re+ee/te.locationSize*$)*ve,we)}else{if(V.isInstancedBufferAttribute){for(let Se=0;Se<te.locationSize;Se++)E(te.location+Se,V.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Se=0;Se<te.locationSize;Se++)S(te.location+Se);i.bindBuffer(i.ARRAY_BUFFER,me);for(let Se=0;Se<te.locationSize;Se++)I(te.location+Se,ee/te.locationSize,Pe,Z,ee*ve,ee/te.locationSize*Se*ve,we)}}else if(H!==void 0){let Z=H[W];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(te.location,Z);break;case 3:i.vertexAttrib3fv(te.location,Z);break;case 4:i.vertexAttrib4fv(te.location,Z);break;default:i.vertexAttrib1fv(te.location,Z)}}}}A()}function v(){G();for(let P in o){let k=o[P];for(let R in k){let D=k[R];for(let z in D)_(D[z].object),delete D[z];delete k[R]}delete o[P]}}function w(P){if(o[P.id]===void 0)return;let k=o[P.id];for(let R in k){let D=k[R];for(let z in D)_(D[z].object),delete D[z];delete k[R]}delete o[P.id]}function F(P){for(let k in o){let R=o[k];if(R[P.id]===void 0)continue;let D=R[P.id];for(let z in D)_(D[z].object),delete D[z];delete R[P.id]}}function G(){j(),h=!0,c!==l&&(c=l,f(c.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:G,resetDefaultState:j,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:S,disableUnusedAttributes:A}}function Tp(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,_;if(s)f=i,_="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[_](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<d;_++)this.render(h[_],u[_]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];t.update(_,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Ap(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,S=a||e.has("OES_texture_float"),E=x&&S,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:S,floatVertexTextures:E,maxSamples:A}}function Rp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Pn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,x=y*4,S=p.clippingState||null;l.value=S,S=h(_,d,x,f);for(let E=0;E!==x;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,_){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let p=f+g*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,S=f;x!==g;++x,S+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Cp(i){let e=new WeakMap;function t(a,o){return o===Sa?a.mapping=Qi:o===ba&&(a.mapping=es),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Sa||o===ba)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new La(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var $r=class extends Zr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zi=4,j0=[.125,.215,.35,.446,.526,.582],mi=20,ha=new $r,Q0=new Xe,ua=null,da=0,fa=0,fi=(1+Math.sqrt(5))/2,qi=1/fi,ec=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,fi,qi),new C(0,fi,-qi),new C(qi,0,fi),new C(-qi,0,fi),new C(fi,qi,0),new C(-fi,qi,0)],Kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ua=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ua,da,fa),e.scissorTest=!1,Cr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ua=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:Us,format:an,colorSpace:In,depthBuffer:!1},s=tc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pp(r)),this._blurMaterial=Lp(r,e,t)}return s}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,ha)}_sceneToCubeUV(e,t,n,s){let o=new Ct(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Q0),h.toneMapping=Yn,h.autoClear=!1;let f=new wt({name:"PMREM.Background",side:ft,depthWrite:!1,depthTest:!1}),_=new He(new Ut,f),g=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(Q0),g=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let x=this._cubeSize;Cr(s,y*x,p>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Qi||e.mapping===es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new He(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Cr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ha)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ec[(s-1)%ec.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new He(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*mi-1),g=r/_,m=isFinite(r)?1+Math.floor(h*g):mi;m>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mi}`);let p=[],y=0;for(let I=0;I<mi;++I){let O=I/g,v=Math.exp(-O*O/2);p.push(v),I===0?y+=v:I<m&&(y+=2*v)}for(let I=0;I<p.length;I++)p[I]=p[I]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-n;let S=this._sizeLods[s],E=3*S*(s>x-Zi?s-x+Zi:0),A=4*(this._cubeSize-S);Cr(t,E,A,3*S,2*S),l.setRenderTarget(t),l.render(u,ha)}};function Pp(i){let e=[],t=[],n=[],s=i,r=i-Zi+1+j0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Zi?l=j0[a-i+Zi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,g=3,m=2,p=1,y=new Float32Array(g*_*f),x=new Float32Array(m*_*f),S=new Float32Array(p*_*f);for(let A=0;A<f;A++){let I=A%3*2/3-1,O=A>2?0:-1,v=[I,O,0,I+2/3,O,0,I+2/3,O+1,0,I,O,0,I+2/3,O+1,0,I,O+1,0];y.set(v,g*_*A),x.set(d,m*_*A);let w=[A,A,A,A,A,A];S.set(w,p*_*A)}let E=new xt;E.setAttribute("position",new Gt(y,g)),E.setAttribute("uv",new Gt(x,m)),E.setAttribute("faceIndex",new Gt(S,p)),e.push(E),s>Zi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function tc(i,e,t){let n=new Dn(i,e,t);return n.texture.mapping=mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Lp(i,e,t){let n=new Float32Array(mi),s=new C(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_l(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function nc(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function ic(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function _l(){return`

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
	`}function Ip(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Sa||l===ba,h=l===Qi||l===es;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new Kr(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Kr(i));let d=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Dp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Up(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);for(let _ in d.morphAttributes){let g=d.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let _ in d)e.update(d[_],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let _ in f){let g=f[_];for(let m=0,p=g.length;m<p;m++)e.update(g[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,_=u.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let x=0,S=y.length;x<S;x+=3){let E=y[x+0],A=y[x+1],I=y[x+2];d.push(E,A,A,I,I,E)}}else if(_!==void 0){let y=_.array;g=_.version;for(let x=0,S=y.length/3-1;x<S;x+=3){let E=x+0,A=x+1,I=x+2;d.push(E,A,A,I,I,E)}}else return;let m=new(Hc(d)?Yr:qr)(d,1);m.version=g;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Np(i,e,t,n){let s=n.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,_){i.drawElements(r,_,o,f*l),t.update(_,r,1)}function u(f,_,g){if(g===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,_,o,f*l,g),t.update(_,r,g)}function d(f,_,g){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<g;p++)this.render(f[p]/l,_[p]);else{m.multiDrawElementsWEBGL(r,_,0,o,f,0,g);let p=0;for(let y=0;y<g;y++)p+=_[y];t.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Op(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fp(i,e){return i[0]-e[0]}function Bp(i,e){return Math.abs(e[1])-Math.abs(i[1])}function zp(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new it,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=f!==void 0?f.length:0,g=r.get(h);if(g===void 0||g.count!==_){let P=function(){G.dispose(),r.delete(h),h.removeEventListener("dispose",P)};g!==void 0&&g.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],I=h.morphAttributes.color||[],O=0;y===!0&&(O=1),x===!0&&(O=2),S===!0&&(O=3);let v=h.attributes.position.count*O,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let F=new Float32Array(v*w*4*_),G=new Wr(F,v,w,_);G.type=gn,G.needsUpdate=!0;let j=O*4;for(let k=0;k<_;k++){let R=E[k],D=A[k],z=I[k],N=v*w*4*k;for(let H=0;H<R.count;H++){let W=H*j;y===!0&&(a.fromBufferAttribute(R,H),F[N+W+0]=a.x,F[N+W+1]=a.y,F[N+W+2]=a.z,F[N+W+3]=0),x===!0&&(a.fromBufferAttribute(D,H),F[N+W+4]=a.x,F[N+W+5]=a.y,F[N+W+6]=a.z,F[N+W+7]=0),S===!0&&(a.fromBufferAttribute(z,H),F[N+W+8]=a.x,F[N+W+9]=a.y,F[N+W+10]=a.z,F[N+W+11]=z.itemSize===4?a.w:1)}}g={count:_,texture:G,size:new se(v,w)},r.set(h,g),h.addEventListener("dispose",P)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}else{let f=d===void 0?0:d.length,_=n[h.id];if(_===void 0||_.length!==f){_=[];for(let x=0;x<f;x++)_[x]=[x,0];n[h.id]=_}for(let x=0;x<f;x++){let S=_[x];S[0]=x,S[1]=d[x]}_.sort(Bp);for(let x=0;x<8;x++)x<f&&_[x][1]?(o[x][0]=_[x][0],o[x][1]=_[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(Fp);let g=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let S=o[x],E=S[0],A=S[1];E!==Number.MAX_SAFE_INTEGER&&A?(g&&h.getAttribute("morphTarget"+x)!==g[E]&&h.setAttribute("morphTarget"+x,g[E]),m&&h.getAttribute("morphNormal"+x)!==m[E]&&h.setAttribute("morphNormal"+x,m[E]),s[x]=A,p+=A):(g&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Hp(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var jr=class extends Wt{constructor(e,t,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:_i,h!==_i&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_i&&(n=Xn),n===void 0&&h===ns&&(n=gi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:At,this.minFilter=l!==void 0?l:At,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wc=new Wt,Xc=new jr(1,1);Xc.compareFunction=zc;var qc=new Wr,Yc=new Ca,Zc=new Jr,sc=[],rc=[],oc=new Float32Array(16),ac=new Float32Array(9),lc=new Float32Array(4);function hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sc[s];if(r===void 0&&(r=new Float32Array(s),sc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _o(i,e){let t=rc[e];t===void 0&&(t=new Int32Array(e),rc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function Gp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function Wp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function Xp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;lc.set(n),i.uniformMatrix2fv(this.addr,!1,lc),yt(t,n)}}function qp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;ac.set(n),i.uniformMatrix3fv(this.addr,!1,ac),yt(t,n)}}function Yp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;oc.set(n),i.uniformMatrix4fv(this.addr,!1,oc),yt(t,n)}}function Zp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function $p(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function Kp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function jp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function e1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function t1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function n1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Xc:Wc;t.setTexture2D(e||r,s)}function i1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yc,s)}function s1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zc,s)}function r1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qc,s)}function o1(i){switch(i){case 5126:return kp;case 35664:return Vp;case 35665:return Gp;case 35666:return Wp;case 35674:return Xp;case 35675:return qp;case 35676:return Yp;case 5124:case 35670:return Zp;case 35667:case 35671:return Jp;case 35668:case 35672:return $p;case 35669:case 35673:return Kp;case 5125:return jp;case 36294:return Qp;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return r1}}function a1(i,e){i.uniform1fv(this.addr,e)}function l1(i,e){let t=hs(e,this.size,2);i.uniform2fv(this.addr,t)}function c1(i,e){let t=hs(e,this.size,3);i.uniform3fv(this.addr,t)}function h1(i,e){let t=hs(e,this.size,4);i.uniform4fv(this.addr,t)}function u1(i,e){let t=hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function d1(i,e){let t=hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function f1(i,e){let t=hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function p1(i,e){i.uniform1iv(this.addr,e)}function m1(i,e){i.uniform2iv(this.addr,e)}function g1(i,e){i.uniform3iv(this.addr,e)}function _1(i,e){i.uniform4iv(this.addr,e)}function x1(i,e){i.uniform1uiv(this.addr,e)}function v1(i,e){i.uniform2uiv(this.addr,e)}function y1(i,e){i.uniform3uiv(this.addr,e)}function M1(i,e){i.uniform4uiv(this.addr,e)}function S1(i,e,t){let n=this.cache,s=e.length,r=_o(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Wc,r[a])}function b1(i,e,t){let n=this.cache,s=e.length,r=_o(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yc,r[a])}function E1(i,e,t){let n=this.cache,s=e.length,r=_o(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Zc,r[a])}function w1(i,e,t){let n=this.cache,s=e.length,r=_o(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qc,r[a])}function T1(i){switch(i){case 5126:return a1;case 35664:return l1;case 35665:return c1;case 35666:return h1;case 35674:return u1;case 35675:return d1;case 35676:return f1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return _1;case 5125:return x1;case 36294:return v1;case 36295:return y1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return w1}}var Ia=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o1(t.type)}},Da=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T1(t.type)}},Ua=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},pa=/(\w+)(\])?(\[|\.)?/g;function cc(i,e){i.seq.push(e),i.map[e.id]=e}function A1(i,e,t){let n=i.name,s=n.length;for(pa.lastIndex=0;;){let r=pa.exec(n),a=pa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cc(t,c===void 0?new Ia(o,i,e):new Da(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ua(o),cc(t,u)),t=u}}}var ji=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);A1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function hc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var R1=37297,C1=0;function P1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function L1(i){let e=et.getPrimaries(et.workingColorSpace),t=et.getPrimaries(i),n;switch(e===t?n="":e===zr&&t===Br?n="LinearDisplayP3ToLinearSRGB":e===Br&&t===zr&&(n="LinearSRGBToLinearDisplayP3"),i){case In:case go:return[n,"LinearTransferOETF"];case ot:case gl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function uc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+P1(i.getShaderSource(e),a)}else return s}function I1(i,e){let t=L1(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function D1(i,e){let t;switch(e){case Qh:t="Linear";break;case eu:t="Reinhard";break;case tu:t="OptimizedCineon";break;case nu:t="ACESFilmic";break;case iu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function U1(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Rs).join(`
`)}function N1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function O1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Rs(i){return i!==""}function dc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Na(i){return i.replace(F1,z1)}var B1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function z1(i,e){let t=ke[e];if(t===void 0){let n=B1.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Na(t)}var H1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pc(i){return i.replace(H1,k1)}function k1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mc(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function V1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ul?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(e="SHADOWMAP_TYPE_VSM"),e}function G1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case es:e="ENVMAP_TYPE_CUBE";break;case mo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function W1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===es&&(e="ENVMAP_MODE_REFRACTION"),e}function X1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cc:e="ENVMAP_BLENDING_MULTIPLY";break;case Kh:e="ENVMAP_BLENDING_MIX";break;case jh:e="ENVMAP_BLENDING_ADD";break}return e}function q1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Y1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=V1(t),c=G1(t),h=W1(t),u=X1(t),d=q1(t),f=t.isWebGL2?"":U1(t),_=N1(r),g=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Rs).join(`
`),m.length>0&&(m+=`
`),p=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(m=[mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[f,mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Yn?D1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,I1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),a=Na(a),a=dc(a,t),a=fc(a,t),o=Na(o),o=dc(o,t),o=fc(o,t),a=pc(a),o=pc(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===U0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===U0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=y+m+a,S=y+p+o,E=hc(s,s.VERTEX_SHADER,x),A=hc(s,s.FRAGMENT_SHADER,S);s.attachShader(g,E),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function I(F){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(g).trim(),j=s.getShaderInfoLog(E).trim(),P=s.getShaderInfoLog(A).trim(),k=!0,R=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,A);else{let D=uc(s,E,"vertex"),z=uc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+G+`
`+D+`
`+z)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(j===""||P==="")&&(R=!1);R&&(F.diagnostics={runnable:k,programLog:G,vertexShader:{log:j,prefix:m},fragmentShader:{log:P,prefix:p}})}s.deleteShader(E),s.deleteShader(A),O=new ji(s,g),v=O1(s,g)}let O;this.getUniforms=function(){return O===void 0&&I(this),O};let v;this.getAttributes=function(){return v===void 0&&I(this),v};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,R1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=A,this}var Z1=0,Oa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fa(e),t.set(e,n)),n}},Fa=class{constructor(e){this.id=Z1++,this.code=e,this.usedTimes=0}};function J1(i,e,t,n,s,r,a){let o=new Os,l=new Oa,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return v===0?"uv":`uv${v}`}function m(v,w,F,G,j){let P=G.fog,k=j.geometry,R=v.isMeshStandardMaterial?G.environment:null,D=(v.isMeshStandardMaterial?t:e).get(v.envMap||R),z=D&&D.mapping===mo?D.image.height:null,N=_[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let H=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,W=H!==void 0?H.length:0,te=0;k.morphAttributes.position!==void 0&&(te=1),k.morphAttributes.normal!==void 0&&(te=2),k.morphAttributes.color!==void 0&&(te=3);let V,Z,ee,xe;if(N){let Ft=mn[N];V=Ft.vertexShader,Z=Ft.fragmentShader}else V=v.vertexShader,Z=v.fragmentShader,l.update(v),ee=l.getVertexShaderID(v),xe=l.getFragmentShaderID(v);let me=i.getRenderTarget(),Pe=j.isInstancedMesh===!0,ve=j.isBatchedMesh===!0,we=!!v.map,Se=!!v.matcap,L=!!D,re=!!v.aoMap,$=!!v.lightMap,ae=!!v.bumpMap,Q=!!v.normalMap,Ee=!!v.displacementMap,ge=!!v.emissiveMap,le=!!v.metalnessMap,Te=!!v.roughnessMap,Be=v.anisotropy>0,tt=v.clearcoat>0,T=v.iridescence>0,M=v.sheen>0,X=v.transmission>0,oe=Be&&!!v.anisotropyMap,ie=tt&&!!v.clearcoatMap,ce=tt&&!!v.clearcoatNormalMap,Ae=tt&&!!v.clearcoatRoughnessMap,de=T&&!!v.iridescenceMap,_e=T&&!!v.iridescenceThicknessMap,De=M&&!!v.sheenColorMap,je=M&&!!v.sheenRoughnessMap,ue=!!v.specularMap,Qe=!!v.specularColorMap,Oe=!!v.specularIntensityMap,Ue=X&&!!v.transmissionMap,Ce=X&&!!v.thicknessMap,be=!!v.gradientMap,qe=!!v.alphaMap,U=v.alphaTest>0,ye=!!v.alphaHash,he=!!v.extensions,K=!!k.attributes.uv1,fe=!!k.attributes.uv2,Ie=!!k.attributes.uv3,$e=Yn;return v.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&($e=i.toneMapping),{isWebGL2:h,shaderID:N,shaderType:v.type,shaderName:v.name,vertexShader:V,fragmentShader:Z,defines:v.defines,customVertexShaderID:ee,customFragmentShaderID:xe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:ve,instancing:Pe,instancingColor:Pe&&j.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:In,map:we,matcap:Se,envMap:L,envMapMode:L&&D.mapping,envMapCubeUVHeight:z,aoMap:re,lightMap:$,bumpMap:ae,normalMap:Q,displacementMap:d&&Ee,emissiveMap:ge,normalMapObjectSpace:Q&&v.normalMapType===fu,normalMapTangentSpace:Q&&v.normalMapType===ml,metalnessMap:le,roughnessMap:Te,anisotropy:Be,anisotropyMap:oe,clearcoat:tt,clearcoatMap:ie,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ae,iridescence:T,iridescenceMap:de,iridescenceThicknessMap:_e,sheen:M,sheenColorMap:De,sheenRoughnessMap:je,specularMap:ue,specularColorMap:Qe,specularIntensityMap:Oe,transmission:X,transmissionMap:Ue,thicknessMap:Ce,gradientMap:be,opaque:v.transparent===!1&&v.blending===$i,alphaMap:qe,alphaTest:U,alphaHash:ye,combine:v.combine,mapUv:we&&g(v.map.channel),aoMapUv:re&&g(v.aoMap.channel),lightMapUv:$&&g(v.lightMap.channel),bumpMapUv:ae&&g(v.bumpMap.channel),normalMapUv:Q&&g(v.normalMap.channel),displacementMapUv:Ee&&g(v.displacementMap.channel),emissiveMapUv:ge&&g(v.emissiveMap.channel),metalnessMapUv:le&&g(v.metalnessMap.channel),roughnessMapUv:Te&&g(v.roughnessMap.channel),anisotropyMapUv:oe&&g(v.anisotropyMap.channel),clearcoatMapUv:ie&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:De&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:je&&g(v.sheenRoughnessMap.channel),specularMapUv:ue&&g(v.specularMap.channel),specularColorMapUv:Qe&&g(v.specularColorMap.channel),specularIntensityMapUv:Oe&&g(v.specularIntensityMap.channel),transmissionMapUv:Ue&&g(v.transmissionMap.channel),thicknessMapUv:Ce&&g(v.thicknessMap.channel),alphaMapUv:qe&&g(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Q||Be),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:K,vertexUv2s:fe,vertexUv3s:Ie,pointsUvs:j.isPoints===!0&&!!k.attributes.uv&&(we||qe),fog:!!P,useFog:v.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:j.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:te,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,useLegacyLights:i._useLegacyLights,decodeVideoTexture:we&&v.map.isVideoTexture===!0&&et.getTransfer(v.map.colorSpace)===st,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Dt,flipSided:v.side===ft,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:he&&v.extensions.derivatives===!0,extensionFragDepth:he&&v.extensions.fragDepth===!0,extensionDrawBuffers:he&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:he&&v.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function p(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let F in v.defines)w.push(F),w.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(y(w,v),x(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function y(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function x(v,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),v.push(o.mask)}function S(v){let w=_[v.type],F;if(w){let G=mn[w];F=Bu.clone(G.uniforms)}else F=v.uniforms;return F}function E(v,w){let F;for(let G=0,j=c.length;G<j;G++){let P=c[G];if(P.cacheKey===w){F=P,++F.usedTimes;break}}return F===void 0&&(F=new Y1(i,w,v,r),c.push(F)),F}function A(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),v.destroy()}}function I(v){l.remove(v)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:E,releaseProgram:A,releaseShaderCache:I,programs:c,dispose:O}}function $1(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function K1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function gc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _c(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,_,g,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function o(u,d,f,_,g,m){let p=a(u,d,f,_,g,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,_,g,m){let p=a(u,d,f,_,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||K1),n.length>1&&n.sort(d||gc),s.length>1&&s.sort(d||gc)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function j1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new _c,i.set(n,[a])):s>=r.length?(a=new _c,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Xe};break;case"SpotLight":t={position:new C,direction:new C,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function em(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tm=0;function nm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function im(i,e){let t=new Q1,n=em(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new C);let r=new C,a=new pt,o=new pt;function l(h,u){let d=0,f=0,_=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let g=0,m=0,p=0,y=0,x=0,S=0,E=0,A=0,I=0,O=0,v=0;h.sort(nm);let w=u===!0?Math.PI:1;for(let G=0,j=h.length;G<j;G++){let P=h[G],k=P.color,R=P.intensity,D=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=k.r*R*w,f+=k.g*R*w,_+=k.b*R*w;else if(P.isLightProbe){for(let N=0;N<9;N++)s.probe[N].addScaledVector(P.sh.coefficients[N],R);v++}else if(P.isDirectionalLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity*w),P.castShadow){let H=P.shadow,W=n.get(P);W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,s.directionalShadow[g]=W,s.directionalShadowMap[g]=z,s.directionalShadowMatrix[g]=P.shadow.matrix,S++}s.directional[g]=N,g++}else if(P.isSpotLight){let N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(k).multiplyScalar(R*w),N.distance=D,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,s.spot[p]=N;let H=P.shadow;if(P.map&&(s.spotLightMap[I]=P.map,I++,H.updateMatrices(P),P.castShadow&&O++),s.spotLightMatrix[p]=H.matrix,P.castShadow){let W=n.get(P);W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,s.spotShadow[p]=W,s.spotShadowMap[p]=z,A++}p++}else if(P.isRectAreaLight){let N=t.get(P);N.color.copy(k).multiplyScalar(R),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),s.rectArea[y]=N,y++}else if(P.isPointLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity*w),N.distance=P.distance,N.decay=P.decay,P.castShadow){let H=P.shadow,W=n.get(P);W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,W.shadowCameraNear=H.camera.near,W.shadowCameraFar=H.camera.far,s.pointShadow[m]=W,s.pointShadowMap[m]=z,s.pointShadowMatrix[m]=P.shadow.matrix,E++}s.point[m]=N,m++}else if(P.isHemisphereLight){let N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(R*w),N.groundColor.copy(P.groundColor).multiplyScalar(R*w),s.hemi[x]=N,x++}}y>0&&(e.isWebGL2||i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pe.LTC_FLOAT_1,s.rectAreaLTC2=pe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pe.LTC_HALF_1,s.rectAreaLTC2=pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=_;let F=s.hash;(F.directionalLength!==g||F.pointLength!==m||F.spotLength!==p||F.rectAreaLength!==y||F.hemiLength!==x||F.numDirectionalShadows!==S||F.numPointShadows!==E||F.numSpotShadows!==A||F.numSpotMaps!==I||F.numLightProbes!==v)&&(s.directional.length=g,s.spot.length=p,s.rectArea.length=y,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=A+I-O,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=v,F.directionalLength=g,F.pointLength=m,F.spotLength=p,F.rectAreaLength=y,F.hemiLength=x,F.numDirectionalShadows=S,F.numPointShadows=E,F.numSpotShadows=A,F.numSpotMaps=I,F.numLightProbes=v,s.version=tm++)}function c(h,u){let d=0,f=0,_=0,g=0,m=0,p=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let S=h[y];if(S.isDirectionalLight){let E=s.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(S.isSpotLight){let E=s.spot[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),_++}else if(S.isRectAreaLight){let E=s.rectArea[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),o.identity(),a.copy(S.matrixWorld),a.premultiply(p),o.extractRotation(a),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let E=s.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let E=s.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function xc(i,e){let t=new im(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sm(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new xc(i,e),t.set(r,[l])):a>=o.length?(l=new xc(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Bs=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ba=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},rm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,om=`uniform sampler2D shadow_pass;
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
}`;function am(i,e,t){let n=new Fs,s=new se,r=new se,a=new it,o=new Bs({depthPacking:pl}),l=new Ba,c={},h=t.maxTextureSize,u={[$n]:ft,[ft]:$n,[Dt]:Dt},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:rm,fragmentShader:om}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new xt;_.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new He(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let p=this.type;this.render=function(E,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let O=i.getRenderTarget(),v=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),F=i.state;F.setBlending(qn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=p!==Cn&&this.type===Cn,j=p===Cn&&this.type!==Cn;for(let P=0,k=E.length;P<k;P++){let R=E[P],D=R.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let z=D.getFrameExtents();if(s.multiply(z),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,D.mapSize.y=r.y)),D.map===null||G===!0||j===!0){let H=this.type!==Cn?{minFilter:At,magFilter:At}:{};D.map!==null&&D.map.dispose(),D.map=new Dn(s.x,s.y,H),D.map.texture.name=R.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let N=D.getViewportCount();for(let H=0;H<N;H++){let W=D.getViewport(H);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(a),D.updateMatrices(R,H),n=D.getFrustum(),S(A,I,D.camera,R,this.type)}D.isPointLightShadow!==!0&&this.type===Cn&&y(D,I),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(O,v,w)};function y(E,A){let I=e.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Dn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,I,d,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,I,f,g,null)}function x(E,A,I,O){let v=null,w=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)v=w;else if(v=I.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let F=v.uuid,G=A.uuid,j=c[F];j===void 0&&(j={},c[F]=j);let P=j[G];P===void 0&&(P=v.clone(),j[G]=P),v=P}if(v.visible=A.visible,v.wireframe=A.wireframe,O===Cn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=i.properties.get(v);F.light=I}return v}function S(E,A,I,O,v){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Cn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let G=e.update(E),j=E.material;if(Array.isArray(j)){let P=G.groups;for(let k=0,R=P.length;k<R;k++){let D=P[k],z=j[D.materialIndex];if(z&&z.visible){let N=x(E,z,O,v);E.onBeforeShadow(i,E,A,I,G,N,D),i.renderBufferDirect(I,null,G,N,E,D),E.onAfterShadow(i,E,A,I,G,N,D)}}}else if(j.visible){let P=x(E,j,O,v);E.onBeforeShadow(i,E,A,I,G,P,null),i.renderBufferDirect(I,null,G,P,E,null),E.onAfterShadow(i,E,A,I,G,P,null)}}let F=E.children;for(let G=0,j=F.length;G<j;G++)S(F[G],A,I,O,v)}}function lm(i,e,t){let n=t.isWebGL2;function s(){let U=!1,ye=new it,he=null,K=new it(0,0,0,0);return{setMask:function(fe){he!==fe&&!U&&(i.colorMask(fe,fe,fe,fe),he=fe)},setLocked:function(fe){U=fe},setClear:function(fe,Ie,$e,St,Ft){Ft===!0&&(fe*=St,Ie*=St,$e*=St),ye.set(fe,Ie,$e,St),K.equals(ye)===!1&&(i.clearColor(fe,Ie,$e,St),K.copy(ye))},reset:function(){U=!1,he=null,K.set(-1,0,0,0)}}}function r(){let U=!1,ye=null,he=null,K=null;return{setTest:function(fe){fe?ve(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(fe){ye!==fe&&!U&&(i.depthMask(fe),ye=fe)},setFunc:function(fe){if(he!==fe){switch(fe){case Wh:i.depthFunc(i.NEVER);break;case Xh:i.depthFunc(i.ALWAYS);break;case qh:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case Yh:i.depthFunc(i.EQUAL);break;case Zh:i.depthFunc(i.GEQUAL);break;case Jh:i.depthFunc(i.GREATER);break;case $h:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=fe}},setLocked:function(fe){U=fe},setClear:function(fe){K!==fe&&(i.clearDepth(fe),K=fe)},reset:function(){U=!1,ye=null,he=null,K=null}}}function a(){let U=!1,ye=null,he=null,K=null,fe=null,Ie=null,$e=null,St=null,Ft=null;return{setTest:function(nt){U||(nt?ve(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(nt){ye!==nt&&!U&&(i.stencilMask(nt),ye=nt)},setFunc:function(nt,Bt,pn){(he!==nt||K!==Bt||fe!==pn)&&(i.stencilFunc(nt,Bt,pn),he=nt,K=Bt,fe=pn)},setOp:function(nt,Bt,pn){(Ie!==nt||$e!==Bt||St!==pn)&&(i.stencilOp(nt,Bt,pn),Ie=nt,$e=Bt,St=pn)},setLocked:function(nt){U=nt},setClear:function(nt){Ft!==nt&&(i.clearStencil(nt),Ft=nt)},reset:function(){U=!1,ye=null,he=null,K=null,fe=null,Ie=null,$e=null,St=null,Ft=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},f={},_=new WeakMap,g=[],m=null,p=!1,y=null,x=null,S=null,E=null,A=null,I=null,O=null,v=new Xe(0,0,0),w=0,F=!1,G=null,j=null,P=null,k=null,R=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,N=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=N>=1):H.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=N>=2);let W=null,te={},V=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),ee=new it().fromArray(V),xe=new it().fromArray(Z);function me(U,ye,he,K){let fe=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(U,Ie),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<he;$e++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(ye,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(ye+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return Ie}let Pe={};Pe[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Pe[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ve(i.DEPTH_TEST),l.setFunc(Ur),ge(!1),le(Kl),ve(i.CULL_FACE),Q(qn);function ve(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function we(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function Se(U,ye){return f[U]!==ye?(i.bindFramebuffer(U,ye),f[U]=ye,n&&(U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ye),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ye)),!0):!1}function L(U,ye){let he=g,K=!1;if(U)if(he=_.get(ye),he===void 0&&(he=[],_.set(ye,he)),U.isWebGLMultipleRenderTargets){let fe=U.texture;if(he.length!==fe.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,$e=fe.length;Ie<$e;Ie++)he[Ie]=i.COLOR_ATTACHMENT0+Ie;he.length=fe.length,K=!0}}else he[0]!==i.COLOR_ATTACHMENT0&&(he[0]=i.COLOR_ATTACHMENT0,K=!0);else he[0]!==i.BACK&&(he[0]=i.BACK,K=!0);K&&(t.isWebGL2?i.drawBuffers(he):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(he))}function re(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let $={[pi]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ph]:i.FUNC_REVERSE_SUBTRACT};if(n)$[t0]=i.MIN,$[n0]=i.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&($[t0]=U.MIN_EXT,$[n0]=U.MAX_EXT)}let ae={[Lh]:i.ZERO,[Ih]:i.ONE,[Dh]:i.SRC_COLOR,[ya]:i.SRC_ALPHA,[zh]:i.SRC_ALPHA_SATURATE,[Fh]:i.DST_COLOR,[Nh]:i.DST_ALPHA,[Uh]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[Bh]:i.ONE_MINUS_DST_COLOR,[Oh]:i.ONE_MINUS_DST_ALPHA,[Hh]:i.CONSTANT_COLOR,[kh]:i.ONE_MINUS_CONSTANT_COLOR,[Vh]:i.CONSTANT_ALPHA,[Gh]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(U,ye,he,K,fe,Ie,$e,St,Ft,nt){if(U===qn){p===!0&&(we(i.BLEND),p=!1);return}if(p===!1&&(ve(i.BLEND),p=!0),U!==Rh){if(U!==y||nt!==F){if((x!==pi||A!==pi)&&(i.blendEquation(i.FUNC_ADD),x=pi,A=pi),nt)switch(U){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case e0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case e0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,E=null,I=null,O=null,v.set(0,0,0),w=0,y=U,F=nt}return}fe=fe||ye,Ie=Ie||he,$e=$e||K,(ye!==x||fe!==A)&&(i.blendEquationSeparate($[ye],$[fe]),x=ye,A=fe),(he!==S||K!==E||Ie!==I||$e!==O)&&(i.blendFuncSeparate(ae[he],ae[K],ae[Ie],ae[$e]),S=he,E=K,I=Ie,O=$e),(St.equals(v)===!1||Ft!==w)&&(i.blendColor(St.r,St.g,St.b,Ft),v.copy(St),w=Ft),y=U,F=!1}function Ee(U,ye){U.side===Dt?we(i.CULL_FACE):ve(i.CULL_FACE);let he=U.side===ft;ye&&(he=!he),ge(he),U.blending===$i&&U.transparent===!1?Q(qn):Q(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let K=U.stencilWrite;c.setTest(K),K&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Be(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(U){G!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),G=U)}function le(U){U!==Th?(ve(i.CULL_FACE),U!==j&&(U===Kl?i.cullFace(i.BACK):U===Ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),j=U}function Te(U){U!==P&&(z&&i.lineWidth(U),P=U)}function Be(U,ye,he){U?(ve(i.POLYGON_OFFSET_FILL),(k!==ye||R!==he)&&(i.polygonOffset(ye,he),k=ye,R=he)):we(i.POLYGON_OFFSET_FILL)}function tt(U){U?ve(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function T(U){U===void 0&&(U=i.TEXTURE0+D-1),W!==U&&(i.activeTexture(U),W=U)}function M(U,ye,he){he===void 0&&(W===null?he=i.TEXTURE0+D-1:he=W);let K=te[he];K===void 0&&(K={type:void 0,texture:void 0},te[he]=K),(K.type!==U||K.texture!==ye)&&(W!==he&&(i.activeTexture(he),W=he),i.bindTexture(U,ye||Pe[U]),K.type=U,K.texture=ye)}function X(){let U=te[W];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function oe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function je(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Qe(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(U){ee.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ee.copy(U))}function Ue(U){xe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),xe.copy(U))}function Ce(U,ye){let he=u.get(ye);he===void 0&&(he=new WeakMap,u.set(ye,he));let K=he.get(U);K===void 0&&(K=i.getUniformBlockIndex(ye,U.name),he.set(U,K))}function be(U,ye){let K=u.get(ye).get(U);h.get(ye)!==K&&(i.uniformBlockBinding(ye,K,U.__bindingPointIndex),h.set(ye,K))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},W=null,te={},f={},_=new WeakMap,g=[],m=null,p=!1,y=null,x=null,S=null,E=null,A=null,I=null,O=null,v=new Xe(0,0,0),w=0,F=!1,G=null,j=null,P=null,k=null,R=null,ee.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:ve,disable:we,bindFramebuffer:Se,drawBuffers:L,useProgram:re,setBlending:Q,setMaterial:Ee,setFlipSided:ge,setCullFace:le,setLineWidth:Te,setPolygonOffset:Be,setScissorTest:tt,activeTexture:T,bindTexture:M,unbindTexture:X,compressedTexImage2D:oe,compressedTexImage3D:ie,texImage2D:ue,texImage3D:Qe,updateUBOMapping:Ce,uniformBlockBinding:be,texStorage2D:De,texStorage3D:je,texSubImage2D:ce,texSubImage3D:Ae,compressedTexSubImage2D:de,compressedTexSubImage3D:_e,scissor:Oe,viewport:Ue,reset:qe}}function cm(i,e,t,n,s,r,a){let o=s.isWebGL2,l=s.maxTextures,c=s.maxCubemapSize,h=s.maxTextureSize,u=s.maxSamples,d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new WeakMap,g,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(T,M){return p?new OffscreenCanvas(T,M):kr("canvas")}function x(T,M,X,oe){let ie=1;if((T.width>oe||T.height>oe)&&(ie=oe/Math.max(T.width,T.height)),ie<1||M===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let ce=M?Aa:Math.floor,Ae=ce(ie*T.width),de=ce(ie*T.height);g===void 0&&(g=y(Ae,de));let _e=X?y(Ae,de):g;return _e.width=Ae,_e.height=de,_e.getContext("2d").drawImage(T,0,0,Ae,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Ae+"x"+de+")."),_e}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function S(T){return N0(T.width)&&N0(T.height)}function E(T){return o?!1:T.wrapS!==on||T.wrapT!==on||T.minFilter!==At&&T.minFilter!==_t}function A(T,M){return T.generateMipmaps&&M&&T.minFilter!==At&&T.minFilter!==_t}function I(T){i.generateMipmap(T)}function O(T,M,X,oe,ie=!1){if(o===!1)return M;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ce=M;if(M===i.RED&&(X===i.FLOAT&&(ce=i.R32F),X===i.HALF_FLOAT&&(ce=i.R16F),X===i.UNSIGNED_BYTE&&(ce=i.R8)),M===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ce=i.R8UI),X===i.UNSIGNED_SHORT&&(ce=i.R16UI),X===i.UNSIGNED_INT&&(ce=i.R32UI),X===i.BYTE&&(ce=i.R8I),X===i.SHORT&&(ce=i.R16I),X===i.INT&&(ce=i.R32I)),M===i.RG&&(X===i.FLOAT&&(ce=i.RG32F),X===i.HALF_FLOAT&&(ce=i.RG16F),X===i.UNSIGNED_BYTE&&(ce=i.RG8)),M===i.RGBA){let Ae=ie?Fr:et.getTransfer(oe);X===i.FLOAT&&(ce=i.RGBA32F),X===i.HALF_FLOAT&&(ce=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ce=Ae===st?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function v(T,M,X){return A(T,X)===!0||T.isFramebufferTexture&&T.minFilter!==At&&T.minFilter!==_t?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function w(T){return T===At||T===i0||T===Bo?i.NEAREST:i.LINEAR}function F(T){let M=T.target;M.removeEventListener("dispose",F),j(M),M.isVideoTexture&&_.delete(M)}function G(T){let M=T.target;M.removeEventListener("dispose",G),k(M)}function j(T){let M=n.get(T);if(M.__webglInit===void 0)return;let X=T.source,oe=m.get(X);if(oe){let ie=oe[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&P(T),Object.keys(oe).length===0&&m.delete(X)}n.remove(T)}function P(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let X=T.source,oe=m.get(X);delete oe[M.__cacheKey],a.memory.textures--}function k(T){let M=T.texture,X=n.get(T),oe=n.get(M);if(oe.__webglTexture!==void 0&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(X.__webglFramebuffer[ie]))for(let ce=0;ce<X.__webglFramebuffer[ie].length;ce++)i.deleteFramebuffer(X.__webglFramebuffer[ie][ce]);else i.deleteFramebuffer(X.__webglFramebuffer[ie]);X.__webglDepthbuffer&&i.deleteRenderbuffer(X.__webglDepthbuffer[ie])}else{if(Array.isArray(X.__webglFramebuffer))for(let ie=0;ie<X.__webglFramebuffer.length;ie++)i.deleteFramebuffer(X.__webglFramebuffer[ie]);else i.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&i.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&i.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let ie=0;ie<X.__webglColorRenderbuffer.length;ie++)X.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(X.__webglColorRenderbuffer[ie]);X.__webglDepthRenderbuffer&&i.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ie=0,ce=M.length;ie<ce;ie++){let Ae=n.get(M[ie]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(M[ie])}n.remove(M),n.remove(T)}let R=0;function D(){R=0}function z(){let T=R;return T>=l&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+l),R+=1,T}function N(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function H(T,M){let X=n.get(T);if(T.isVideoTexture&&Be(T),T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){let oe=T.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ve(X,T,M);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+M)}function W(T,M){let X=n.get(T);if(T.version>0&&X.__version!==T.version){ve(X,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+M)}function te(T,M){let X=n.get(T);if(T.version>0&&X.__version!==T.version){ve(X,T,M);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+M)}function V(T,M){let X=n.get(T);if(T.version>0&&X.__version!==T.version){we(X,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+M)}let Z={[ts]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},ee={[At]:i.NEAREST,[i0]:i.NEAREST_MIPMAP_NEAREST,[Bo]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[su]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},xe={[pu]:i.NEVER,[yu]:i.ALWAYS,[mu]:i.LESS,[zc]:i.LEQUAL,[gu]:i.EQUAL,[vu]:i.GEQUAL,[_u]:i.GREATER,[xu]:i.NOTEQUAL};function me(T,M,X){if(X?(i.texParameteri(T,i.TEXTURE_WRAP_S,Z[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Z[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Z[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ee[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ee[M.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==on||M.wrapT!==on)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,w(M.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,w(M.minFilter)),M.minFilter!==At&&M.minFilter!==_t&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,xe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let oe=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===At||M.minFilter!==Bo&&M.minFilter!==Ds||M.type===gn&&e.has("OES_texture_float_linear")===!1||o===!1&&M.type===Us&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(T,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function Pe(T,M){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",F));let oe=M.source,ie=m.get(oe);ie===void 0&&(ie={},m.set(oe,ie));let ce=N(M);if(ce!==T.__cacheKey){ie[ce]===void 0&&(ie[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ie[ce].usedTimes++;let Ae=ie[T.__cacheKey];Ae!==void 0&&(ie[T.__cacheKey].usedTimes--,Ae.usedTimes===0&&P(M)),T.__cacheKey=ce,T.__webglTexture=ie[ce].texture}return X}function ve(T,M,X){let oe=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(oe=i.TEXTURE_3D);let ie=Pe(T,M),ce=M.source;t.bindTexture(oe,T.__webglTexture,i.TEXTURE0+X);let Ae=n.get(ce);if(ce.version!==Ae.__version||ie===!0){t.activeTexture(i.TEXTURE0+X);let de=et.getPrimaries(et.workingColorSpace),_e=M.colorSpace===Kt?null:et.getPrimaries(M.colorSpace),De=M.colorSpace===Kt||de===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let je=E(M)&&S(M.image)===!1,ue=x(M.image,je,!1,h);ue=tt(M,ue);let Qe=S(ue)||o,Oe=r.convert(M.format,M.colorSpace),Ue=r.convert(M.type),Ce=O(M.internalFormat,Oe,Ue,M.colorSpace,M.isVideoTexture);me(oe,M,Qe);let be,qe=M.mipmaps,U=o&&M.isVideoTexture!==!0&&Ce!==Fc,ye=Ae.__version===void 0||ie===!0,he=v(M,ue,Qe);if(M.isDepthTexture)Ce=i.DEPTH_COMPONENT,o?M.type===gn?Ce=i.DEPTH_COMPONENT32F:M.type===Xn?Ce=i.DEPTH_COMPONENT24:M.type===gi?Ce=i.DEPTH24_STENCIL8:Ce=i.DEPTH_COMPONENT16:M.type===gn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===_i&&Ce===i.DEPTH_COMPONENT&&M.type!==dl&&M.type!==Xn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Xn,Ue=r.convert(M.type)),M.format===ns&&Ce===i.DEPTH_COMPONENT&&(Ce=i.DEPTH_STENCIL,M.type!==gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=gi,Ue=r.convert(M.type))),ye&&(U?t.texStorage2D(i.TEXTURE_2D,1,Ce,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Ce,ue.width,ue.height,0,Oe,Ue,null));else if(M.isDataTexture)if(qe.length>0&&Qe){U&&ye&&t.texStorage2D(i.TEXTURE_2D,he,Ce,qe[0].width,qe[0].height);for(let K=0,fe=qe.length;K<fe;K++)be=qe[K],U?t.texSubImage2D(i.TEXTURE_2D,K,0,0,be.width,be.height,Oe,Ue,be.data):t.texImage2D(i.TEXTURE_2D,K,Ce,be.width,be.height,0,Oe,Ue,be.data);M.generateMipmaps=!1}else U?(ye&&t.texStorage2D(i.TEXTURE_2D,he,Ce,ue.width,ue.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue.width,ue.height,Oe,Ue,ue.data)):t.texImage2D(i.TEXTURE_2D,0,Ce,ue.width,ue.height,0,Oe,Ue,ue.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Ce,qe[0].width,qe[0].height,ue.depth);for(let K=0,fe=qe.length;K<fe;K++)be=qe[K],M.format!==an?Oe!==null?U?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,be.width,be.height,ue.depth,Oe,be.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Ce,be.width,be.height,ue.depth,0,be.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?t.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,be.width,be.height,ue.depth,Oe,Ue,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,K,Ce,be.width,be.height,ue.depth,0,Oe,Ue,be.data)}else{U&&ye&&t.texStorage2D(i.TEXTURE_2D,he,Ce,qe[0].width,qe[0].height);for(let K=0,fe=qe.length;K<fe;K++)be=qe[K],M.format!==an?Oe!==null?U?t.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,be.width,be.height,Oe,be.data):t.compressedTexImage2D(i.TEXTURE_2D,K,Ce,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?t.texSubImage2D(i.TEXTURE_2D,K,0,0,be.width,be.height,Oe,Ue,be.data):t.texImage2D(i.TEXTURE_2D,K,Ce,be.width,be.height,0,Oe,Ue,be.data)}else if(M.isDataArrayTexture)U?(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Ce,ue.width,ue.height,ue.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Oe,Ue,ue.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,ue.width,ue.height,ue.depth,0,Oe,Ue,ue.data);else if(M.isData3DTexture)U?(ye&&t.texStorage3D(i.TEXTURE_3D,he,Ce,ue.width,ue.height,ue.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Oe,Ue,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,ue.width,ue.height,ue.depth,0,Oe,Ue,ue.data);else if(M.isFramebufferTexture){if(ye)if(U)t.texStorage2D(i.TEXTURE_2D,he,Ce,ue.width,ue.height);else{let K=ue.width,fe=ue.height;for(let Ie=0;Ie<he;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,Ce,K,fe,0,Oe,Ue,null),K>>=1,fe>>=1}}else if(qe.length>0&&Qe){U&&ye&&t.texStorage2D(i.TEXTURE_2D,he,Ce,qe[0].width,qe[0].height);for(let K=0,fe=qe.length;K<fe;K++)be=qe[K],U?t.texSubImage2D(i.TEXTURE_2D,K,0,0,Oe,Ue,be):t.texImage2D(i.TEXTURE_2D,K,Ce,Oe,Ue,be);M.generateMipmaps=!1}else U?(ye&&t.texStorage2D(i.TEXTURE_2D,he,Ce,ue.width,ue.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe,Ue,ue)):t.texImage2D(i.TEXTURE_2D,0,Ce,Oe,Ue,ue);A(M,Qe)&&I(oe),Ae.__version=ce.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function we(T,M,X){if(M.image.length!==6)return;let oe=Pe(T,M),ie=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+X);let ce=n.get(ie);if(ie.version!==ce.__version||oe===!0){t.activeTexture(i.TEXTURE0+X);let Ae=et.getPrimaries(et.workingColorSpace),de=M.colorSpace===Kt?null:et.getPrimaries(M.colorSpace),_e=M.colorSpace===Kt||Ae===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let De=M.isCompressedTexture||M.image[0].isCompressedTexture,je=M.image[0]&&M.image[0].isDataTexture,ue=[];for(let K=0;K<6;K++)!De&&!je?ue[K]=x(M.image[K],!1,!0,c):ue[K]=je?M.image[K].image:M.image[K],ue[K]=tt(M,ue[K]);let Qe=ue[0],Oe=S(Qe)||o,Ue=r.convert(M.format,M.colorSpace),Ce=r.convert(M.type),be=O(M.internalFormat,Ue,Ce,M.colorSpace),qe=o&&M.isVideoTexture!==!0,U=ce.__version===void 0||oe===!0,ye=v(M,Qe,Oe);me(i.TEXTURE_CUBE_MAP,M,Oe);let he;if(De){qe&&U&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,be,Qe.width,Qe.height);for(let K=0;K<6;K++){he=ue[K].mipmaps;for(let fe=0;fe<he.length;fe++){let Ie=he[fe];M.format!==an?Ue!==null?qe?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,0,0,Ie.width,Ie.height,Ue,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,be,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,0,0,Ie.width,Ie.height,Ue,Ce,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,be,Ie.width,Ie.height,0,Ue,Ce,Ie.data)}}}else{he=M.mipmaps,qe&&U&&(he.length>0&&ye++,t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,be,ue[0].width,ue[0].height));for(let K=0;K<6;K++)if(je){qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ue[K].width,ue[K].height,Ue,Ce,ue[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,be,ue[K].width,ue[K].height,0,Ue,Ce,ue[K].data);for(let fe=0;fe<he.length;fe++){let $e=he[fe].image[K].image;qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,0,0,$e.width,$e.height,Ue,Ce,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,be,$e.width,$e.height,0,Ue,Ce,$e.data)}}else{qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ue,Ce,ue[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,be,Ue,Ce,ue[K]);for(let fe=0;fe<he.length;fe++){let Ie=he[fe];qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,0,0,Ue,Ce,Ie.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,be,Ue,Ce,Ie.image[K])}}}A(M,Oe)&&I(i.TEXTURE_CUBE_MAP),ce.__version=ie.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Se(T,M,X,oe,ie,ce){let Ae=r.convert(X.format,X.colorSpace),de=r.convert(X.type),_e=O(X.internalFormat,Ae,de,X.colorSpace);if(!n.get(M).__hasExternalTextures){let je=Math.max(1,M.width>>ce),ue=Math.max(1,M.height>>ce);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,ce,_e,je,ue,M.depth,0,Ae,de,null):t.texImage2D(ie,ce,_e,je,ue,0,Ae,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Te(M)?d.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ie,n.get(X).__webglTexture,0,le(M)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ie,n.get(X).__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function L(T,M,X){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer&&!M.stencilBuffer){let oe=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(X||Te(M)){let ie=M.depthTexture;ie&&ie.isDepthTexture&&(ie.type===gn?oe=i.DEPTH_COMPONENT32F:ie.type===Xn&&(oe=i.DEPTH_COMPONENT24));let ce=le(M);Te(M)?d.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,oe,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,oe,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,oe,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(M.depthBuffer&&M.stencilBuffer){let oe=le(M);X&&Te(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,i.DEPTH24_STENCIL8,M.width,M.height):Te(M)?d.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let oe=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let ie=0;ie<oe.length;ie++){let ce=oe[ie],Ae=r.convert(ce.format,ce.colorSpace),de=r.convert(ce.type),_e=O(ce.internalFormat,Ae,de,ce.colorSpace),De=le(M);X&&Te(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,_e,M.width,M.height):Te(M)?d.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,_e,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,_e,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),H(M.depthTexture,0);let oe=n.get(M.depthTexture).__webglTexture,ie=le(M);if(M.depthTexture.format===_i)Te(M)?d.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(M.depthTexture.format===ns)Te(M)?d.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function $(T){let M=n.get(T),X=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");re(M.__webglFramebuffer,T)}else if(X){M.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[oe]),M.__webglDepthbuffer[oe]=i.createRenderbuffer(),L(M.__webglDepthbuffer[oe],T,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),L(M.__webglDepthbuffer,T,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(T,M,X){let oe=n.get(T);M!==void 0&&Se(oe.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&$(T)}function Q(T){let M=T.texture,X=n.get(T),oe=n.get(M);T.addEventListener("dispose",G),T.isWebGLMultipleRenderTargets!==!0&&(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=M.version,a.memory.textures++);let ie=T.isWebGLCubeRenderTarget===!0,ce=T.isWebGLMultipleRenderTargets===!0,Ae=S(T)||o;if(ie){X.__webglFramebuffer=[];for(let de=0;de<6;de++)if(o&&M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[de]=[];for(let _e=0;_e<M.mipmaps.length;_e++)X.__webglFramebuffer[de][_e]=i.createFramebuffer()}else X.__webglFramebuffer[de]=i.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let de=0;de<M.mipmaps.length;de++)X.__webglFramebuffer[de]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ce)if(s.drawBuffers){let de=T.texture;for(let _e=0,De=de.length;_e<De;_e++){let je=n.get(de[_e]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&Te(T)===!1){let de=ce?M:[M];X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let _e=0;_e<de.length;_e++){let De=de[_e];X.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[_e]);let je=r.convert(De.format,De.colorSpace),ue=r.convert(De.type),Qe=O(De.internalFormat,je,ue,De.colorSpace,T.isXRRenderTarget===!0),Oe=le(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Qe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,X.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),L(X.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),me(i.TEXTURE_CUBE_MAP,M,Ae);for(let de=0;de<6;de++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)Se(X.__webglFramebuffer[de][_e],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else Se(X.__webglFramebuffer[de],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);A(M,Ae)&&I(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){let de=T.texture;for(let _e=0,De=de.length;_e<De;_e++){let je=de[_e],ue=n.get(je);t.bindTexture(i.TEXTURE_2D,ue.__webglTexture),me(i.TEXTURE_2D,je,Ae),Se(X.__webglFramebuffer,T,je,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),A(je,Ae)&&I(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?de=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(de,oe.__webglTexture),me(de,M,Ae),o&&M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)Se(X.__webglFramebuffer[_e],T,M,i.COLOR_ATTACHMENT0,de,_e);else Se(X.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,de,0);A(M,Ae)&&I(de),t.unbindTexture()}T.depthBuffer&&$(T)}function Ee(T){let M=S(T)||o,X=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let oe=0,ie=X.length;oe<ie;oe++){let ce=X[oe];if(A(ce,M)){let Ae=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,de=n.get(ce).__webglTexture;t.bindTexture(Ae,de),I(Ae),t.unbindTexture()}}}function ge(T){if(o&&T.samples>0&&Te(T)===!1){let M=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],X=T.width,oe=T.height,ie=i.COLOR_BUFFER_BIT,ce=[],Ae=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(T),_e=T.isWebGLMultipleRenderTargets===!0;if(_e)for(let De=0;De<M.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let De=0;De<M.length;De++){ce.push(i.COLOR_ATTACHMENT0+De),T.depthBuffer&&ce.push(Ae);let je=de.__ignoreDepthValues!==void 0?de.__ignoreDepthValues:!1;if(je===!1&&(T.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),_e&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[De]),je===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ae]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ae])),_e){let ue=n.get(M[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,X,oe,0,0,X,oe,ie,i.NEAREST),f&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let De=0;De<M.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,de.__webglColorRenderbuffer[De]);let je=n.get(M[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}}function le(T){return Math.min(u,T.samples)}function Te(T){let M=n.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Be(T){let M=a.render.frame;_.get(T)!==M&&(_.set(T,M),T.update())}function tt(T,M){let X=T.colorSpace,oe=T.format,ie=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===wa||X!==In&&X!==Kt&&(et.getTransfer(X)===st?o===!1?e.has("EXT_sRGB")===!0&&oe===an?(T.format=wa,T.minFilter=_t,T.generateMipmaps=!1):M=Vr.sRGBToLinear(M):(oe!==an||ie!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=V,this.rebindTextures=ae,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Te}function hm(i,e,t){let n=t.isWebGL2;function s(r,a=Kt){let o,l=et.getTransfer(a);if(r===Zn)return i.UNSIGNED_BYTE;if(r===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Dc)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ru)return i.BYTE;if(r===ou)return i.SHORT;if(r===dl)return i.UNSIGNED_SHORT;if(r===Lc)return i.INT;if(r===Xn)return i.UNSIGNED_INT;if(r===gn)return i.FLOAT;if(r===Us)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===au)return i.ALPHA;if(r===an)return i.RGBA;if(r===lu)return i.LUMINANCE;if(r===cu)return i.LUMINANCE_ALPHA;if(r===_i)return i.DEPTH_COMPONENT;if(r===ns)return i.DEPTH_STENCIL;if(r===wa)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===fl)return i.RED;if(r===Uc)return i.RED_INTEGER;if(r===hu)return i.RG;if(r===Nc)return i.RG_INTEGER;if(r===Oc)return i.RGBA_INTEGER;if(r===zo||r===Ho||r===ko||r===Vo)if(l===st)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===zo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ho)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Vo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===zo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ho)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ko)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Vo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===s0||r===r0||r===o0||r===a0)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===s0)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===r0)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===o0)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===a0)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Fc)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===l0||r===c0)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===l0)return l===st?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===c0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===h0||r===u0||r===d0||r===f0||r===p0||r===m0||r===g0||r===_0||r===x0||r===v0||r===y0||r===M0||r===S0||r===b0)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===h0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===u0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===d0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===f0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===p0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===m0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===g0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===_0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===x0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===v0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===y0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===M0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===S0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===b0)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Go||r===E0||r===w0)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Go)return l===st?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===E0)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===w0)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===uu||r===T0||r===A0||r===R0)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Go)return o.COMPRESSED_RED_RGTC1_EXT;if(r===T0)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===A0)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===R0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===gi?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var za=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Je=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},um={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(um)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ha=class extends Kn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null,g=t.getContextAttributes(),m=null,p=null,y=[],x=[],S=new se,E=null,A=new Ct;A.layers.enable(1),A.viewport=new it;let I=new Ct;I.layers.enable(2),I.viewport=new it;let O=[A,I],v=new za;v.layers.enable(1),v.layers.enable(2);let w=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Z=y[V];return Z===void 0&&(Z=new Ps,y[V]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(V){let Z=y[V];return Z===void 0&&(Z=new Ps,y[V]=Z),Z.getGripSpace()},this.getHand=function(V){let Z=y[V];return Z===void 0&&(Z=new Ps,y[V]=Z),Z.getHandSpace()};function G(V){let Z=x.indexOf(V.inputSource);if(Z===-1)return;let ee=y[Z];ee!==void 0&&(ee.update(V.inputSource,V.frame,c||a),ee.dispatchEvent({type:V.type,data:V.inputSource}))}function j(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",P);for(let V=0;V<y.length;V++){let Z=x[V];Z!==null&&(x[V]=null,y[V].disconnect(Z))}w=null,F=null,e.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",j),s.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Z={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Dn(f.framebufferWidth,f.framebufferHeight,{format:an,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Z=null,ee=null,xe=null;g.depth&&(xe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=g.stencil?ns:_i,ee=g.stencil?gi:Xn);let me={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(me),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new Dn(d.textureWidth,d.textureHeight,{format:an,type:Zn,depthTexture:new jr(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let Pe=e.properties.get(p);Pe.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(V){for(let Z=0;Z<V.removed.length;Z++){let ee=V.removed[Z],xe=x.indexOf(ee);xe>=0&&(x[xe]=null,y[xe].disconnect(ee))}for(let Z=0;Z<V.added.length;Z++){let ee=V.added[Z],xe=x.indexOf(ee);if(xe===-1){for(let Pe=0;Pe<y.length;Pe++)if(Pe>=x.length){x.push(ee),xe=Pe;break}else if(x[Pe]===null){x[Pe]=ee,xe=Pe;break}if(xe===-1)break}let me=y[xe];me&&me.connect(ee)}}let k=new C,R=new C;function D(V,Z,ee){k.setFromMatrixPosition(Z.matrixWorld),R.setFromMatrixPosition(ee.matrixWorld);let xe=k.distanceTo(R),me=Z.projectionMatrix.elements,Pe=ee.projectionMatrix.elements,ve=me[14]/(me[10]-1),we=me[14]/(me[10]+1),Se=(me[9]+1)/me[5],L=(me[9]-1)/me[5],re=(me[8]-1)/me[0],$=(Pe[8]+1)/Pe[0],ae=ve*re,Q=ve*$,Ee=xe/(-re+$),ge=Ee*-re;Z.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ge),V.translateZ(Ee),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let le=ve+Ee,Te=we+Ee,Be=ae-ge,tt=Q+(xe-ge),T=Se*we/Te*le,M=L*we/Te*le;V.projectionMatrix.makePerspective(Be,tt,T,M,le,Te),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function z(V,Z){Z===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Z.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;v.near=I.near=A.near=V.near,v.far=I.far=A.far=V.far,(w!==v.near||F!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,F=v.far);let Z=V.parent,ee=v.cameras;z(v,Z);for(let xe=0;xe<ee.length;xe++)z(ee[xe],Z);ee.length===2?D(v,A,I):v.projectionMatrix.copy(A.projectionMatrix),N(V,v,Z)};function N(V,Z,ee){ee===null?V.matrix.copy(Z.matrixWorld):(V.matrix.copy(ee.matrixWorld),V.matrix.invert(),V.matrix.multiply(Z.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Z.projectionMatrix),V.projectionMatrixInverse.copy(Z.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ta*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)};let H=null;function W(V,Z){if(h=Z.getViewerPose(c||a),_=Z,h!==null){let ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let xe=!1;ee.length!==v.cameras.length&&(v.cameras.length=0,xe=!0);for(let me=0;me<ee.length;me++){let Pe=ee[me],ve=null;if(f!==null)ve=f.getViewport(Pe);else{let Se=u.getViewSubImage(d,Pe);ve=Se.viewport,me===0&&(e.setRenderTargetTextures(p,Se.colorTexture,d.ignoreDepthValues?void 0:Se.depthStencilTexture),e.setRenderTarget(p))}let we=O[me];we===void 0&&(we=new Ct,we.layers.enable(me),we.viewport=new it,O[me]=we),we.matrix.fromArray(Pe.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Pe.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(ve.x,ve.y,ve.width,ve.height),me===0&&(v.matrix.copy(we.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),xe===!0&&v.cameras.push(we)}}for(let ee=0;ee<y.length;ee++){let xe=x[ee],me=y[ee];xe!==null&&me!==void 0&&me.update(xe,Z,c||a)}H&&H(V,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),_=null}let te=new Gc;te.setAnimationLoop(W),this.setAnimationLoop=function(V){H=V},this.dispose=function(){}}};function dm(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Vc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ft&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ft&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ft&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fm(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let S=x.program;n.uniformBlockBinding(y,S)}function c(y,x){let S=s[y.id];S===void 0&&(_(y),S=h(y),s[y.id]=S,y.addEventListener("dispose",m));let E=x.program;n.updateUBOMapping(y,E);let A=e.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){let x=u();y.__bindingPointIndex=x;let S=i.createBuffer(),E=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,S),S}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=s[y.id],S=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,I=S.length;A<I;A++){let O=S[A];if(f(O,A,E)===!0){let v=O.__offset,w=Array.isArray(O.value)?O.value:[O.value],F=0;for(let G=0;G<w.length;G++){let j=w[G],P=g(j);typeof j=="number"?(O.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,v+F,O.__data)):j.isMatrix3?(O.__data[0]=j.elements[0],O.__data[1]=j.elements[1],O.__data[2]=j.elements[2],O.__data[3]=j.elements[0],O.__data[4]=j.elements[3],O.__data[5]=j.elements[4],O.__data[6]=j.elements[5],O.__data[7]=j.elements[0],O.__data[8]=j.elements[6],O.__data[9]=j.elements[7],O.__data[10]=j.elements[8],O.__data[11]=j.elements[0]):(j.toArray(O.__data,F),F+=P.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,v,O.__data)}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,x,S){let E=y.value;if(S[x]===void 0){if(typeof E=="number")S[x]=E;else{let A=Array.isArray(E)?E:[E],I=[];for(let O=0;O<A.length;O++)I.push(A[O].clone());S[x]=I}return!0}else if(typeof E=="number"){if(S[x]!==E)return S[x]=E,!0}else{let A=Array.isArray(S[x])?S[x]:[S[x]],I=Array.isArray(E)?E:[E];for(let O=0;O<A.length;O++){let v=A[O];if(v.equals(I[O])===!1)return v.copy(I[O]),!0}}return!1}function _(y){let x=y.uniforms,S=0,E=16,A=0;for(let I=0,O=x.length;I<O;I++){let v=x[I],w={boundary:0,storage:0},F=Array.isArray(v.value)?v.value:[v.value];for(let G=0,j=F.length;G<j;G++){let P=F[G],k=g(P);w.boundary+=k.boundary,w.storage+=k.storage}if(v.__data=new Float32Array(w.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=S,I>0){A=S%E;let G=E-A;A!==0&&G-w.boundary<0&&(S+=E-A,v.__offset=S)}S+=w.storage}return A=S%E,A>0&&(S+=E-A),y.__size=S,y.__cache={},this}function g(y){let x={boundary:0,storage:0};return typeof y=="number"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let S=a.indexOf(x.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var zs=class{constructor(e={}){let{canvas:t=Su(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ot,this._useLegacyLights=!1,this.toneMapping=Yn,this.toneMappingExposure=1;let x=this,S=!1,E=0,A=0,I=null,O=-1,v=null,w=new it,F=new it,G=null,j=new Xe(0),P=0,k=t.width,R=t.height,D=1,z=null,N=null,H=new it(0,0,k,R),W=new it(0,0,k,R),te=!1,V=new Fs,Z=!1,ee=!1,xe=null,me=new pt,Pe=new se,ve=new C,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Se(){return I===null?D:1}let L=n;function re(b,B){for(let Y=0;Y<b.length;Y++){let J=b[Y],q=t.getContext(J,B);if(q!==null)return q}return null}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r159"),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",ye,!1),L===null){let B=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&B.shift(),L=re(B,b),L===null)throw re(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let $,ae,Q,Ee,ge,le,Te,Be,tt,T,M,X,oe,ie,ce,Ae,de,_e,De,je,ue,Qe,Oe,Ue;function Ce(){$=new Dp(L),ae=new Ap(L,$,e),$.init(ae),Qe=new hm(L,$,ae),Q=new lm(L,$,ae),Ee=new Op(L),ge=new $1,le=new cm(L,$,Q,ge,ae,Qe,Ee),Te=new Cp(x),Be=new Ip(x),tt=new Gu(L,ae),Oe=new wp(L,$,tt,ae),T=new Up(L,tt,Ee,Oe),M=new Hp(L,T,tt,Ee),De=new zp(L,ae,le),Ae=new Rp(ge),X=new J1(x,Te,Be,$,ae,Oe,Ae),oe=new dm(x,ge),ie=new j1,ce=new sm($,ae),_e=new Ep(x,Te,Be,Q,M,d,l),de=new am(x,M,ae),Ue=new fm(L,Ee,ae,Q),je=new Tp(L,$,Ee,ae),ue=new Np(L,$,Ee,ae),Ee.programs=X.programs,x.capabilities=ae,x.extensions=$,x.properties=ge,x.renderLists=ie,x.shadowMap=de,x.state=Q,x.info=Ee}Ce();let be=new Ha(x,L);this.xr=be,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let b=$.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=$.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(b){b!==void 0&&(D=b,this.setSize(k,R,!1))},this.getSize=function(b){return b.set(k,R)},this.setSize=function(b,B,Y=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,R=B,t.width=Math.floor(b*D),t.height=Math.floor(B*D),Y===!0&&(t.style.width=b+"px",t.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(k*D,R*D).floor()},this.setDrawingBufferSize=function(b,B,Y){k=b,R=B,D=Y,t.width=Math.floor(b*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(w)},this.getViewport=function(b){return b.copy(H)},this.setViewport=function(b,B,Y,J){b.isVector4?H.set(b.x,b.y,b.z,b.w):H.set(b,B,Y,J),Q.viewport(w.copy(H).multiplyScalar(D).floor())},this.getScissor=function(b){return b.copy(W)},this.setScissor=function(b,B,Y,J){b.isVector4?W.set(b.x,b.y,b.z,b.w):W.set(b,B,Y,J),Q.scissor(F.copy(W).multiplyScalar(D).floor())},this.getScissorTest=function(){return te},this.setScissorTest=function(b){Q.setScissorTest(te=b)},this.setOpaqueSort=function(b){z=b},this.setTransparentSort=function(b){N=b},this.getClearColor=function(b){return b.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor.apply(_e,arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha.apply(_e,arguments)},this.clear=function(b=!0,B=!0,Y=!0){let J=0;if(b){let q=!1;if(I!==null){let Me=I.texture.format;q=Me===Oc||Me===Nc||Me===Uc}if(q){let Me=I.texture.type,Re=Me===Zn||Me===Xn||Me===dl||Me===gi||Me===Ic||Me===Dc,Le=_e.getClearColor(),Ne=_e.getClearAlpha(),Ge=Le.r,Fe=Le.g,ze=Le.b;Re?(f[0]=Ge,f[1]=Fe,f[2]=ze,f[3]=Ne,L.clearBufferuiv(L.COLOR,0,f)):(_[0]=Ge,_[1]=Fe,_[2]=ze,_[3]=Ne,L.clearBufferiv(L.COLOR,0,_))}else J|=L.COLOR_BUFFER_BIT}B&&(J|=L.DEPTH_BUFFER_BIT),Y&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ie.dispose(),ce.dispose(),ge.dispose(),Te.dispose(),Be.dispose(),M.dispose(),Oe.dispose(),Ue.dispose(),X.dispose(),be.dispose(),be.removeEventListener("sessionstart",Ft),be.removeEventListener("sessionend",nt),xe&&(xe.dispose(),xe=null),Bt.stop()};function qe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let b=Ee.autoReset,B=de.enabled,Y=de.autoUpdate,J=de.needsUpdate,q=de.type;Ce(),Ee.autoReset=b,de.enabled=B,de.autoUpdate=Y,de.needsUpdate=J,de.type=q}function ye(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function he(b){let B=b.target;B.removeEventListener("dispose",he),K(B)}function K(b){fe(b),ge.remove(b)}function fe(b){let B=ge.get(b).programs;B!==void 0&&(B.forEach(function(Y){X.releaseProgram(Y)}),b.isShaderMaterial&&X.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,Y,J,q,Me){B===null&&(B=we);let Re=q.isMesh&&q.matrixWorld.determinant()<0,Le=Sh(b,B,Y,J,q);Q.setMaterial(J,Re);let Ne=Y.index,Ge=1;if(J.wireframe===!0){if(Ne=T.getWireframeAttribute(Y),Ne===void 0)return;Ge=2}let Fe=Y.drawRange,ze=Y.attributes.position,ht=Fe.start*Ge,Xt=(Fe.start+Fe.count)*Ge;Me!==null&&(ht=Math.max(ht,Me.start*Ge),Xt=Math.min(Xt,(Me.start+Me.count)*Ge)),Ne!==null?(ht=Math.max(ht,0),Xt=Math.min(Xt,Ne.count)):ze!=null&&(ht=Math.max(ht,0),Xt=Math.min(Xt,ze.count));let bt=Xt-ht;if(bt<0||bt===1/0)return;Oe.setup(q,J,Le,Y,Ne);let bn,at=je;if(Ne!==null&&(bn=tt.get(Ne),at=ue,at.setIndex(bn)),q.isMesh)J.wireframe===!0?(Q.setLineWidth(J.wireframeLinewidth*Se()),at.setMode(L.LINES)):at.setMode(L.TRIANGLES);else if(q.isLine){let We=J.linewidth;We===void 0&&(We=1),Q.setLineWidth(We*Se()),q.isLineSegments?at.setMode(L.LINES):q.isLineLoop?at.setMode(L.LINE_LOOP):at.setMode(L.LINE_STRIP)}else q.isPoints?at.setMode(L.POINTS):q.isSprite&&at.setMode(L.TRIANGLES);if(q.isBatchedMesh)at.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)at.renderInstances(ht,bt,q.count);else if(Y.isInstancedBufferGeometry){let We=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Uo=Math.min(Y.instanceCount,We);at.renderInstances(ht,bt,Uo)}else at.render(ht,bt)};function Ie(b,B,Y){b.transparent===!0&&b.side===Dt&&b.forceSinglePass===!1?(b.side=ft,b.needsUpdate=!0,ar(b,B,Y),b.side=$n,b.needsUpdate=!0,ar(b,B,Y),b.side=Dt):ar(b,B,Y)}this.compile=function(b,B,Y=null){Y===null&&(Y=b),m=ce.get(Y),m.init(),y.push(m),Y.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),b!==Y&&b.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(x._useLegacyLights);let J=new Set;return b.traverse(function(q){let Me=q.material;if(Me)if(Array.isArray(Me))for(let Re=0;Re<Me.length;Re++){let Le=Me[Re];Ie(Le,Y,q),J.add(Le)}else Ie(Me,Y,q),J.add(Me)}),y.pop(),m=null,J},this.compileAsync=function(b,B,Y=null){let J=this.compile(b,B,Y);return new Promise(q=>{function Me(){if(J.forEach(function(Re){ge.get(Re).currentProgram.isReady()&&J.delete(Re)}),J.size===0){q(b);return}setTimeout(Me,10)}$.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let $e=null;function St(b){$e&&$e(b)}function Ft(){Bt.stop()}function nt(){Bt.start()}let Bt=new Gc;Bt.setAnimationLoop(St),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(b){$e=b,be.setAnimationLoop(b),b===null?Bt.stop():Bt.start()},be.addEventListener("sessionstart",Ft),be.addEventListener("sessionend",nt),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(B),B=be.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,B,I),m=ce.get(b,y.length),m.init(),y.push(m),me.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),V.setFromProjectionMatrix(me),ee=this.localClippingEnabled,Z=Ae.init(this.clippingPlanes,ee),g=ie.get(b,p.length),g.init(),p.push(g),pn(b,B,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(z,N),this.info.render.frame++,Z===!0&&Ae.beginShadows();let Y=m.state.shadowsArray;if(de.render(Y,b,B),Z===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),_e.render(g,b),m.setupLights(x._useLegacyLights),B.isArrayCamera){let J=B.cameras;for(let q=0,Me=J.length;q<Me;q++){let Re=J[q];Xl(g,b,Re,Re.viewport)}}else Xl(g,b,B);I!==null&&(le.updateMultisampleRenderTarget(I),le.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(x,b,B),Oe.resetDefaultState(),O=-1,v=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function pn(b,B,Y,J){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||V.intersectsSprite(b)){J&&ve.setFromMatrixPosition(b.matrixWorld).applyMatrix4(me);let Re=M.update(b),Le=b.material;Le.visible&&g.push(b,Re,Le,Y,ve.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||V.intersectsObject(b))){let Re=M.update(b),Le=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ve.copy(b.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ve.copy(Re.boundingSphere.center)),ve.applyMatrix4(b.matrixWorld).applyMatrix4(me)),Array.isArray(Le)){let Ne=Re.groups;for(let Ge=0,Fe=Ne.length;Ge<Fe;Ge++){let ze=Ne[Ge],ht=Le[ze.materialIndex];ht&&ht.visible&&g.push(b,Re,ht,Y,ve.z,ze)}}else Le.visible&&g.push(b,Re,Le,Y,ve.z,null)}}let Me=b.children;for(let Re=0,Le=Me.length;Re<Le;Re++)pn(Me[Re],B,Y,J)}function Xl(b,B,Y,J){let q=b.opaque,Me=b.transmissive,Re=b.transparent;m.setupLightsView(Y),Z===!0&&Ae.setGlobalState(x.clippingPlanes,Y),Me.length>0&&Mh(q,Me,B,Y),J&&Q.viewport(w.copy(J)),q.length>0&&or(q,B,Y),Me.length>0&&or(Me,B,Y),Re.length>0&&or(Re,B,Y),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Mh(b,B,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;let Me=ae.isWebGL2;xe===null&&(xe=new Dn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")?Us:Zn,minFilter:Ds,samples:Me?4:0})),x.getDrawingBufferSize(Pe),Me?xe.setSize(Pe.x,Pe.y):xe.setSize(Aa(Pe.x),Aa(Pe.y));let Re=x.getRenderTarget();x.setRenderTarget(xe),x.getClearColor(j),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();let Le=x.toneMapping;x.toneMapping=Yn,or(b,Y,J),le.updateMultisampleRenderTarget(xe),le.updateRenderTargetMipmap(xe);let Ne=!1;for(let Ge=0,Fe=B.length;Ge<Fe;Ge++){let ze=B[Ge],ht=ze.object,Xt=ze.geometry,bt=ze.material,bn=ze.group;if(bt.side===Dt&&ht.layers.test(J.layers)){let at=bt.side;bt.side=ft,bt.needsUpdate=!0,ql(ht,Y,J,Xt,bt,bn),bt.side=at,bt.needsUpdate=!0,Ne=!0}}Ne===!0&&(le.updateMultisampleRenderTarget(xe),le.updateRenderTargetMipmap(xe)),x.setRenderTarget(Re),x.setClearColor(j,P),x.toneMapping=Le}function or(b,B,Y){let J=B.isScene===!0?B.overrideMaterial:null;for(let q=0,Me=b.length;q<Me;q++){let Re=b[q],Le=Re.object,Ne=Re.geometry,Ge=J===null?Re.material:J,Fe=Re.group;Le.layers.test(Y.layers)&&ql(Le,B,Y,Ne,Ge,Fe)}}function ql(b,B,Y,J,q,Me){b.onBeforeRender(x,B,Y,J,q,Me),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(x,B,Y,J,b,Me),q.transparent===!0&&q.side===Dt&&q.forceSinglePass===!1?(q.side=ft,q.needsUpdate=!0,x.renderBufferDirect(Y,B,J,q,b,Me),q.side=$n,q.needsUpdate=!0,x.renderBufferDirect(Y,B,J,q,b,Me),q.side=Dt):x.renderBufferDirect(Y,B,J,q,b,Me),b.onAfterRender(x,B,Y,J,q,Me)}function ar(b,B,Y){B.isScene!==!0&&(B=we);let J=ge.get(b),q=m.state.lights,Me=m.state.shadowsArray,Re=q.state.version,Le=X.getParameters(b,q.state,Me,B,Y),Ne=X.getProgramCacheKey(Le),Ge=J.programs;J.environment=b.isMeshStandardMaterial?B.environment:null,J.fog=B.fog,J.envMap=(b.isMeshStandardMaterial?Be:Te).get(b.envMap||J.environment),Ge===void 0&&(b.addEventListener("dispose",he),Ge=new Map,J.programs=Ge);let Fe=Ge.get(Ne);if(Fe!==void 0){if(J.currentProgram===Fe&&J.lightsStateVersion===Re)return Zl(b,Le),Fe}else Le.uniforms=X.getUniforms(b),b.onBuild(Y,Le,x),b.onBeforeCompile(Le,x),Fe=X.acquireProgram(Le,Ne),Ge.set(Ne,Fe),J.uniforms=Le.uniforms;let ze=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ze.clippingPlanes=Ae.uniform),Zl(b,Le),J.needsLights=Eh(b),J.lightsStateVersion=Re,J.needsLights&&(ze.ambientLightColor.value=q.state.ambient,ze.lightProbe.value=q.state.probe,ze.directionalLights.value=q.state.directional,ze.directionalLightShadows.value=q.state.directionalShadow,ze.spotLights.value=q.state.spot,ze.spotLightShadows.value=q.state.spotShadow,ze.rectAreaLights.value=q.state.rectArea,ze.ltc_1.value=q.state.rectAreaLTC1,ze.ltc_2.value=q.state.rectAreaLTC2,ze.pointLights.value=q.state.point,ze.pointLightShadows.value=q.state.pointShadow,ze.hemisphereLights.value=q.state.hemi,ze.directionalShadowMap.value=q.state.directionalShadowMap,ze.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ze.spotShadowMap.value=q.state.spotShadowMap,ze.spotLightMatrix.value=q.state.spotLightMatrix,ze.spotLightMap.value=q.state.spotLightMap,ze.pointShadowMap.value=q.state.pointShadowMap,ze.pointShadowMatrix.value=q.state.pointShadowMatrix),J.currentProgram=Fe,J.uniformsList=null,Fe}function Yl(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=ji.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Zl(b,B){let Y=ge.get(b);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Sh(b,B,Y,J,q){B.isScene!==!0&&(B=we),le.resetTextureUnits();let Me=B.fog,Re=J.isMeshStandardMaterial?B.environment:null,Le=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:In,Ne=(J.isMeshStandardMaterial?Be:Te).get(J.envMap||Re),Ge=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Fe=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ze=!!Y.morphAttributes.position,ht=!!Y.morphAttributes.normal,Xt=!!Y.morphAttributes.color,bt=Yn;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=x.toneMapping);let bn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,at=bn!==void 0?bn.length:0,We=ge.get(J),Uo=m.state.lights;if(Z===!0&&(ee===!0||b!==v)){let Jt=b===v&&J.id===O;Ae.setState(J,b,Jt)}let ct=!1;J.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Uo.state.version||We.outputColorSpace!==Le||q.isBatchedMesh&&We.batching===!1||!q.isBatchedMesh&&We.batching===!0||q.isInstancedMesh&&We.instancing===!1||!q.isInstancedMesh&&We.instancing===!0||q.isSkinnedMesh&&We.skinning===!1||!q.isSkinnedMesh&&We.skinning===!0||q.isInstancedMesh&&We.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&We.instancingColor===!1&&q.instanceColor!==null||We.envMap!==Ne||J.fog===!0&&We.fog!==Me||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Ae.numPlanes||We.numIntersection!==Ae.numIntersection)||We.vertexAlphas!==Ge||We.vertexTangents!==Fe||We.morphTargets!==ze||We.morphNormals!==ht||We.morphColors!==Xt||We.toneMapping!==bt||ae.isWebGL2===!0&&We.morphTargetsCount!==at)&&(ct=!0):(ct=!0,We.__version=J.version);let ai=We.currentProgram;ct===!0&&(ai=ar(J,B,q));let Jl=!1,Ms=!1,No=!1,Pt=ai.getUniforms(),li=We.uniforms;if(Q.useProgram(ai.program)&&(Jl=!0,Ms=!0,No=!0),J.id!==O&&(O=J.id,Ms=!0),Jl||v!==b){Pt.setValue(L,"projectionMatrix",b.projectionMatrix),Pt.setValue(L,"viewMatrix",b.matrixWorldInverse);let Jt=Pt.map.cameraPosition;Jt!==void 0&&Jt.setValue(L,ve.setFromMatrixPosition(b.matrixWorld)),ae.logarithmicDepthBuffer&&Pt.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Pt.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,Ms=!0,No=!0)}if(q.isSkinnedMesh){Pt.setOptional(L,q,"bindMatrix"),Pt.setOptional(L,q,"bindMatrixInverse");let Jt=q.skeleton;Jt&&(ae.floatVertexTextures?(Jt.boneTexture===null&&Jt.computeBoneTexture(),Pt.setValue(L,"boneTexture",Jt.boneTexture,le)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Pt.setOptional(L,q,"batchingTexture"),Pt.setValue(L,"batchingTexture",q._matricesTexture,le));let Oo=Y.morphAttributes;if((Oo.position!==void 0||Oo.normal!==void 0||Oo.color!==void 0&&ae.isWebGL2===!0)&&De.update(q,Y,ai),(Ms||We.receiveShadow!==q.receiveShadow)&&(We.receiveShadow=q.receiveShadow,Pt.setValue(L,"receiveShadow",q.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(li.envMap.value=Ne,li.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),Ms&&(Pt.setValue(L,"toneMappingExposure",x.toneMappingExposure),We.needsLights&&bh(li,No),Me&&J.fog===!0&&oe.refreshFogUniforms(li,Me),oe.refreshMaterialUniforms(li,J,D,R,xe),ji.upload(L,Yl(We),li,le)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ji.upload(L,Yl(We),li,le),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Pt.setValue(L,"center",q.center),Pt.setValue(L,"modelViewMatrix",q.modelViewMatrix),Pt.setValue(L,"normalMatrix",q.normalMatrix),Pt.setValue(L,"modelMatrix",q.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Jt=J.uniformsGroups;for(let Fo=0,wh=Jt.length;Fo<wh;Fo++)if(ae.isWebGL2){let $l=Jt[Fo];Ue.update($l,ai),Ue.bind($l,ai)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ai}function bh(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function Eh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,B,Y){ge.get(b.texture).__webglTexture=B,ge.get(b.depthTexture).__webglTexture=Y;let J=ge.get(b);J.__hasExternalTextures=!0,J.__hasExternalTextures&&(J.__autoAllocateDepthBuffer=Y===void 0,J.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,B){let Y=ge.get(b);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,Y=0){I=b,E=B,A=Y;let J=!0,q=null,Me=!1,Re=!1;if(b){let Ne=ge.get(b);Ne.__useDefaultFramebuffer!==void 0?(Q.bindFramebuffer(L.FRAMEBUFFER,null),J=!1):Ne.__webglFramebuffer===void 0?le.setupRenderTarget(b):Ne.__hasExternalTextures&&le.rebindTextures(b,ge.get(b.texture).__webglTexture,ge.get(b.depthTexture).__webglTexture);let Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Re=!0);let Fe=ge.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[B])?q=Fe[B][Y]:q=Fe[B],Me=!0):ae.isWebGL2&&b.samples>0&&le.useMultisampledRTT(b)===!1?q=ge.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?q=Fe[Y]:q=Fe,w.copy(b.viewport),F.copy(b.scissor),G=b.scissorTest}else w.copy(H).multiplyScalar(D).floor(),F.copy(W).multiplyScalar(D).floor(),G=te;if(Q.bindFramebuffer(L.FRAMEBUFFER,q)&&ae.drawBuffers&&J&&Q.drawBuffers(b,q),Q.viewport(w),Q.scissor(F),Q.setScissorTest(G),Me){let Ne=ge.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ne.__webglTexture,Y)}else if(Re){let Ne=ge.get(b.texture),Ge=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ne.__webglTexture,Y||0,Ge)}O=-1},this.readRenderTargetPixels=function(b,B,Y,J,q,Me,Re){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Re!==void 0&&(Le=Le[Re]),Le){Q.bindFramebuffer(L.FRAMEBUFFER,Le);try{let Ne=b.texture,Ge=Ne.format,Fe=Ne.type;if(Ge!==an&&Qe.convert(Ge)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ze=Fe===Us&&($.has("EXT_color_buffer_half_float")||ae.isWebGL2&&$.has("EXT_color_buffer_float"));if(Fe!==Zn&&Qe.convert(Fe)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Fe===gn&&(ae.isWebGL2||$.has("OES_texture_float")||$.has("WEBGL_color_buffer_float")))&&!ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-J&&Y>=0&&Y<=b.height-q&&L.readPixels(B,Y,J,q,Qe.convert(Ge),Qe.convert(Fe),Me)}finally{let Ne=I!==null?ge.get(I).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,Ne)}}},this.copyFramebufferToTexture=function(b,B,Y=0){let J=Math.pow(2,-Y),q=Math.floor(B.image.width*J),Me=Math.floor(B.image.height*J);le.setTexture2D(B,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,b.x,b.y,q,Me),Q.unbindTexture()},this.copyTextureToTexture=function(b,B,Y,J=0){let q=B.image.width,Me=B.image.height,Re=Qe.convert(Y.format),Le=Qe.convert(Y.type);le.setTexture2D(Y,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Y.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Y.unpackAlignment),B.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,J,b.x,b.y,q,Me,Re,Le,B.image.data):B.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,J,b.x,b.y,B.mipmaps[0].width,B.mipmaps[0].height,Re,B.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,J,b.x,b.y,Re,Le,B.image),J===0&&Y.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Q.unbindTexture()},this.copyTextureToTexture3D=function(b,B,Y,J,q=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Me=b.max.x-b.min.x+1,Re=b.max.y-b.min.y+1,Le=b.max.z-b.min.z+1,Ne=Qe.convert(J.format),Ge=Qe.convert(J.type),Fe;if(J.isData3DTexture)le.setTexture3D(J,0),Fe=L.TEXTURE_3D;else if(J.isDataArrayTexture)le.setTexture2DArray(J,0),Fe=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,J.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,J.unpackAlignment);let ze=L.getParameter(L.UNPACK_ROW_LENGTH),ht=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Xt=L.getParameter(L.UNPACK_SKIP_PIXELS),bt=L.getParameter(L.UNPACK_SKIP_ROWS),bn=L.getParameter(L.UNPACK_SKIP_IMAGES),at=Y.isCompressedTexture?Y.mipmaps[0]:Y.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,at.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,at.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,b.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,b.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,b.min.z),Y.isDataTexture||Y.isData3DTexture?L.texSubImage3D(Fe,q,B.x,B.y,B.z,Me,Re,Le,Ne,Ge,at.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(Fe,q,B.x,B.y,B.z,Me,Re,Le,Ne,at.data)):L.texSubImage3D(Fe,q,B.x,B.y,B.z,Me,Re,Le,Ne,Ge,at),L.pixelStorei(L.UNPACK_ROW_LENGTH,ze),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ht),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xt),L.pixelStorei(L.UNPACK_SKIP_ROWS,bt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,bn),q===0&&J.generateMipmaps&&L.generateMipmap(Fe),Q.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?le.setTextureCube(b,0):b.isData3DTexture?le.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?le.setTexture2DArray(b,0):le.setTexture2D(b,0),Q.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,Q.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===gl?"display-p3":"srgb",t.unpackColorSpace=et.workingColorSpace===go?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ot?xi:Bc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===xi?ot:In}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ka=class extends zs{};ka.prototype.isWebGL1Renderer=!0;var Qr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hs=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var rs=class extends Wt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=At,h=At,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var eo=class extends Wt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:_t,this.magFilter=r!==void 0?r:_t,this.generateMipmaps=!1;let h=this;function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var ei=class extends Wt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},jt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new se:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,s=[],r=[],a=[],o=new C,l=new pt;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ks=class extends jt{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new se,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Va=class extends ks{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Pr=new C,ma=new xl,ga=new xl,_a=new xl,Ga=class extends jt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Pr.subVectors(s[0],s[1]).add(s[0]),c=Pr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Pr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),ma.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,g,m),ga.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,g,m),_a.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,g,m)}else this.curveType==="catmullrom"&&(ma.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ga.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),_a.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ma.calc(l),ga.calc(l),_a.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function pm(i,e){let t=1-i;return t*t*e}function mm(i,e){return 2*(1-i)*i*e}function gm(i,e){return i*i*e}function Ls(i,e,t,n){return pm(i,e)+mm(i,t)+gm(i,n)}function _m(i,e){let t=1-i;return t*t*t*e}function xm(i,e){let t=1-i;return 3*t*t*i*e}function vm(i,e){return 3*(1-i)*i*i*e}function ym(i,e){return i*i*i*e}function Is(i,e,t,n,s){return _m(i,e)+xm(i,t)+vm(i,n)+ym(i,s)}var to=class extends jt{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Is(e,s.x,r.x,a.x,o.x),Is(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends jt{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Is(e,s.x,r.x,a.x,o.x),Is(e,s.y,r.y,a.y,o.y),Is(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},no=class extends jt{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends jt{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends jt{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ls(e,s.x,r.x,a.x),Ls(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends jt{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ls(e,s.x,r.x,a.x),Ls(e,s.y,r.y,a.y),Ls(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(vc(o,l.x,c.x,h.x,u.x),vc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Ya=Object.freeze({__proto__:null,ArcCurve:Va,CatmullRomCurve3:Ga,CubicBezierCurve:to,CubicBezierCurve3:Wa,EllipseCurve:ks,LineCurve:no,LineCurve3:Xa,QuadraticBezierCurve:io,QuadraticBezierCurve3:qa,SplineCurve:so}),Za=class extends jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ya[s.type]().fromJSON(s))}return this}},Vs=class extends Za{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new no(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new io(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new to(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new so(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ks(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gs=class i extends xt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Rt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new C,d=new se,f=new C,_=new C,g=new C,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(_)}for(let y=0;y<=t;y++){let x=n+y*h*s,S=Math.sin(x),E=Math.cos(x);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*S,u.y=e[A].y,u.z=e[A].x*E,a.push(u.x,u.y,u.z),d.x=y/t,d.y=A/(e.length-1),o.push(d.x,d.y);let I=l[3*A+0]*S,O=l[3*A+1],v=l[3*A+0]*E;c.push(I,O,v)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let S=x+y*e.length,E=S,A=S+e.length,I=S+e.length+1,O=S+1;r.push(E,A,O),r.push(I,O,A)}this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("uv",new Ye(o,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},os=class i extends Gs{constructor(e=1,t=1,n=4,s=8){let r=new Vs;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Ws=class i extends xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(o,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class i extends xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,g=[],m=n/2,p=0;y(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function y(){let S=new C,E=new C,A=0,I=(t-e)/n;for(let O=0;O<=r;O++){let v=[],w=O/r,F=w*(t-e)+e;for(let G=0;G<=s;G++){let j=G/s,P=j*l+o,k=Math.sin(P),R=Math.cos(P);E.x=F*k,E.y=-w*n+m,E.z=F*R,u.push(E.x,E.y,E.z),S.set(k,I,R).normalize(),d.push(S.x,S.y,S.z),f.push(j,1-w),v.push(_++)}g.push(v)}for(let O=0;O<s;O++)for(let v=0;v<r;v++){let w=g[v][O],F=g[v+1][O],G=g[v+1][O+1],j=g[v][O+1];h.push(w,F,j),h.push(F,G,j),A+=6}c.addGroup(p,A,0),p+=A}function x(S){let E=_,A=new se,I=new C,O=0,v=S===!0?e:t,w=S===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),_++;let F=_;for(let G=0;G<=s;G++){let P=G/s*l+o,k=Math.cos(P),R=Math.sin(P);I.x=v*R,I.y=m*w,I.z=v*k,u.push(I.x,I.y,I.z),d.push(0,w,0),A.x=k*.5+.5,A.y=R*.5*w+.5,f.push(A.x,A.y),_++}for(let G=0;G<s;G++){let j=E+G,P=F+G;S===!0?h.push(P,P+1,j):h.push(P+1,P,j),O+=3}c.addGroup(p,O,S===!0?1:2),p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ro=class i extends cn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ja=class i extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new C,S=new C,E=new C;for(let A=0;A<t.length;A+=3)f(t[A+0],x),f(t[A+1],S),f(t[A+2],E),l(x,S,E,y)}function l(y,x,S,E){let A=E+1,I=[];for(let O=0;O<=A;O++){I[O]=[];let v=y.clone().lerp(S,O/A),w=x.clone().lerp(S,O/A),F=A-O;for(let G=0;G<=F;G++)G===0&&O===A?I[O][G]=v:I[O][G]=v.clone().lerp(w,G/F)}for(let O=0;O<A;O++)for(let v=0;v<2*(A-O)-1;v++){let w=Math.floor(v/2);v%2===0?(d(I[O][w+1]),d(I[O+1][w]),d(I[O][w])):(d(I[O][w+1]),d(I[O+1][w+1]),d(I[O+1][w]))}}function c(y){let x=new C;for(let S=0;S<r.length;S+=3)x.x=r[S+0],x.y=r[S+1],x.z=r[S+2],x.normalize().multiplyScalar(y),r[S+0]=x.x,r[S+1]=x.y,r[S+2]=x.z}function h(){let y=new C;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let S=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;a.push(S,1-E)}_(),u()}function u(){for(let y=0;y<a.length;y+=6){let x=a[y+0],S=a[y+2],E=a[y+4],A=Math.max(x,S,E),I=Math.min(x,S,E);A>.9&&I<.1&&(x<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){let S=y*3;x.x=e[S+0],x.y=e[S+1],x.z=e[S+2]}function _(){let y=new C,x=new C,S=new C,E=new C,A=new se,I=new se,O=new se;for(let v=0,w=0;v<r.length;v+=9,w+=6){y.set(r[v+0],r[v+1],r[v+2]),x.set(r[v+3],r[v+4],r[v+5]),S.set(r[v+6],r[v+7],r[v+8]),A.set(a[w+0],a[w+1]),I.set(a[w+2],a[w+3]),O.set(a[w+4],a[w+5]),E.copy(y).add(x).add(S).divideScalar(3);let F=m(E);g(A,w+0,y,F),g(I,w+2,x,F),g(O,w+4,S,F)}}function g(y,x,S,E){E<0&&y.x===1&&(a[x]=y.x-1),S.x===0&&S.z===0&&(a[x]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var On=class extends Vs{constructor(e){super(e),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Vs().fromJSON(s))}return this}},Mm={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Jc(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=Tm(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let _=t;_<s;_+=t)u=i[_],d=i[_+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Xs(r,a,t,o,l,f,0),a}};function Jc(i,e,t,n,s){let r,a;if(s===Fm(i,e,t,n)>0)for(r=e;r<t;r+=n)a=yc(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=yc(r,i[r],i[r+1],a);return a&&xo(a,a.next)&&(Ys(a),a=a.next),a}function vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xo(t,t.next)||lt(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Lm(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?bm(i,n,s,r):Sm(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ys(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Em(vi(i),e,t),Xs(i,e,t,n,s,r,2)):a===2&&wm(i,e,t,n,s,r):Xs(vi(i),e,t,n,s,r,1);break}}}function Sm(i){let e=i.prev,t=i,n=i.next;if(lt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&Ji(s,o,r,l,a,c,_.x,_.y)&&lt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function bm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(lt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,_=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=$a(f,_,e,t,n),y=$a(g,m,e,t,n),x=i.prevZ,S=i.nextZ;for(;x&&x.z>=p&&S&&S.z<=y;){if(x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&Ji(o,h,l,u,c,d,x.x,x.y)&&lt(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=f&&S.x<=g&&S.y>=_&&S.y<=m&&S!==s&&S!==a&&Ji(o,h,l,u,c,d,S.x,S.y)&&lt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&Ji(o,h,l,u,c,d,x.x,x.y)&&lt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=g&&S.y>=_&&S.y<=m&&S!==s&&S!==a&&Ji(o,h,l,u,c,d,S.x,S.y)&&lt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Em(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!xo(s,r)&&$c(s,n,n.next,r)&&qs(s,r)&&qs(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ys(n),Ys(n.next),n=i=r),n=n.next}while(n!==i);return vi(n)}function wm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Um(a,o)){let l=Kc(a,o);a=vi(a,a.next),l=vi(l,l.next),Xs(a,e,t,n,s,r,0),Xs(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Tm(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Jc(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Dm(c));for(s.sort(Am),r=0;r<s.length;r++)t=Rm(s[r],t);return t}function Am(i,e){return i.x-e.x}function Rm(i,e){let t=Cm(i,e);if(!t)return e;let n=Kc(t,i);return vi(n,n.next),vi(t,t.next)}function Cm(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ji(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),qs(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Pm(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function Pm(i,e){return lt(i.prev,i,e.prev)<0&&lt(e.next,i,i.next)<0}function Lm(i,e,t,n){let s=i;do s.z===0&&(s.z=$a(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Im(s)}function Im(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function $a(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Dm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ji(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Um(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Nm(i,e)&&(qs(i,e)&&qs(e,i)&&Om(i,e)&&(lt(i.prev,i,e.prev)||lt(i,e.prev,e))||xo(i,e)&&lt(i.prev,i,i.next)>0&&lt(e.prev,e,e.next)>0)}function lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xo(i,e){return i.x===e.x&&i.y===e.y}function $c(i,e,t,n){let s=Ir(lt(i,e,t)),r=Ir(lt(i,e,n)),a=Ir(lt(t,n,i)),o=Ir(lt(t,n,e));return!!(s!==r&&a!==o||s===0&&Lr(i,t,e)||r===0&&Lr(i,n,e)||a===0&&Lr(t,i,n)||o===0&&Lr(t,e,n))}function Lr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ir(i){return i>0?1:i<0?-1:0}function Nm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$c(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qs(i,e){return lt(i.prev,i,i.next)<0?lt(i,e,i.next)>=0&&lt(i,i.prev,e)>=0:lt(i,e,i.prev)<0||lt(i,i.next,e)<0}function Om(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Kc(i,e){let t=new Ka(i.i,i.x,i.y),n=new Ka(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function yc(i,e,t,n){let s=new Ka(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ka(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Fm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Jn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Mc(e),Sc(n,e);let a=e.length;t.forEach(Mc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Sc(n,t[l]);let o=Mm.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Mc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var as=class i extends xt{constructor(e=new On([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Bm,x,S=!1,E,A,I,O;p&&(x=p.getSpacedPoints(h),S=!0,d=!1,E=p.computeFrenetFrames(h,!1),A=new C,I=new C,O=new C),d||(m=0,f=0,_=0,g=0);let v=o.extractPoints(c),w=v.shape,F=v.holes;if(!Jn.isClockWise(w)){w=w.reverse();for(let L=0,re=F.length;L<re;L++){let $=F[L];Jn.isClockWise($)&&(F[L]=$.reverse())}}let j=Jn.triangulateShape(w,F),P=w;for(let L=0,re=F.length;L<re;L++){let $=F[L];w=w.concat($)}function k(L,re,$){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(re,$)}let R=w.length,D=j.length;function z(L,re,$){let ae,Q,Ee,ge=L.x-re.x,le=L.y-re.y,Te=$.x-L.x,Be=$.y-L.y,tt=ge*ge+le*le,T=ge*Be-le*Te;if(Math.abs(T)>Number.EPSILON){let M=Math.sqrt(tt),X=Math.sqrt(Te*Te+Be*Be),oe=re.x-le/M,ie=re.y+ge/M,ce=$.x-Be/X,Ae=$.y+Te/X,de=((ce-oe)*Be-(Ae-ie)*Te)/(ge*Be-le*Te);ae=oe+ge*de-L.x,Q=ie+le*de-L.y;let _e=ae*ae+Q*Q;if(_e<=2)return new se(ae,Q);Ee=Math.sqrt(_e/2)}else{let M=!1;ge>Number.EPSILON?Te>Number.EPSILON&&(M=!0):ge<-Number.EPSILON?Te<-Number.EPSILON&&(M=!0):Math.sign(le)===Math.sign(Be)&&(M=!0),M?(ae=-le,Q=ge,Ee=Math.sqrt(tt)):(ae=ge,Q=le,Ee=Math.sqrt(tt/2))}return new se(ae/Ee,Q/Ee)}let N=[];for(let L=0,re=P.length,$=re-1,ae=L+1;L<re;L++,$++,ae++)$===re&&($=0),ae===re&&(ae=0),N[L]=z(P[L],P[$],P[ae]);let H=[],W,te=N.concat();for(let L=0,re=F.length;L<re;L++){let $=F[L];W=[];for(let ae=0,Q=$.length,Ee=Q-1,ge=ae+1;ae<Q;ae++,Ee++,ge++)Ee===Q&&(Ee=0),ge===Q&&(ge=0),W[ae]=z($[ae],$[Ee],$[ge]);H.push(W),te=te.concat(W)}for(let L=0;L<m;L++){let re=L/m,$=f*Math.cos(re*Math.PI/2),ae=_*Math.sin(re*Math.PI/2)+g;for(let Q=0,Ee=P.length;Q<Ee;Q++){let ge=k(P[Q],N[Q],ae);me(ge.x,ge.y,-$)}for(let Q=0,Ee=F.length;Q<Ee;Q++){let ge=F[Q];W=H[Q];for(let le=0,Te=ge.length;le<Te;le++){let Be=k(ge[le],W[le],ae);me(Be.x,Be.y,-$)}}}let V=_+g;for(let L=0;L<R;L++){let re=d?k(w[L],te[L],V):w[L];S?(I.copy(E.normals[0]).multiplyScalar(re.x),A.copy(E.binormals[0]).multiplyScalar(re.y),O.copy(x[0]).add(I).add(A),me(O.x,O.y,O.z)):me(re.x,re.y,0)}for(let L=1;L<=h;L++)for(let re=0;re<R;re++){let $=d?k(w[re],te[re],V):w[re];S?(I.copy(E.normals[L]).multiplyScalar($.x),A.copy(E.binormals[L]).multiplyScalar($.y),O.copy(x[L]).add(I).add(A),me(O.x,O.y,O.z)):me($.x,$.y,u/h*L)}for(let L=m-1;L>=0;L--){let re=L/m,$=f*Math.cos(re*Math.PI/2),ae=_*Math.sin(re*Math.PI/2)+g;for(let Q=0,Ee=P.length;Q<Ee;Q++){let ge=k(P[Q],N[Q],ae);me(ge.x,ge.y,u+$)}for(let Q=0,Ee=F.length;Q<Ee;Q++){let ge=F[Q];W=H[Q];for(let le=0,Te=ge.length;le<Te;le++){let Be=k(ge[le],W[le],ae);S?me(Be.x,Be.y+x[h-1].y,x[h-1].x+$):me(Be.x,Be.y,u+$)}}}Z(),ee();function Z(){let L=s.length/3;if(d){let re=0,$=R*re;for(let ae=0;ae<D;ae++){let Q=j[ae];Pe(Q[2]+$,Q[1]+$,Q[0]+$)}re=h+m*2,$=R*re;for(let ae=0;ae<D;ae++){let Q=j[ae];Pe(Q[0]+$,Q[1]+$,Q[2]+$)}}else{for(let re=0;re<D;re++){let $=j[re];Pe($[2],$[1],$[0])}for(let re=0;re<D;re++){let $=j[re];Pe($[0]+R*h,$[1]+R*h,$[2]+R*h)}}n.addGroup(L,s.length/3-L,0)}function ee(){let L=s.length/3,re=0;xe(P,re),re+=P.length;for(let $=0,ae=F.length;$<ae;$++){let Q=F[$];xe(Q,re),re+=Q.length}n.addGroup(L,s.length/3-L,1)}function xe(L,re){let $=L.length;for(;--$>=0;){let ae=$,Q=$-1;Q<0&&(Q=L.length-1);for(let Ee=0,ge=h+m*2;Ee<ge;Ee++){let le=R*Ee,Te=R*(Ee+1),Be=re+ae+le,tt=re+Q+le,T=re+Q+Te,M=re+ae+Te;ve(Be,tt,T,M)}}}function me(L,re,$){l.push(L),l.push(re),l.push($)}function Pe(L,re,$){we(L),we(re),we($);let ae=s.length/3,Q=y.generateTopUV(n,s,ae-3,ae-2,ae-1);Se(Q[0]),Se(Q[1]),Se(Q[2])}function ve(L,re,$,ae){we(L),we(re),we(ae),we(re),we($),we(ae);let Q=s.length/3,Ee=y.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Se(Ee[0]),Se(Ee[1]),Se(Ee[3]),Se(Ee[1]),Se(Ee[2]),Se(Ee[3])}function we(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function Se(L){r.push(L.x),r.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ya[s.type]().fromJSON(s)),new i(n,e.options)}},Bm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new se(r,a),new se(o,l),new se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],_=e[s*3+2],g=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new se(a,1-l),new se(c,1-u),new se(d,1-_),new se(g,1-p)]:[new se(o,1-l),new se(h,1-u),new se(f,1-_),new se(m,1-p)]}};function zm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var oo=class i extends xt{constructor(e=new On([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ye(s,3)),this.setAttribute("normal",new Ye(r,3)),this.setAttribute("uv",new Ye(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,_=d.holes;Jn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=_.length;m<p;m++){let y=_[m];Jn.isClockWise(y)===!0&&(_[m]=y.reverse())}let g=Jn.triangulateShape(f,_);for(let m=0,p=_.length;m<p;m++){let y=_[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=g.length;m<p;m++){let y=g[m],x=y[0]+u,S=y[1]+u,E=y[2]+u;n.push(x,S,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Hm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Hm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Fn=class i extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,f=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){let y=[],x=p/n,S=0;p===0&&a===0?S=.5/t:p===n&&l===Math.PI&&(S=-.5/t);for(let E=0;E<=t;E++){let A=E/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+x*o),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(A+S,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let x=h[p][y+1],S=h[p][y],E=h[p+1][y],A=h[p+1][y+1];(p!==0||a>0)&&f.push(x,S,A),(p!==n-1||l<Math.PI)&&f.push(S,E,A)}this.setIndex(f),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(g,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ao=class i extends Ja{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yi=class i extends xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let _=0;_<=s;_++){let g=_/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=s;_++){let g=(s+1)*f+_-1,m=(s+1)*(f-1)+_-1,p=(s+1)*(f-1)+_,y=(s+1)*f+_;a.push(g,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var lo=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var co=class extends Qn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Xe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Dr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ls=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ja=class extends ls{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:C0,endingEnd:C0}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case P0:r=e,o=2*t-n;break;case L0:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case P0:a=e,l=2*n-t;break;case L0:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),g=_*_,m=g*_,p=-d*m+2*d*g-d*_,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,x=(-1-f)*m+(1.5+f)*g+.5*_,S=f*m-f*g;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+y*a[c+E]+x*a[l+E]+S*a[u+E];return r}},Qa=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},el=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ja(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Nr:t=this.InterpolantFactoryMethodDiscrete;break;case Or:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Wo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&km(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let _=0;_!==n;++_){let g=t[u+_];if(g!==t[d+_]||g!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Or;var Mi=class extends hn{};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Nr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends hn{};tl.prototype.ValueTypeName="color";var nl=class extends hn{};nl.prototype.ValueTypeName="number";var il=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zs=class extends hn{InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.DefaultInterpolation=Or;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends hn{};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Nr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends hn{};sl.prototype.ValueTypeName="vector";var rl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null}}},Vm=new rl,ol=class{constructor(e){this.manager=e!==void 0?e:Vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},bi=class extends Js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xa=new pt,bc=new C,Ec=new C,ho=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(bc),Ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ec),t.updateMatrixWorld(),xa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var wc=new pt,As=new C,va=new C,al=class extends ho{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),As.setFromMatrixPosition(e.matrixWorld),n.position.copy(As),va.copy(n.position),va.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(va),n.updateMatrixWorld(),s.makeTranslation(-As.x,-As.y,-As.z),wc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc)}},uo=class extends Js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new al}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ll=class extends ho{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ei=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new ll}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Tc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Tc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Tc(){return(typeof performance>"u"?Date:performance).now()}var vl="\\[\\]\\.:\\/",Gm=new RegExp("["+vl+"]","g"),yl="[^"+vl+"]",Wm="[^"+vl.replace("\\.","")+"]",Xm=/((?:WC+[\/:])*)/.source.replace("WC",yl),qm=/(WCOD+)?/.source.replace("WCOD",Wm),Ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),Zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),Jm=new RegExp("^"+Xm+qm+Ym+Zm+"$"),$m=["material","materials","bones","map"],cl=class{constructor(e,t,n){let s=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gm,"")}static parseTrackName(e){let t=Jm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=cl;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b2=new Float32Array(1);var po=class{constructor(e,t,n=0,s=1/0){this.ray=new is(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return hl(e,this,n,t),n.sort(Ac),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)hl(e[s],this,n,t);return n.sort(Ac),n}};function Ac(i,e){return i.distance-e.distance}function hl(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)hl(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"159"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="159");var ds=class i{static createButton(e){let t=document.createElement("button");function n(){let l=null;async function c(u){u.addEventListener("end",h),await e.xr.setSession(u),t.textContent="EXIT VR",l=u}function h(){l.removeEventListener("end",h),t.textContent="ENTER VR",l=null}t.style.display="",t.style.cursor="pointer",t.style.left="calc(50% - 50px)",t.style.width="100px",t.textContent="ENTER VR",t.onmouseenter=function(){t.style.opacity="1.0"},t.onmouseleave=function(){t.style.opacity="0.5"},t.onclick=function(){if(l===null){let u={optionalFeatures:["local-floor","bounded-floor","hand-tracking","layers"]};navigator.xr.requestSession("immersive-vr",u).then(c)}else l.end()}}function s(){t.style.display="",t.style.cursor="auto",t.style.left="calc(50% - 75px)",t.style.width="150px",t.onmouseenter=null,t.onmouseleave=null,t.onclick=null}function r(){s(),t.textContent="VR NOT SUPPORTED"}function a(l){s(),console.warn("Exception when trying to call xr.isSessionSupported",l),t.textContent="VR NOT ALLOWED"}function o(l){l.style.position="absolute",l.style.bottom="20px",l.style.padding="12px 6px",l.style.border="1px solid #fff",l.style.borderRadius="4px",l.style.background="rgba(0,0,0,0.1)",l.style.color="#fff",l.style.font="normal 13px sans-serif",l.style.textAlign="center",l.style.opacity="0.5",l.style.outline="none",l.style.zIndex="999"}if("xr"in navigator)return t.id="VRButton",t.style.display="none",o(t),navigator.xr.isSessionSupported("immersive-vr").then(function(l){l?n():r(),l&&i.xrSessionIsGranted&&t.click()}).catch(a),t;{let l=document.createElement("a");return window.isSecureContext===!1?(l.href=document.location.href.replace(/^http:/,"https:"),l.innerHTML="WEBXR NEEDS HTTPS"):(l.href="https://immersiveweb.dev/",l.innerHTML="WEBXR NOT AVAILABLE"),l.style.left="calc(50% - 90px)",l.style.width="180px",l.style.textDecoration="none",o(l),l}}static registerSessionGrantedListener(){if(typeof navigator<"u"&&"xr"in navigator){if(/WebXRViewer\//i.test(navigator.userAgent))return;navigator.xr.addEventListener("sessiongranted",()=>{i.xrSessionIsGranted=!0})}}};ds.xrSessionIsGranted=!1;ds.registerSessionGrantedListener();var vo=class extends Je{constructor(e,t){super(),this.m=e,this.visible=!1,this.frame=-1;let[n,s]=e.grid,[r,a,o]=e.win,[l,c]=e.src,[h,u]=e.vid;this.video=Object.assign(t||document.createElement("video"),{src:e.video,muted:e.muted!==!1,loop:!!e.loop,playsInline:!0,preload:"auto"});let d=this.tex=new eo(this.video);d.colorSpace=ot,d.minFilter=d.magFilter=_t,d.generateMipmaps=!1,this.uVid={value:d};let f=this.uVid,_=this.depth=new rs(new Float32Array(n*s).fill(2.4),n,s,fl,gn);_.needsUpdate=!0;let g=new Ve().set(...e.cam.flatMap(F=>F.slice(0,3))).invert(),m=new C(...e.cam.map(F=>-F[3])).applyMatrix3(g),p=[],y=[],x=[],S=Math.min(s-1,Math.floor(u/o)-1);for(let F=0;F<s;F++)for(let G=0;G<n;G++){let j=new C((r+G*o)/l,1-(a+F*o)/c,1).applyMatrix3(g);if(p.push(j.x,j.y,j.z),y.push(G*o/(2*h),1-F*o/u),G<n-1&&F<S){let P=F*n+G;x.push(P,P+n,P+1,P+1,P+n,P+n+1)}}let E=new xt;E.setAttribute("position",new Ye(p,3)),E.setAttribute("uv",new Ye(y,2)),E.setIndex(x);let A=new C(...e.floor).normalize(),I=new it(A.x,A.y,A.z,A.dot(m.clone().add(new C(...e.shift)))),O=F=>(F.onBeforeCompile=G=>{Object.assign(G.uniforms,{uDepth:{value:_},uOff:{value:m},uVid:f,uFloor:{value:I}}),G.vertexShader=`uniform sampler2D uDepth; uniform vec3 uOff; uniform vec4 uFloor; varying vec2 vVid; varying float vCut;
`+G.vertexShader.replace("#include <begin_vertex>",`
        ivec2 g = ivec2(gl_VertexID % ${n}, gl_VertexID / ${n}); float w = texelFetch(uDepth, g, 0).r, lo = w, hi = w;
        for (int k = 0; k < 4; k++) { ivec2 q = clamp(g + ivec2(k == 0 ? 1 : k == 1 ? -1 : 0, k == 2 ? 1 : k == 3 ? -1 : 0), ivec2(0), ivec2(${n-1}, ${s-1})); float d = texelFetch(uDepth, q, 0).r; lo = min(lo, d); hi = max(hi, d); }
        float down = dot(uFloor.xyz, position); if (down < -.001) w = min(w, (.012 - uFloor.w) / down); // nothing sinks below the ground
        vCut = hi - lo > ${(e.cut||.16).toFixed(2)} ? 1. : 0.; vVid = uv; vec3 transformed = position * w + uOff;`),G.fragmentShader=`uniform sampler2D uVid; varying vec2 vVid; varying float vCut;
`+G.fragmentShader.replace("void main() {",`void main() {
 if (vCut > .9 || texture2D(uVid, vVid + vec2(.5, 0.)).g < .4) discard;`),F.isMeshBasicMaterial&&(G.fragmentShader=G.fragmentShader.replace("#include <map_fragment>","vec3 c = texture2D(uVid, vVid).rgb; diffuseColor.rgb = mix(pow(c * .9478672986 + .0521327014, vec3(2.4)), c * .0773993808, vec3(lessThanEqual(c, vec3(.04045))));"))},F.customProgramCacheKey=()=>`vol${n}x${s}x${e.cut}`,F),v=new He(E,O(new wt({side:Dt,toneMapped:!1})));v.customDepthMaterial=O(new Bs({depthPacking:pl,side:Dt})),v.castShadow=!0,v.frustumCulled=!1,v.position.set(...e.shift);let w=new Je;w.add(v),w.quaternion.setFromUnitVectors(new C(...e.floor).normalize(),new C(0,1,0)),this.add(w)}async load(){let[e,t]=this.m.grid,n=await fetch(this.m.depth),s=new Uint8Array(await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),r=this.m.frames*e*t,a=e*t,o=this.frames=new Int16Array(r);for(let l=0;l<r;l++)o[l]=(l>=a?o[l-a]:0)+((s[l]|s[l+r]<<8)<<16>>16);this.show(0)}show(e){if(!this.frames||(e=Math.min(this.m.frames-1,Math.max(0,e)),e===this.frame))return;this.frame=e;let{lo:t,step:n,grid:[s,r]}=this.m,a=this.depth.image.data,o=e*s*r;for(let l=0;l<a.length;l++)a[l]=t+this.frames[o+l]*n;this.depth.needsUpdate=!0}unlock(){let e=this.video;return e.muted=!1,e.play().then(()=>{this.visible||e.pause()}).catch(()=>{})}play(e=0,t){let n=this.video;t||(this.visible=!0),Math.abs(n.currentTime-e)>.02&&(n.currentTime=e);let s=this.run=(this.run||0)+1;if(n.requestVideoFrameCallback){let r=(a,o)=>{s===this.run&&(t&&(t(),t=null,this.visible=!0),this.show(Math.round(o.mediaTime*30)),this.hold&&(this.hold=!1,n.pause()),n.requestVideoFrameCallback(r))};n.requestVideoFrameCallback(r)}else n.ontimeupdate=()=>{s===this.run&&(t&&(t(),t=null,this.visible=!0),this.show(Math.round(n.currentTime*30)))};return n.play().catch(()=>{})}stop(){this.run=(this.run||0)+1,this.video.pause(),this.visible=!1}freeze(){let e=this.video,t=document.createElement("canvas");this.run=(this.run||0)+1,e.pause(),t.width=this.m.vid[0]*2,t.height=this.m.vid[1],t.getContext("2d").drawImage(e,0,0,t.width,t.height);let n=new ei(t);return n.colorSpace=ot,n.generateMipmaps=!1,n.minFilter=_t,this.tex.dispose(),this.tex=this.uVid.value=n,this.frames=null,this.video=null,e}dispose(){let e=this.video;return this.run=(this.run||0)+1,e?.pause(),this.video=this.frames=null,this.tex.dispose(),this.depth.dispose(),this.removeFromParent(),this.traverse(t=>{t.geometry?.dispose(),t.material?.dispose(),t.customDepthMaterial?.dispose()}),e}};function Qc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new xt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let _=0;_<f.count;++_)u.push(f.getX(_)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=jc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][d]);let _=jc(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function jc(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let c=0;c<i.length;++c)a.set(i[c].array,o),o+=i[c].array.length;let l=new Gt(a,t,n);return s!==void 0&&(l.gpuType=s),l}var yo=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ei(n);return s.colorSpace=ot,s.anisotropy=4,s},eh=7,Tt=()=>(eh=eh*16807%2147483647)/2147483647,$s=(i,e)=>{let t=yo(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);for(let a=0;a<8;a++)n.fillStyle=`rgba(${Tt()<.5?"0,0,0":"255,230,190"},${Tt()*.16})`,e?n.fillRect(a*32,0,32,r):n.fillRect(0,a*32,s,32),n.fillStyle="rgba(30,12,4,.6)",e?n.fillRect(a*32,0,2,r):n.fillRect(0,a*32,s,2);for(let a=0;a<260;a++){n.fillStyle=`rgba(40,18,6,${Tt()*.16})`;let o=20+Tt()*70;e?n.fillRect(Tt()*s,Tt()*r,1,o):n.fillRect(Tt()*s,Tt()*r,o,1)}});return t.wrapS=t.wrapT=ts,t};function th(i){let e=[],t={},n=R=>new lo({roughness:1,...R}),s=new Ut(1,1,1);i.add(new He(new Fn(150,24,16),new wt({side:ft,fog:!1,map:yo(4,512,(R,D,z)=>{let N=R.createLinearGradient(0,0,0,z);[[0,"#3b4a78"],[.28,"#a7667a"],[.42,"#f0905f"],[.5,"#ffd08a"],[1,"#ffd08a"]].forEach(H=>N.addColorStop(...H)),R.fillStyle=N,R.fillRect(0,0,D,z)})}))),i.fog=new Qr("#f3a873",26,105);let r=new He(new Ws(7,40),new wt({color:"#fff0c4",fog:!1}));r.position.set(-14,15,-120),r.lookAt(0,0,0),i.add(r),i.add(new bi("#ffdcb8","#8a4a2c",2.2));let a=new Ei("#ffc98a",3.2);a.position.set(-9,20,-20),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:60}),a.shadow.bias=-6e-4,a.shadow.normalBias=.04,i.add(a);let o=new Ei("#ffd9b8",1.3);o.position.set(5,7,12),i.add(o);let l=yo(512,512,(R,D,z)=>{R.fillStyle="#c98652",R.fillRect(0,0,D,z);for(let N=0;N<5e3;N++)R.fillStyle=Tt()<.5?`rgba(90,45,20,${Tt()*.2})`:`rgba(255,215,165,${Tt()*.2})`,R.beginPath(),R.arc(Tt()*D,Tt()*z,Tt()*3,0,7),R.fill()});l.wrapS=l.wrapT=ts,l.repeat.set(26,26);let c=new He(new Ws(130,48),n({map:l}));c.rotation.x=-Math.PI/2,c.position.set(2.3,0,3.1),c.receiveShadow=!0,c.name="dirt",i.add(c),e.push(c);let h=n({map:$s("#8a5a36",!0)}),u=n({color:"#5b3722"}),d=n({color:"#1d110c"}),f=new wt({color:"#ffc067"}),_=n({color:"#3b3a40",roughness:.6}),g=(R,D,z,N,H,W,te,V,Z)=>{let ee=new He(s,D);return ee.position.set(z,N,H),ee.scale.set(W,te,V),ee.castShadow=ee.receiveShadow=!0,R.add(ee),Z&&e.push(ee),ee},m=(R,D,z,N,H,W)=>{let te=new He(new Nn(W,W/5),n({map:yo(640,128,(V,Z,ee)=>{V.fillStyle="#f0dcae",V.fillRect(0,0,Z,ee),V.strokeStyle="#6b2f1c",V.lineWidth=8,V.strokeRect(8,8,Z-16,ee-16),V.fillStyle="#6b2f1c",V.font='900 78px Rockwell, "Roboto Slab", Georgia, serif',V.textAlign="center",V.textBaseline="middle",V.fillText(D,Z/2,ee/2+5,Z-60)})}));te.position.set(z,N,H),R.add(te)},p=(R,D,z,N)=>{g(R,u,D,z,N,1.15,1.35,.05),g(R,f,D,z,N+.03,.95,1.15,.03).castShadow=!1,g(R,u,D,z,N+.05,.06,1.15,.03),g(R,u,D,z,N+.05,.95,.06,.03)},y=({at:[R,D],turn:z,w:N,h:H,d:W=7,tone:te,name:V,door:Z=0,key:ee,porch:xe=!0,front:me=!0,bat:Pe})=>{let ve=new Je,we=n({map:$s(te)}),Se=1.9,L=2.5,re=-N/2,$=N/2,ae=Z-Se/2,Q=Z+Se/2,Ee=H+1.2;g(ve,we,(re+ae)/2,Ee/2,0,ae-re,Ee,.2,1),g(ve,we,(Q+$)/2,Ee/2,0,$-Q,Ee,.2,1),g(ve,we,Z,(L+Ee)/2,0,Se,Ee-L,.2,1);for(let le of[re+.1,$-.1])g(ve,we,le,H/2,-W/2,.2,H,W,1);g(ve,we,0,H/2,-W,N,H,.2,1),g(ve,u,0,H,-W/2,N+.1,.14,W,1);let ge=Math.min(3.4,W-.2);g(ve,d,0,1.6,-ge,N-.5,3.2,.1,1),g(ve,d,0,.02,-ge/2,N-.5,.04,ge),g(ve,d,0,Math.min(3.1,H-.1),-ge/2,N-.5,.05,ge);for(let le of[-1,1])g(ve,d,Math.max(re+.24,Math.min($-.24,Z+le*1.5)),1.55,-.12-ge/2,.04,3.1,ge);if(g(ve,u,0,Ee+.06,.05,N+.4,.16,.4),xe){g(ve,h,0,.03,1.15,N,.06,2.1),g(ve,h,0,3,1.15,N+.2,.1,2.3).rotation.x=.1;for(let le of[re+.15,$-.15])g(ve,u,le,1.5,2.05,.13,3,.13)}if(Pe)for(let le of[-1,1]){let Te=new Je,Be=Se/2-.02,tt=-le*Be/2;Te.position.set(Z+le*Se/2,0,0);for(let T of[.55,1.12,1.66])g(Te,u,tt,T,0,Be,.1,.06);for(let T of[.05,Be-.05])g(Te,u,-le*T,1.12,0,.09,1.22,.06);for(let T=.66;T<1.6;T+=.095)g(Te,h,tt,T,0,Be-.14,.06,.03).rotation.x=.5;g(Te,u,-le*.22,1.76,0,.38,.12,.05),ve.add(Te),(t[ee]||=[]).push([Te,le,Be])}else for(let le of[-1,1]){let Te=new Je;Te.position.set(Z+le*Se/2,0,.12),g(Te,u,-le*Se/4,L/2,0,Se/2-.02,L,.06),g(Te,h,-le*Se/4,L*.72,.035,Se/2-.25,.7,.02),g(Te,h,-le*Se/4,L*.3,.035,Se/2-.25,.9,.02),ve.add(Te),ee&&(t[ee]||=[]).push([Te,le,Se/2])}if(me)for(let le of[(re+ae)/2,(Q+$)/2])p(ve,le,1.6,.13);if(H>5)for(let le of[-N*.3,0,N*.3])p(ve,le,5,.13);return m(ve,V,0,H>5?H+.4:Math.max(3.65,H+.25),.22,Math.min(N*.8,5.5)),ve.position.set(R,0,D),ve.rotation.y=z,i.add(ve),ve},x=Math.PI/2,S=-x;y({at:[-7,2.6],turn:x,w:4.2,h:3.7,tone:"#7f8b7a",name:"BARBER",key:"c2"}),y({at:[-7.7,-5.15],turn:x,w:10,h:6.6,tone:"#9c4f38",name:"HOTEL",key:"l2"}),y({at:[-7.7,11.6],turn:x,w:7.4,h:4,tone:"#b58550",name:"BANK"}),y({at:[-7.7,17.84],turn:x,w:5.2,h:3.6,tone:"#8f7a5c",name:"TAILOR"}),y({at:[-7.66,25],turn:x,w:8,h:6.6,tone:"#8a5a40",name:"BOARDING"}),y({at:[6.3,11.87],turn:S,w:5.2,h:3.7,tone:"#a8693f",name:"DRY GOODS",porch:!1}),y({at:[4.5,10.35],turn:Math.PI,w:3.4,h:3.4,d:4.6,tone:"#7d6a52",name:"ASSAYER",key:"b2",porch:!1,front:!1}),y({at:[6.3,23.5],turn:S,w:10,h:6.6,tone:"#8f7a5c",name:"GENERAL STORE"}),y({at:[-.5,-9.05],turn:0,w:7,h:4.4,tone:"#8a5a40",name:"SHERIFF",key:"sheriff"}),y({at:[-1,37],turn:Math.PI,w:9,h:4.6,tone:"#7f8b7a",name:"DEPOT"});{g(i,n({map:$s("#a8693f")}),13.3,3.4,.9,13.4,6.8,8.6,1);let R=new Je;R.position.set(6.6,0,.9),R.rotation.y=S,i.add(R),g(R,h,0,.03,1.1,8.6,.06,2.1),g(R,h,0,3.2,1.1,8.8,.12,2.3),g(R,u,0,6.9,.05,9,.2,.5);for(let D of[-2.9,.8,4.15])g(R,u,D,1.6,2.1,.14,3.2,.14);g(R,u,0,4.15,2.15,8.7,.08,.08);for(let D=0;D<=17;D++)g(R,u,-4.25+D*.5,3.7,2.15,.05,.9,.05);for(let D of[-3.2,-1,1.2,3.4])p(R,D,1.6,.05),p(R,D,5,.05);m(R,"SALOON",0,7.7,.1,6.4),g(R,u,0,7.7,0,6.8,1.6,.12),y({at:[7.85,-5.6],turn:S,w:4.2,h:6.4,d:5,tone:"#a8693f",name:"WHISKEY",key:"bad",door:.25,porch:!1,front:!1,bat:!0})}y({at:[5.2,-7.35],turn:-.3,w:2.7,h:3,d:2.4,tone:"#7f8b7a",name:"TICKETS",key:"v",porch:!1,front:!1});{let R=n({map:$s("#a9794a",!0)}),D=[[-.24,0],[.24,0],[.42,1.45],[.27,2.02],[-.27,2.02],[-.42,1.45]],z=W=>{let te=new On;return D.forEach(([V,Z],ee)=>ee?te.lineTo(V*W,1+(Z-1)*W):te.moveTo(V*W,1+(Z-1)*W)),te.closePath(),te},N=W=>{let te=W.attributes.position,V=W.attributes.uv;for(let Z=0;Z<te.count;Z++)V.setXY(Z,te.getX(Z)+.5,te.getY(Z)/2);return W},H=(W,te,V,Z)=>{let ee=new He(N(new as(te,{depth:V,bevelEnabled:!1})),W);return ee.position.z=Z,ee.castShadow=ee.receiveShadow=!0,ee};for(let[W,te,V,Z]of[[-7.52,9.42,x-.25,"b1"],[-6.7,.98,x],[5.9,9.55,S],[3.35,-8.8,0]]){let ee=new Je,xe=z(1);xe.holes.push(z(.9)),ee.add(H(d,z(.98),.03,0),H(R,xe,.42,0));let me=new Je;me.position.set(.42,0,.43);let Pe=H(R,z(1),.05,0);Pe.position.x=-.42,me.add(Pe),g(me,u,-.42,1.35,.06,.09,.7,.03),g(me,u,-.42,1.45,.06,.38,.09,.03),ee.add(me),ee.position.set(W,.04,te),ee.rotation.set(0,V,0),i.add(ee),Z&&(t[Z]||=[]).push([me,1,.84]),e.push(ee.children[1])}}{let R=new Je,D=n({map:$s("#8e3b2a")});R.position.set(4.7,0,3.8),i.add(R),g(R,D,0,1.55,0,1.5,1.5,2.3,1),g(R,u,0,2.36,0,1.75,.12,2.7,1),g(R,d,-.76,1.55,.72,.04,1.35,.8);{let z=new Je;z.position.set(-.8,0,.3),z.rotation.y=0;let N=new Je;N.position.copy(z.position),N.rotation.y=S,N.add(z),z.position.set(0,0,0),g(z,D,.42,1.55,0,.82,1.36,.05),g(z,d,.42,1.85,.03,.5,.45,.02),R.add(N),(t.j||=[]).push([z,-1,.84])}g(R,d,-.76,1.85,-.55,.04,.6,.6),g(R,h,0,1.2,-1.6,1.4,.2,.9),g(R,h,0,1.6,-1.25,1.4,.7,.1);for(let[z,N,H,W]of[[.2,2.65,.5,.5],[-.3,2.6,-.3,.4]])g(R,h,z,N,H,W,W,W*1.4);for(let[z,N]of[[-1.15,.48],[1.05,.62]])for(let H of[-.85,.85]){let W=new He(new yi(N,.06,6,20),u);W.rotation.y=x,W.position.set(H,N+.04,z),W.castShadow=!0,R.add(W);for(let te=0;te<4;te++){let V=g(R,u,H,N+.04,z,.05,N*2,.05);V.rotation.x=te*Math.PI/4}}}{let R=new Je,D=n({color:"#e8d6b0"});R.position.set(5.5,0,-17),R.rotation.y=-.42,i.add(R),g(R,h,0,.95,0,2.5,.7,1.3,1),g(R,d,0,.4,0,2.3,.6,.9,1);let z=new He(new cn(.75,.75,2.4,16,1,!1,0,Math.PI),D);z.rotation.set(0,0,x),z.rotation.order="ZYX",z.position.y=1.25,z.castShadow=!0,R.add(z),e.push(z),g(R,D,0,1.45,0,2.35,.7,1.2,1);for(let N of[-.85,.85])for(let H of[-.75,.75]){let W=new He(new yi(.5,.06,6,20),u);W.position.set(N,.54,H),W.castShadow=!0,R.add(W);for(let te=0;te<4;te++)g(R,u,N,.54,H,.05,1,.05).rotation.z=te*Math.PI/4}}{let R=new Je;for(let[N,H]of[[-1,-1],[1,-1],[-1,1],[1,1]])g(R,u,N,2.5,H,.2,5,.2);let D=new He(new cn(1.7,1.7,2.5,18),h),z=new He(new ro(2,1,18),u);D.position.y=6.2,z.position.y=7.9,R.add(D,z),R.position.set(-9.5,0,-19),i.add(R)}let E=(R,D)=>{let z=new He(new cn(.3,.27,.85,14),h);z.position.set(R,.43,D),z.castShadow=z.receiveShadow=!0,i.add(z),e.push(z);for(let N of[.2,.66]){let H=new He(new cn(.305,.3,.05,14),_);H.position.set(R,N,D),i.add(H)}};for(let R of[[-5.4,.6],[-5.5,-.4],[-5.5,13.7],[4.2,-2.3],[4.2,5.6],[4.1,9],[-3.3,-7.6],[2.2,14.5]])E(...R);for(let[R,D,z]of[[-5.3,6.6,.7],[4.2,-1.3,.65],[-4.4,-8,.7],[4,15.4,.7]])g(i,h,R,z/2,D,z,z,z,1);let A=n({color:"#5d7a45",flatShading:!0});for(let[R,D,z]of[[8,-19,1.2],[-12,-24,1.5],[3,30,1.1],[13,32,1.4],[-3,33,.9],[16,-14,1.3]]){let N=new Je,H=(W,te,V,Z,ee=0)=>{let xe=new He(new os(Z,V,3,7),A);xe.position.set(W,te,0),xe.rotation.z=ee,xe.castShadow=!0,N.add(xe)};H(0,1.3,2.2,.24),H(.42,1.3,.4,.14,x),H(.68,1.75,.7,.14),H(-.4,1.7,.35,.13,x),H(-.62,2.05,.5,.13),N.position.set(R,0,D),N.scale.setScalar(z),i.add(N)}let I=n({color:"#a8543a",flatShading:!0});for(let R=0;R<13;R++){let D=R/13*Math.PI*2+Tt()*.3,z=74+Tt()*22,N=9+Tt()*8,H=9+Tt()*12,W=new He(new cn(N*.72,N,H,8),I);W.position.set(Math.sin(D)*z,H/2-.3,Math.cos(D)*z),i.add(W)}let O=["#4f7f56","#8a5a2a","#6d8f97"].map(R=>n({color:R,roughness:.25})),v=[],w=[[0,0],[.045,0],[.05,.02],[.05,.16],[.02,.21],[.018,.27],[.024,.28],[0,.28]].map(R=>new se(...R)),F=new Gs(w,10);for(let[R,[D,z,N]]of[[-5.4,.855,.6],[-5.5,.855,-.35],[-5.55,.855,-.5],[-5.5,.855,13.7],[4.2,.855,-2.3],[4.12,.855,5.6],[4.3,.855,5.55],[4.1,.855,9],[-3.3,.855,-7.6],[2.2,.855,14.5],[-5.3,.7,6.5],[4.2,.65,-1.4]].entries()){let H=new He(F,O[R%3]);H.position.set(D,z,N),H.castShadow=!0,i.add(H);let W=new He(new Ut(.2,.36,.2),new wt({visible:!1}));W.position.y=.14,W.userData.bottle=H,H.add(W),e.push(W),v.push(H)}let G=new Set([...Object.values(t).flat().map(R=>R[0]),...v]),j=new Map,P=[];i.updateMatrixWorld(!0);let k=R=>{if(!G.has(R)){if(R.isMesh&&R.material.visible!==!1&&R.material.fog){let D=R.material.uuid+R.castShadow+R.receiveShadow;j.has(D)||j.set(D,[]),j.get(D).push(R)}R.children.forEach(k)}};i.children.forEach(k);for(let R of j.values()){if(R.length<2)continue;let D=Qc(R.map(N=>{let H=N.geometry.index?N.geometry.toNonIndexed():N.geometry.clone();for(let W of Object.keys(H.attributes))["position","normal","uv"].includes(W)||H.deleteAttribute(W);return H.clearGroups(),H.applyMatrix4(N.matrixWorld)})),z=new He(D,R[0].material);z.castShadow=R[0].castShadow,z.receiveShadow=R[0].receiveShadow,i.add(z),P.push(...R)}for(let R of P)R.visible=!1;return{solids:e,doors:t,bottles:v,sun:a}}var Km={c2:[[114,114],2.33],b1:[[153],.52],b2:[[173,173],.9],l2:[[171,119],1.02],v:[[144,144],.78],j:[[165],.55]},Mo=.3,jm=Math.PI/180;function nh(i,e,t){let n={},s=Object.entries(i).flatMap(([o,l])=>l.map(([c,h,u],d)=>{c.updateWorldMatrix(!0,!1);let f=_=>_.transformDirection(c.matrixWorld);return{key:o,q:c,s:h,len:u,i:d,a:0,w:0,h:new C().setFromMatrixPosition(c.matrixWorld),u:f(new C(-h,0,0)),n:f(new C(0,0,1))}})),r=new C,a=(o,l,c)=>{r.copy(l).sub(o.h);let h=r.dot(o.u),u=r.dot(o.n),d=Math.hypot(h,u);if(d>o.len+Mo||d<.01)return;let f=Math.atan2(u,h),_=d>o.len?Math.acos(Math.min(1,(d*d+o.len*o.len-Mo*Mo)/(2*d*o.len))):Math.asin(Math.min(1,Mo/d));if(Math.abs(o.a-f)>=_)return;let g=Math.max(-2.6,Math.min(2.9,o.a>=f?f+_:f-_));Math.abs(o.a)<.05&&e(o.key,o.h),o.w=Math.max(-7,Math.min(7,(g-o.a)/c)),o.a=g};return{leaves:s,open(o){n[o]=0;for(let l of s)l.key===o&&(l.a=l.w=0)},shut(){for(let o in n)delete n[o];for(let o of s)o.a=o.w=0},update(o,l,c){if(c)for(let h in n)n[h]+=o;for(let h of s){let u=n[h.key],d=Km[h.key],f=Math.max(1,Math.ceil(o/.009)),_=o/f;if(d)if(u===void 0)h.a=0;else{let g=Math.min(1,u/d[1]),m=d[0][h.i]*jm*g*g*(3-2*g);h.a=Math.max(h.a,m),l&&a(h,l,o),h.a<m&&(h.a=m)}else for(let g=0;g<f;g++){let m=h.a;h.w+=(-26*h.a-1.5*h.w)*_,h.a+=h.w*_,l&&u!==void 0&&a(h,l,_),m*h.a<0&&Math.abs(h.w)>1.2&&t(h.h,Math.abs(h.w))}h.q.rotation.y=h.s*h.a}}}}var Qm=[[0,-1],[.53,.72],[1.15,.39],[7.08,.51],[7.13,-1]],e2=[[0,0],[.52,0],[.55,.13],[.7,.18],[1.15,0]],ih=(i,e)=>{if(e<=i[0][0])return i[0][1];for(let t=1;t<i.length;t++)if(e<i[t][0]){let n=(e-i[t-1][0])/(i[t][0]-i[t-1][0]);return i[t-1][1]+(i[t][1]-i[t-1][1])*n*n*(3-2*n)}return i[i.length-1][1]},Ml=7.13,Sl=4.52;function bl(i,e){let n=i.length>1?330:230,s=n*i.length+40,r=26,a=_=>{let g=document.createElement("canvas");g.width=1024,g.height=s;let m=g.getContext("2d",{willReadFrequently:!0});return m.textAlign="center",m.textBaseline="middle",m.lineJoin="round",m.font=`900 ${i.length>1?330:190}px Rockwell, "Roboto Slab", Georgia, serif`,_(m),m.getImageData(0,0,1024,s).data},o=_=>i.forEach((g,m)=>_(g,1024/2,20+n*(m+.54),954)),l=a(_=>{for(let g=r;g>0;g--)_.strokeStyle=`rgb(${255*(1-g/r)},0,0)`,_.lineWidth=g*2,o((...m)=>_.strokeText(...m));_.fillStyle="#f00",o((...g)=>_.fillText(...g))}),c=a(_=>{_.fillStyle="#f00",o((...g)=>_.fillText(...g)),_.globalCompositeOperation="source-atop";for(let g=r;g>0;g--)_.strokeStyle=`rgb(${255*g/r},0,0)`,_.lineWidth=g*2,o((...m)=>_.strokeText(...m))}),h=new Uint8Array(1024*s*4);for(let _=0;_<s;_++)for(let g=0;g<1024;g++){let m=(_*1024+g)*4,p=((s-1-_)*1024+g)*4;h[p]=c[m+3]>127?128+c[m]/2:l[m+3]>40?l[m]/2:0,h[p+3]=255}let u=new rs(h,1024,s);u.minFilter=u.magFilter=_t,u.needsUpdate=!0;let d={map:{value:u},fat:{value:-1},soft:{value:0}},f=new He(new Nn(e,e*s/1024),new ln({uniforms:d,transparent:!0,side:Dt,vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform sampler2D map; uniform float fat, soft; varying vec2 v; void main() { float d = texture2D(map, v).r, e = .5 - fat * .3, s = max(fwidth(d), .004) + soft; if (fat < -.99) discard; float ink = smoothstep(e - s, e + s, d), edge = smoothstep(e - .16 - s, e - .16 + s, d); gl_FragColor = vec4(mix(vec3(.2, .06, .04), vec3(1., .96, .86), ink), edge * step(-.9, fat)); }"}));return f.visible=!1,f.set=_=>{f.visible=_>=0&&_<Ml,d.fat.value=ih(Qm,_),d.soft.value=ih(e2,_)},f}function El(){let i=new Je,e=new Je;i.add(e);let t=new wt({color:"#1c100c",side:ft}),n=P=>new co({color:P}),s=n("#8d93a3"),r=n("#4d5160"),a=n("#f0b440"),o=n("#8a4b2a"),l=n("#c98a5e"),c=n("#a83a2c"),h=n("#6f6a6a"),u=(P,k,R,[D,z,N],[H,W,te]=[0,0,0],V=.006)=>{let Z=new He(k,R);if(Z.position.set(D,z,N),Z.rotation.set(H,W,te),P.add(Z),V){k.computeBoundingBox();let ee=k.boundingBox.getSize(new C),xe=k.boundingBox.getCenter(new C),me=new He(k,t);me.scale.set(1+V*2/ee.x,1+V*2/ee.y,1+V*2/ee.z),me.position.copy(xe).multiply(new C(1,1,1).sub(me.scale)),Z.add(me)}return Z},d=(P,k,R=14,D=P)=>new cn(P,D,k,R),f=Math.PI/2;u(e,d(.021,.25),s,[0,.035,-.225],[f,0,0]),u(e,d(.026,.03),r,[0,.035,-.345],[f,0,0]),u(e,d(.011,.2),r,[0,.004,-.2],[f,0,0]),u(e,new Ut(.01,.024,.014),a,[0,.072,-.343],[0,0,0],.003),u(e,new Ut(.03,.016,.15),s,[0,.082,-.03]),u(e,new Ut(.044,.1,.035),s,[0,.03,.05]),u(e,new Ut(.03,.02,.15),s,[0,-.03,-.03]);let _=new Je;_.position.set(0,.03,-.035),e.add(_),u(_,d(.045,.1,18),r,[0,0,0],[f,0,0]);let g=[...Array(6)].map((P,k)=>{let R=k/6*Math.PI*2,D=new Je;return D.position.set(Math.sin(R)*.029,Math.cos(R)*.029,0),_.add(D),u(D,d(.0105,.008,10),a,[0,0,.053],[f,0,0],.002),u(D,new Fn(.009,8,6),h,[0,0,-.05],[0,0,0],0),D}),m=new Je;m.position.set(0,.06,.07),e.add(m),u(m,new Ut(.014,.05,.018),r,[0,.02,0]),u(m,new Ut(.018,.012,.035),r,[0,.045,.015]),u(e,new yi(.026,.005,6,16),a,[0,-.055,.02],[0,f,0],.003),u(e,new Ut(.007,.03,.008),r,[0,-.047,.02],[.25,0,0],.003);let p=new On;p.moveTo(-.02,.03),p.quadraticCurveTo(-.03,-.05,-.062,-.13),p.lineTo(-.005,-.14),p.quadraticCurveTo(.022,-.05,.03,.03);let y=new as(p,{depth:.034,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2});y.translate(0,0,-.017),u(e,y,o,[0,-.02,.068],[0,f,0]);let x=new Je;e.add(x);let S=(P,k)=>new os(P,k,4,10);u(x,S(.036,.05),l,[.012,-.085,.1],[.45,0,0]);for(let[P,k]of[[-.062,.05],[-.09,.058],[-.116,.068]])u(x,S(.0135,.045),l,[-.008,P,k],[0,0,f],.004);u(x,S(.0125,.045),l,[.024,-.038,.035],[f,0,0],.004),u(x,S(.013,.04),l,[-.024,-.02,.075],[f-.3,0,0],.004),u(x,d(.045,.1,14,.052),c,[.02,-.15,.19],[1.05,0,0]);let E=new Je;E.visible=!1,e.add(E),u(E,d(.0105,.045,10),a,[0,0,0],[f,0,0],.003),u(E,new Fn(.0105,8,6),h,[0,0,-.025],[0,0,0],.003);let A=new Je;A.position.set(0,.035,-.37),A.visible=!1,e.add(A);let I=(P,k,R)=>{let D=new On;for(let N=0;N<16;N++){let H=N%2?P*.45:P*(.8+N%4*.15),W=N/16*Math.PI*2;N?D.lineTo(Math.cos(W)*H,Math.sin(W)*H):D.moveTo(H,0)}let z=new He(new oo(D),new wt({color:k,side:Dt}));z.position.z=R,A.add(z)};I(.12,"#ff8a2a",0),I(.075,"#fff2b0",.002);let O=0,v=0,w=0,F=1,G=0,j=0;return{root:i,muzzle:A,fire(){w=1,F=0,O+=Math.PI/3,A.visible=!0,A.rotation.z=Math.random()*6},dry(){F=0,O+=Math.PI/3},insert(){j=1,O+=Math.PI/3},update(P,k,R){w*=Math.exp(-P*11),F=Math.min(1,F+P/.38),G+=((R?1:0)-G)*(1-Math.exp(-P*13)),j=Math.max(0,j-P/.3),v+=(O-v)*(1-Math.exp(-P*18)),w<.72&&(A.visible=!1),_.rotation.z=v,g.forEach((D,z)=>D.visible=z<k),e.position.set(-G*.13,G*.05,w*.07),e.rotation.x=w*.5+G*.62,e.rotation.z=G*.75,e.rotation.y=G*.5,m.rotation.x=F<.45?0:-(F-.45)*1.5*-1,E.visible=j>0,E.position.set(0,.058,.065+j*.16)}}}var So={b1:{frames:133,grid:[138,144],win:[838,508,4],src:[2048,1536],vid:[552,576],f:[978.15,978.4,1019.67,781.96],floor:[.0066,.2162,-1.5805],box:[null,[1.17,.96,-4.35,1.35,1.29,-4.05],[1.02,.05,-4.22,1.3,1.65,-3.96],[.91,.02,-4.22,1.24,1.56,-3.86],[.57,.06,-3.99,1.18,1.57,-3.58],[.31,.07,-4.07,.99,1.56,-3.57],[.08,.04,-3.78,.8,1.56,-3.5],[-.07,.09,-3.89,.69,1.57,-3.32],[-.45,.04,-3.91,.34,1.47,-3.21],[-.48,.03,-3.93,.24,1.41,-3.06],[-.47,.02,-3.95,.25,1.4,-3.04],[-.47,.02,-3.96,.25,1.4,-3.02],[-.46,.02,-3.95,.25,1.41,-3.02],[-.46,.02,-3.93,.25,1.43,-3.12],[-.46,.02,-3.89,.25,1.43,-3.26],[-.46,.03,-3.86,.27,1.42,-3.3],[-.45,.02,-3.85,.27,1.43,-3.3],[-.46,.03,-3.79,.28,1.47,-3.3],[-.45,.03,-3.6,.32,1.53,-3.32],[-.45,.03,-3.62,.24,1.55,-3.24],[-.46,.02,-3.65,.24,1.53,-3.27],[-.46,.03,-3.63,.29,1.51,-3.32],[-.45,.03,-3.58,.33,1.52,-3.33],[-.46,.03,-3.6,.29,1.51,-3.32],[-.46,.03,-3.66,.26,1.49,-3.29],[-.46,.03,-3.68,.24,1.49,-3.28],[-.46,.03,-3.63,.24,1.51,-3.29]]},b1d:{frames:133,grid:[88,152],win:[742,488,6],src:[2048,1536],vid:[528,912],f:[978.15,978.4,1019.67,781.96],floor:[.0066,.2162,-1.5805],box:[[-.29,.03,-3.82,.36,1.54,-3.18],[-.38,.06,-3.87,.32,1.59,-3.17],[-.51,.15,-3.66,.25,1.58,-3.04],[-.52,.08,-3.4,.12,1.35,-2.98],[-.68,.01,-3.81,.13,1.05,-2.76],[-.57,-.02,-3.84,.16,.84,-2.54],[-.51,-.01,-3.61,.17,.53,-2.2],[-.47,0,-3.24,.24,.43,-1.97],[-.46,-0,-3.12,.52,.43,-1.93],[-.46,.01,-3.12,.49,.41,-1.94],[-.43,.01,-3.18,.51,.41,-1.94],[-.41,-0,-3.13,.54,.4,-1.94],[-.42,-.01,-3.16,.53,.39,-1.94],[-.42,-.01,-3.21,.52,.4,-1.94],[-.42,-.01,-3.3,.51,.4,-1.94],[-.42,-.01,-3.32,.5,.4,-1.94],[-.42,-.01,-3.31,.49,.39,-1.94],[-.42,-.01,-3.31,.49,.39,-1.94],[-.42,-.01,-3.3,.5,.39,-1.94],[-.42,-.01,-3.31,.5,.39,-1.94],[-.42,-.01,-3.31,.51,.39,-1.94],[-.42,-.01,-3.31,.5,.39,-1.94],[-.42,-.01,-3.3,.49,.39,-1.94],[-.42,-.01,-3.32,.5,.39,-1.94],[-.42,-.01,-3.3,.49,.4,-1.94],[-.42,-.01,-3.3,.49,.4,-1.94],[-.42,-.01,-3.3,.5,.4,-1.94]]},b2:{frames:184,grid:[108,136],win:[728,446,6],src:[2048,1536],vid:[648,816],f:[978.15,978.4,1019.67,781.96],floor:[.0066,.2162,-1.5805],box:[[.65,-.01,-4.04,1.27,.87,-3.54],[.49,-.02,-3.98,1.2,.8,-3.53],[.36,-.01,-3.98,1.25,.85,-3.43],[.2,.01,-3.85,1.04,.73,-3.28],[.01,.02,-3.48,.73,.83,-3.06],[-.44,.02,-3.43,.53,.56,-2.74],[-.51,.01,-3.08,.35,.79,-2.51],[-.55,0,-3.18,.29,.9,-2.41],[-.59,-0,-3.02,.26,.9,-2.36],[-.65,-.01,-3.32,.25,.92,-2.33],[-.64,-.01,-3.31,.25,.92,-2.31],[-.63,-.01,-3.23,.25,.92,-2.28],[-.61,-0,-3.07,.25,.92,-2.27],[-.61,-0,-3.09,.25,.95,-2.22],[-.58,0,-3,.25,.94,-2.25],[-.58,0,-3.02,.25,.93,-2.27],[-.59,0,-3,.25,.93,-2.26],[-.62,-0,-3.05,.25,.92,-2.29],[-.63,-0,-2.82,.25,.95,-2.23],[-.63,-0,-3.01,.21,1.07,-2.36],[-.58,.01,-2.8,.15,1.29,-2.38],[-.5,.04,-2.89,.23,1.5,-2.23],[-.42,.05,-2.81,.43,1.57,-2.23],[-.37,.05,-2.92,.5,1.5,-2.39],[-.38,.04,-2.88,.41,1.44,-2.43],[-.38,.04,-2.8,.42,1.44,-2.42],[-.38,.04,-2.93,.43,1.45,-2.4],[-.38,.04,-2.84,.4,1.47,-2.4],[-.38,.04,-2.71,.36,1.46,-2.39],[-.38,.04,-2.71,.34,1.51,-2.4],[-.41,.05,-2.75,.34,1.62,-2.42],[-.41,.07,-2.82,.21,1.69,-2.4],[-.44,.02,-3,.01,1.7,-2.42],[-.46,.03,-3.15,-0,1.69,-2.52],[-.45,.02,-3.28,.06,1.65,-2.61],[-.3,.01,-3.2,.16,1.64,-2.73],[-.2,.03,-3.34,.28,1.66,-2.9]]},b2d:{frames:97,grid:[144,156],win:[670,754,4],src:[2048,1536],vid:[576,624],f:[978.15,978.4,1019.67,781.96],floor:[.0066,.2162,-1.5805],box:[[-.66,.01,-2.54,.15,.93,-1.98],[-.68,.01,-3.02,.15,.99,-2.05],[-.65,.02,-3.2,.17,1,-2.08],[-.69,-.02,-3.07,.3,.86,-2.04],[-.55,.03,-3.29,.5,.6,-2.08],[-.29,.03,-3.46,.61,.63,-2.06],[-.26,.02,-3.6,.59,.55,-2.11],[-.45,.01,-3.71,.59,.44,-2.07],[-.44,.01,-3.58,.59,.45,-2.07],[-.44,.01,-3.56,.59,.45,-2.08],[-.44,.01,-3.56,.59,.44,-2.1],[-.44,.01,-3.58,.59,.44,-2.09],[-.44,.01,-3.58,.59,.44,-2.08],[-.44,.01,-3.56,.59,.44,-2.08],[-.44,.01,-3.55,.58,.44,-2.08],[-.44,.01,-3.55,.59,.44,-2.08],[-.44,.01,-3.56,.59,.44,-2.08],[-.44,.01,-3.54,.59,.44,-2.08],[-.44,.01,-3.54,.59,.44,-2.08],[-.44,.01,-3.54,.58,.44,-2.08]]},c1:{frames:65,grid:[126,144],win:[790,526,4],src:[2048,1536],vid:[504,576],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.65,.04,-3.81,-.14,1.41,-3.4],[-.66,.05,-3.85,-.19,1.49,-3.41],[-.68,.05,-3.83,-.23,1.52,-3.46],[-.68,.03,-3.83,-.22,1.5,-3.49],[-.67,.03,-3.86,-.18,1.43,-3.48],[-.65,.06,-3.89,-.12,1.43,-3.42],[-.62,.13,-3.79,.03,1.52,-3.41],[-.44,.18,-3.64,.22,1.51,-3.18],[-.29,.15,-3.62,.55,1.44,-3.16],[-.11,.03,-3.59,.58,1.45,-3.05],[.01,.01,-3.62,.59,1.45,-2.93],[.05,.02,-3.65,.63,1.46,-2.94],[.06,.02,-3.63,.67,1.46,-2.94]]},c1d:{frames:106,grid:[114,162],win:[786,512,4],src:[2048,1536],vid:[456,648],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.09,.01,-3.6,.36,1.5,-2.91],[-.13,.02,-3.57,.4,1.49,-2.99],[-.18,.04,-3.59,.4,1.47,-3.01],[-.19,.15,-3.61,.4,1.46,-2.99],[-.14,.11,-3.66,.41,1.43,-3.21],[-.16,.1,-3.7,.43,1.45,-3.36],[-.16,.13,-3.77,.46,1.48,-3.51],[-.09,.11,-3.83,.49,1.52,-3.6],[-0,.09,-3.91,.53,1.48,-3.7],[.05,.16,-3.99,.59,1.46,-3.74],[-0,.2,-4.03,.61,1.51,-3.75],[-.06,.19,-4.02,.53,1.49,-3.75],[-.17,.17,-3.99,.42,1.44,-3.74],[-.36,.17,-4,.28,1.48,-3.75],[-.52,.11,-3.98,.03,1.53,-3.72],[-.7,.16,-4.02,-.12,1.59,-3.61],[-.75,.17,-3.96,-.41,1.56,-3.7],[-.76,.45,-3.93,-.58,1.37,-3.84],[-.78,.89,-3.97,-.6,1.13,-3.91],null,null,null]},c1x:{frames:161,grid:[102,156],win:[886,492,4],src:[2048,1536],vid:[408,624],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[.07,.02,-3.62,.67,1.46,-2.95],[.07,.02,-3.63,.66,1.47,-2.96],[.06,.02,-3.65,.65,1.46,-2.98],[.06,.02,-3.65,.65,1.46,-2.98],[.07,.02,-3.61,.65,1.46,-3],[.07,.02,-3.62,.65,1.46,-3.01],[.04,.03,-3.65,.65,1.51,-3.11],[.02,.03,-3.71,.62,1.61,-3.15],[-.11,.06,-3.76,.48,1.62,-3.26],[-.21,.06,-3.82,.4,1.64,-3.4],[-.24,.03,-3.86,.36,1.62,-3.43],[-.27,.04,-3.89,.34,1.62,-3.46],[-.28,.07,-3.88,.33,1.62,-3.46],[-.19,.17,-3.82,.35,1.62,-3.34],[-.22,.16,-3.88,.32,1.62,-3.22],[-.2,.11,-3.88,.31,1.61,-3.13],[-.2,.13,-3.85,.37,1.61,-3.16],[-.17,.1,-3.78,.43,1.6,-3.26],[-.19,.03,-3.72,.47,1.56,-3.29],[-.15,.04,-3.73,.49,1.59,-3.24],[-.14,.03,-3.73,.5,1.61,-3.21],[-.13,.03,-3.72,.51,1.6,-3.21],[-.12,.03,-3.72,.43,1.58,-3.25],[-.11,.03,-3.71,.44,1.56,-3.27],[-.12,.03,-3.71,.44,1.55,-3.27],[-.14,.02,-3.72,.4,1.55,-3.25],[-.17,.02,-3.71,.41,1.56,-3.24],[-.18,.02,-3.7,.43,1.56,-3.26],[-.21,.03,-3.71,.41,1.56,-3.28],[-.26,.04,-3.74,.36,1.57,-3.32],[-.31,.07,-3.79,.33,1.57,-3.41],[-.33,.08,-3.81,.31,1.59,-3.48],[-.35,.1,-3.83,.3,1.59,-3.52]]},c2:{frames:280,grid:[126,180],win:[778,450,4],src:[2048,1536],vid:[504,720],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.7,.03,-3.69,-.03,.98,-3.41],[-.7,.03,-3.69,-.02,.98,-3.41],[-.7,.03,-3.69,-.02,.98,-3.42],[-.66,.03,-3.69,-.02,.98,-3.41],[-.7,.02,-3.68,-.03,.96,-3.4],[-.7,.03,-3.82,-.03,.95,-3.39],[-.7,.05,-3.75,-.02,1.01,-3.36],[-.69,.09,-3.65,.08,1.1,-3.31],[-.59,.06,-3.57,.13,1.18,-3.18],[-.48,.01,-3.61,.43,1.2,-3.1],[-.21,.08,-3.45,.47,1.14,-2.97],[-.14,.06,-3.46,.53,1.14,-2.94],[-.09,.07,-3.39,.57,1.14,-2.84],[-.05,.04,-3.41,.59,1.14,-2.8],[-.04,.05,-3.42,.61,1.14,-2.79],[-.08,.05,-3.45,.61,1.14,-2.8],[-.11,.05,-3.46,.62,1.15,-2.83],[-.13,.05,-3.47,.62,1.15,-2.82],[-.13,.03,-3.48,.62,1.15,-2.8],[-.13,.04,-3.49,.6,1.17,-2.83],[-.2,.03,-3.5,.58,1.25,-3],[-.17,.08,-3.56,.56,1.29,-3.1],[-.13,.3,-3.61,.55,1.25,-3.21],[-.14,.27,-3.71,.47,1.24,-3.31],[-.12,.16,-3.79,.48,1.25,-3.34],[-.1,.15,-3.86,.47,1.3,-3.46],[-.16,.18,-3.86,.44,1.41,-3.42],[-.2,.16,-3.79,.4,1.38,-3.23],[-.23,.05,-3.71,.36,1.31,-3.17],[-.14,.05,-3.56,.33,1.32,-3.15],[-.12,.06,-3.5,.32,1.32,-3.13],[-.12,.05,-3.62,.35,1.32,-3.14],[-.12,.06,-3.68,.4,1.33,-3.19],[-.15,.08,-3.68,.44,1.33,-3.21],[-.25,.12,-3.6,.46,1.37,-3.15],[-.31,.13,-3.46,.42,1.41,-3.06],[-.3,.05,-3.52,.41,1.44,-3],[-.19,.02,-3.26,.46,1.5,-2.95],[-.1,.02,-3.23,.5,1.51,-2.85],[-.09,.03,-3.22,.55,1.51,-2.78],[-.03,.03,-3.2,.6,1.52,-2.83],[-.02,.04,-3.21,.62,1.53,-2.89],[-.07,.04,-3.26,.6,1.54,-2.9],[-.12,.03,-3.29,.54,1.59,-2.88],[-.1,.03,-3.32,.46,1.62,-2.87],[-.15,.02,-3.31,.42,1.59,-2.65],[-.09,.02,-3.31,.49,1.62,-2.61],[-.01,.03,-3.31,.57,1.61,-2.59],[.05,.02,-3.34,.58,1.58,-2.65],[.02,.02,-3.35,.55,1.58,-2.83],[-.02,.02,-3.35,.47,1.57,-2.93],[-.07,.03,-3.38,.46,1.55,-2.97],[-.19,.06,-3.41,.45,1.54,-3],[-.18,.03,-3.35,.44,1.56,-3.05],[-.11,.03,-3.35,.45,1.58,-3.01],[-.09,.04,-3.35,.44,1.58,-2.88]]},c2d:{frames:59,grid:[132,150],win:[838,612,4],src:[2048,1536],vid:[528,600],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[.07,.12,-3.67,.61,1.3,-3.22],[.09,.11,-3.59,.59,1.29,-3.15],[.07,.12,-3.6,.7,1.16,-3.09],[.01,.02,-3.5,.79,.91,-3.06],[-.13,.01,-3.61,.98,.55,-2.95],[-.37,0,-3.63,.81,.43,-2.78],[-.41,-0,-3.65,.68,.41,-2.76],[-.39,-0,-3.65,.71,.52,-2.75],[-.38,-0,-3.39,.81,.4,-2.75],[-.37,-0,-3.67,.79,.4,-2.74],[-.38,-.01,-3.67,.79,.39,-2.71],[-.37,-0,-3.66,.81,.39,-2.71]]},dcalm:{frames:301,grid:[92,148],win:[330,86,6],src:[1088,1136],vid:[552,888],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[null,null,null,null,null,null,null,null,null,null,null,[.53,.29,-4.36,.98,.57,-3.88],[.66,.05,-4.44,.98,1.14,-4.27],[.62,.05,-4.41,.95,1.68,-4.21],[.53,.08,-4.39,.94,1.68,-4.12],[.45,.08,-4.38,.91,1.68,-4.08],[.12,.08,-4.37,.88,1.67,-3.96],[-.09,.09,-4.35,.83,1.63,-3.77],[-.11,.09,-4.32,.78,1.63,-3.7],[.05,.1,-4.26,.75,1.65,-3.81],[.05,.06,-4.26,.74,1.64,-3.83],[-0,.07,-4.16,.54,1.66,-3.75],[-.11,.07,-4,.44,1.69,-3.65],[-.38,.07,-3.83,.39,1.68,-3.54],[-.42,.08,-3.8,.37,1.68,-3.3],[-.29,.09,-3.78,.37,1.67,-3.25],[-.26,.07,-3.76,.35,1.67,-3.28],[-.35,.05,-3.74,.3,1.68,-3.25],[-.41,.04,-3.67,.23,1.69,-3.21],[-.45,.05,-3.5,.16,1.69,-3.17],[-.48,.03,-3.32,.12,1.69,-3.04],[-.46,.04,-3.26,.14,1.67,-2.89],[-.44,.03,-3.19,.19,1.66,-2.73],[-.43,.03,-3.15,.21,1.67,-2.64],[-.38,.02,-3.1,.19,1.69,-2.58],[-.34,.04,-2.98,.22,1.69,-2.57],[-.33,.04,-2.71,.25,1.69,-2.46],[-.34,.03,-2.7,.23,1.69,-2.3],[-.38,.02,-2.67,.17,1.68,-2.24],[-.41,.02,-2.58,.11,1.68,-2.13],[-.41,.03,-2.55,.1,1.68,-2.17],[-.41,.02,-2.52,.11,1.68,-2.11],[-.41,.02,-2.48,.14,1.68,-2.15],[-.41,.02,-2.46,.15,1.68,-2.1],[-.4,.02,-2.46,.15,1.68,-2.14],[-.41,.02,-2.47,.14,1.69,-2.09],[-.42,.02,-2.49,.12,1.69,-2.13],[-.44,.02,-2.49,.11,1.69,-2.13],[-.46,.02,-2.47,.12,1.69,-2.14],[-.47,.02,-2.44,.13,1.69,-2.15],[-.47,.02,-2.44,.14,1.69,-2.16],[-.44,.02,-2.45,.16,1.68,-2.17],[-.41,.02,-2.46,.17,1.66,-2.16],[-.39,.02,-2.47,.2,1.65,-2.16],[-.36,.02,-2.48,.22,1.65,-2.18],[-.32,.02,-2.49,.26,1.68,-2.22],[-.33,.02,-2.5,.29,1.68,-2.25],[-.33,.03,-2.5,.32,1.67,-2.22],[-.37,.04,-2.5,.33,1.67,-2.25],[-.4,.04,-2.53,.3,1.67,-2.29],[-.44,.04,-2.55,.21,1.68,-2.29]]},dcheat:{frames:1769,grid:[96,172],win:[302,52,6],src:[1088,1136],vid:[576,1032],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,[.78,.67,-4.3,.96,.87,-4.26],null,null,null,[.83,.04,-4.37,.97,.91,-4.27],[.57,.12,-4.34,.95,1.67,-4.07],[.46,.17,-4.32,.93,1.65,-3.96],[.32,.15,-4.31,.92,1.62,-3.96],[.32,.1,-4.3,.9,1.62,-3.96],[.27,.07,-4.28,.83,1.62,-3.87],[.2,.06,-4.24,.62,1.64,-3.8],[.01,.05,-4.26,.54,1.65,-3.73],[-.16,.08,-4.17,.49,1.64,-3.69],[-.27,.08,-4.12,.43,1.65,-3.68],[-.3,.05,-4.09,.39,1.63,-3.72],[-.44,.04,-4.03,.31,1.65,-3.72],[-.56,.06,-4.02,.22,1.65,-3.68],[-.6,.07,-3.98,.12,1.65,-3.61],[-.63,.09,-3.95,.09,1.65,-3.57],[-.67,.09,-3.94,.11,1.65,-3.43],[-.65,.1,-3.92,.11,1.65,-3.35],[-.64,.09,-3.91,.09,1.65,-3.36],[-.6,.08,-3.9,.09,1.65,-3.38],[-.61,.1,-3.84,.07,1.65,-3.4],[-.59,.06,-3.83,.07,1.65,-3.37],[-.58,.04,-3.78,.09,1.65,-3.38],[-.56,.04,-3.75,.14,1.64,-3.37],[-.51,.04,-3.7,.26,1.66,-3.33],[-.5,.06,-3.6,.31,1.66,-3.26],[-.49,.06,-3.42,.35,1.67,-3.17],[-.49,.03,-3.36,.32,1.66,-3.05],[-.52,.05,-3.34,.24,1.65,-2.92],[-.56,.02,-3.28,.17,1.65,-2.82],[-.59,.03,-3.16,.14,1.66,-2.72],[-.56,.03,-2.97,.1,1.67,-2.66],[-.51,.03,-2.88,.12,1.66,-2.57],[-.48,.05,-2.85,.13,1.65,-2.43],[-.44,.02,-2.81,.16,1.66,-2.39],[-.43,.03,-2.73,.24,1.67,-2.36],[-.33,.06,-2.59,.32,1.66,-2.34],[-.32,.04,-2.54,.33,1.67,-2.31],[-.29,.03,-2.51,.26,1.68,-2.28],[-.32,.03,-2.5,.22,1.68,-2.26],[-.32,.03,-2.45,.21,1.68,-2.23],[-.33,.03,-2.46,.23,1.69,-1.94],[-.31,.02,-2.47,.23,1.68,-2.13],[-.35,.02,-2.48,.22,1.68,-2.2],[-.45,.02,-2.47,.21,1.68,-2.19],[-.46,.02,-2.5,.23,1.68,-2.17],[-.47,.02,-2.46,.27,1.67,-2.17],[-.41,.02,-2.45,.27,1.67,-2.18],[-.4,.02,-2.45,.26,1.67,-2.19],[-.39,.02,-2.46,.25,1.68,-2.2],[-.32,.02,-2.46,.26,1.69,-2.22],[-.29,.02,-2.47,.3,1.67,-2.24],[-.28,.02,-2.49,.33,1.67,-2.25],[-.28,.02,-2.51,.33,1.66,-2.24],[-.28,.03,-2.52,.31,1.66,-2.24],[-.28,.02,-2.53,.31,1.67,-2.25],[-.31,.03,-2.53,.33,1.66,-2.25],[-.35,.02,-2.56,.35,1.66,-2.25],[-.33,.02,-2.55,.36,1.66,-2.24],[-.33,.02,-2.58,.35,1.65,-2.23],[-.27,.02,-2.58,.33,1.64,-2.22],[-.32,.02,-2.57,.33,1.64,-2.23],[-.31,.02,-2.55,.32,1.65,-2.21],[-.28,.02,-2.54,.31,1.64,-2.18],[-.28,.02,-2.54,.3,1.64,-2.18],[-.27,.02,-2.54,.29,1.64,-2.18],[-.25,.02,-2.47,.3,1.64,-2.18],[-.24,.02,-2.45,.3,1.64,-2.18],[-.24,.02,-2.53,.3,1.63,-2.17],[-.26,.02,-2.52,.31,1.63,-2.18],[-.28,.03,-2.47,.32,1.66,-2.2],[-.33,.04,-2.44,.33,1.67,-2.2],[-.31,.03,-2.45,.3,1.67,-2.07],[-.3,.02,-2.48,.22,1.67,-2.08],[-.35,.02,-2.47,.15,1.66,-1.95],[-.36,.02,-2.44,.12,1.67,-1.9],[-.37,.01,-2.39,.17,1.66,-1.9],[-.37,.01,-2.45,.17,1.66,-1.92],[-.35,.01,-2.51,.17,1.65,-1.93],[-.33,.01,-2.46,.19,1.65,-1.92],[-.31,.01,-2.43,.21,1.65,-1.91],[-.31,.01,-2.44,.21,1.65,-1.92],[-.29,.02,-2.44,.23,1.65,-1.96],[-.26,.01,-2.4,.25,1.66,-2.02],[-.22,.03,-2.41,.34,1.64,-2.06],[-.17,.04,-2.4,.39,1.63,-2.09],[-.16,.02,-2.41,.37,1.63,-2.11],[-.18,.02,-2.4,.36,1.64,-2.13],[-.2,.02,-2.4,.35,1.64,-2.14],[-.25,.02,-2.41,.35,1.62,-2.13],[-.31,.03,-2.42,.32,1.6,-2.08],[-.31,.02,-2.47,.31,1.61,-2.03],[-.29,.02,-2.49,.36,1.61,-2.03],[-.28,.02,-2.44,.38,1.62,-2.05],[-.26,.02,-2.4,.39,1.66,-2.08],[-.27,.02,-2.4,.35,1.65,-2.08],[-.29,.02,-2.41,.33,1.65,-2.09],[-.3,.02,-2.43,.33,1.65,-2.09],[-.31,.02,-2.43,.34,1.65,-2.08],[-.34,.02,-2.43,.33,1.64,-2.08],[-.38,.02,-2.41,.34,1.66,-2.1],[-.4,.02,-2.4,.35,1.67,-2.15],[-.4,.02,-2.4,.35,1.67,-2.14],[-.36,.02,-2.4,.32,1.67,-2.13],[-.34,.02,-2.4,.29,1.67,-2.14],[-.35,.02,-2.4,.29,1.68,-2.15],[-.36,.02,-2.4,.31,1.68,-2.15],[-.36,.02,-2.4,.31,1.69,-2.17],[-.35,.02,-2.4,.31,1.69,-2.18],[-.35,.02,-2.41,.3,1.68,-2.17],[-.35,.02,-2.41,.29,1.67,-2.16],[-.35,.02,-2.41,.29,1.66,-2.15],[-.35,.02,-2.41,.28,1.67,-2.16],[-.37,.02,-2.4,.31,1.68,-2.15],[-.36,.02,-2.41,.32,1.68,-2.13],[-.35,.02,-2.41,.31,1.67,-2.08],[-.3,.02,-2.41,.32,1.65,-2.03],[-.25,.02,-2.41,.33,1.64,-2],[-.23,.02,-2.41,.35,1.64,-1.98],[-.22,.02,-2.4,.37,1.65,-1.98],[-.17,.02,-2.37,.4,1.68,-1.98],[-.14,.03,-2.36,.39,1.69,-1.96],[-.17,.03,-2.37,.37,1.68,-1.92],[-.18,.02,-2.35,.35,1.67,-1.81],[-.22,.02,-2.32,.31,1.67,-1.77],[-.27,.02,-2.26,.28,1.67,-1.72],[-.35,.02,-2.19,.25,1.67,-1.81],[-.42,.03,-2.12,.26,1.67,-1.8],[-.41,.03,-2.13,.27,1.66,-1.81],[-.41,.04,-2.1,.26,1.67,-1.83],[-.37,.04,-2.07,.23,1.66,-1.82],[-.36,.04,-2.07,.24,1.64,-1.79],[-.37,.04,-2.08,.26,1.65,-1.8],[-.4,.04,-2.07,.26,1.68,-1.84],[-.39,.04,-2.08,.25,1.69,-1.84],[-.38,.04,-2.07,.25,1.68,-1.82],[-.37,.04,-2.05,.27,1.69,-1.84],[-.35,.04,-2.04,.31,1.68,-1.85],[-.35,.04,-2.04,.3,1.68,-1.83],[-.36,.04,-2.05,.3,1.67,-1.81],[-.37,.04,-2.06,.3,1.64,-1.79],[-.36,.04,-2.06,.3,1.64,-1.79],[-.37,.04,-2.05,.29,1.64,-1.79],[-.35,.04,-2.03,.3,1.66,-1.8],[-.36,.04,-2.03,.28,1.68,-1.77],[-.36,.04,-2.04,.27,1.67,-1.73],[-.36,.04,-2.05,.27,1.66,-1.71],[-.36,.04,-2.03,.28,1.65,-1.69],[-.36,.04,-2.02,.28,1.64,-1.69],[-.37,.04,-2.02,.27,1.64,-1.69],[-.36,.04,-2.04,.26,1.65,-1.72],[-.29,.04,-2.08,.25,1.66,-1.7],[-.26,.04,-2.11,.26,1.66,-1.67],[-.25,.03,-2.13,.26,1.66,-1.59],[-.24,.03,-2.14,.26,1.67,-1.61],[-.23,.03,-2.18,.25,1.67,-1.57],[-.22,.03,-2.09,.25,1.67,-1.58],[-.22,.03,-2.08,.25,1.66,-1.57],[-.21,.03,-2.13,.26,1.66,-1.57],[-.21,.04,-2.14,.26,1.66,-1.63],[-.24,.04,-2.13,.26,1.66,-1.71],[-.36,.04,-2.14,.25,1.67,-1.78],[-.37,.04,-2.12,.25,1.67,-1.8],[-.4,.04,-2.09,.24,1.67,-1.81],[-.4,.04,-2.06,.26,1.67,-1.82],[-.39,.05,-2.09,.27,1.67,-1.81],[-.31,.04,-2.13,.27,1.67,-1.79],[-.25,.04,-2.17,.26,1.67,-1.77],[-.23,.04,-2.2,.29,1.67,-1.73],[-.22,.04,-2.2,.3,1.66,-1.69],[-.21,.04,-2.2,.3,1.66,-1.68],[-.21,.04,-2.2,.29,1.66,-1.68],[-.22,.04,-2.21,.31,1.66,-1.71],[-.22,.05,-2.2,.32,1.66,-1.72],[-.23,.04,-2.17,.35,1.66,-1.72],[-.24,.04,-2.13,.34,1.66,-1.72],[-.28,.04,-2.07,.33,1.66,-1.73],[-.32,.05,-2.03,.32,1.66,-1.73],[-.32,.05,-2.01,.3,1.67,-1.73],[-.33,.05,-2,.3,1.66,-1.7],[-.34,.05,-1.99,.3,1.63,-1.67],[-.35,.05,-1.98,.3,1.59,-1.65],[-.35,.05,-1.98,.28,1.6,-1.64],[-.33,.05,-1.98,.28,1.62,-1.63],[-.32,.05,-1.99,.28,1.63,-1.63],[-.31,.05,-2,.27,1.63,-1.63],[-.31,.05,-2.01,.27,1.64,-1.64],[-.32,.05,-2.01,.28,1.65,-1.65],[-.3,.05,-2.02,.28,1.65,-1.67],[-.25,.05,-2.03,.29,1.66,-1.68],[-.24,.05,-2.05,.28,1.65,-1.6],[-.24,.04,-2.09,.26,1.66,-1.61],[-.26,.04,-2.13,.25,1.66,-1.68],[-.31,.04,-2.13,.25,1.66,-1.71],[-.38,.05,-2.08,.25,1.66,-1.72],[-.38,.05,-2.07,.24,1.67,-1.74],[-.39,.05,-2.07,.24,1.67,-1.75],[-.38,.05,-2.07,.23,1.66,-1.76],[-.37,.05,-2.09,.24,1.66,-1.77],[-.38,.05,-2.09,.23,1.66,-1.78],[-.39,.04,-2.1,.22,1.66,-1.78],[-.39,.04,-2.11,.21,1.62,-1.76],[-.39,.04,-2.14,.21,1.63,-1.75],[-.36,.04,-2.14,.22,1.65,-1.76],[-.3,.05,-2.11,.25,1.66,-1.76],[-.25,.04,-2.08,.27,1.67,-1.75],[-.24,.04,-2.08,.29,1.67,-1.75],[-.24,.04,-2.1,.28,1.68,-1.73],[-.25,.04,-2.15,.25,1.68,-1.72],[-.28,.04,-2.21,.24,1.67,-1.76],[-.3,.04,-2.14,.24,1.66,-1.77],[-.31,.04,-2.2,.17,1.66,-1.77],[-.3,.03,-2.36,.16,1.65,-1.83],[-.26,.02,-2.43,.19,1.65,-1.89],[-.24,.02,-2.49,.22,1.66,-1.95],[-.21,.03,-2.56,.23,1.66,-1.98],[-.21,.03,-2.64,.2,1.66,-1.96],[-.2,.04,-2.57,.18,1.67,-1.97],[-.2,.03,-2.48,.17,1.66,-1.92],[-.21,.03,-2.38,.15,1.65,-1.86],[-.2,.03,-2.42,.16,1.63,-1.77],[-.18,.03,-2.36,.16,1.6,-1.56],[-.18,.03,-2.31,.15,1.6,-1.54],[-.17,.03,-2.3,.15,1.6,-1.54],[-.18,.03,-2.3,.15,1.6,-1.54],[-.18,.03,-2.31,.16,1.61,-1.56],[-.18,.03,-2.39,.16,1.61,-1.57],[-.19,.03,-2.46,.17,1.61,-1.59],[-.23,.03,-2.47,.17,1.62,-1.74],[-.28,.02,-2.46,.18,1.63,-1.9],[-.39,.03,-2.43,.22,1.63,-1.93],[-.4,.03,-2.39,.25,1.62,-1.93],[-.39,.04,-2.36,.26,1.62,-1.91],[-.38,.04,-2.3,.26,1.6,-1.89],[-.39,.04,-2.27,.25,1.6,-1.86],[-.39,.04,-2.26,.25,1.6,-1.85],[-.39,.04,-2.26,.24,1.6,-1.85],[-.39,.04,-2.26,.24,1.6,-1.84],[-.38,.04,-2.27,.25,1.6,-1.84],[-.37,.04,-2.29,.24,1.59,-1.84],[-.36,.04,-2.3,.24,1.6,-1.84],[-.36,.04,-2.28,.23,1.6,-1.84],[-.36,.04,-2.26,.23,1.6,-1.84],[-.37,.04,-2.25,.23,1.61,-1.83],[-.38,.04,-2.29,.21,1.6,-1.83],[-.37,.04,-2.35,.21,1.6,-1.7],[-.22,.03,-2.42,.21,1.62,-1.86],[-.2,.03,-2.46,.19,1.63,-1.64],[-.2,.03,-2.52,.16,1.63,-1.68],[-.2,.03,-2.46,.14,1.63,-1.71],[-.2,.03,-2.47,.14,1.64,-1.71],[-.21,.03,-2.52,.15,1.64,-1.68],[-.22,.03,-2.43,.16,1.64,-1.64],[-.22,.03,-2.37,.16,1.63,-1.62],[-.22,.03,-2.36,.16,1.62,-1.6],[-.23,.03,-2.38,.15,1.62,-1.6],[-.21,.03,-2.38,.15,1.61,-1.48],[-.21,.03,-2.36,.16,1.61,-1.58],[-.23,.03,-2.29,.14,1.61,-1.71],[-.26,.03,-2.33,.14,1.61,-1.8],[-.25,.04,-2.33,.16,1.6,-1.81],[-.26,.04,-2.32,.18,1.61,-1.83],[-.29,.03,-2.4,.19,1.63,-1.89],[-.37,.04,-2.47,.21,1.65,-1.97],[-.38,.07,-2.55,.24,1.67,-2.05],[-.38,.04,-2.57,.27,1.67,-2.19],[-.39,.05,-2.57,.29,1.66,-2.26],[-.42,.03,-2.57,.27,1.64,-2.28],[-.41,.04,-2.59,.23,1.65,-2.24],[-.38,.04,-2.58,.21,1.64,-2.15],[-.32,.02,-2.57,.24,1.62,-2.06],[-.28,.03,-2.57,.28,1.6,-2.02],[-.3,.02,-2.61,.3,1.57,-2.01],[-.33,.01,-2.62,.28,1.54,-2.05],[-.34,.01,-2.63,.25,1.56,-2.06],[-.34,.02,-2.63,.26,1.58,-2.06],[-.34,.01,-2.63,.28,1.58,-2.06],[-.34,.02,-2.63,.28,1.57,-2.06],[-.35,.01,-2.62,.29,1.56,-2.06],[-.34,.01,-2.63,.28,1.56,-2.06],[-.35,.01,-2.63,.28,1.56,-2.06],[-.35,.01,-2.62,.28,1.56,-2.06],[-.35,.01,-2.63,.28,1.56,-2.06],[-.34,.02,-2.63,.28,1.57,-2.06],[-.34,.01,-2.63,.28,1.57,-2.06],[-.34,.01,-2.63,.28,1.57,-2.06],[-.34,.01,-2.63,.28,1.56,-2.06],[-.34,.01,-2.63,.28,1.57,-2.06],[-.34,.01,-2.63,.28,1.57,-2.06],[-.33,.01,-2.63,.28,1.57,-2.04],[-.31,.01,-2.63,.29,1.57,-2.03],[-.3,.01,-2.62,.3,1.57,-2.03],[-.3,.01,-2.62,.3,1.56,-2.02],[-.29,.01,-2.62,.3,1.56,-2.02],[-.3,.01,-2.62,.31,1.56,-2.02],[-.31,.01,-2.62,.31,1.56,-2.02],[-.32,.01,-2.62,.31,1.57,-2.03],[-.32,.01,-2.63,.3,1.57,-2.04],[-.33,.01,-2.63,.3,1.58,-2.06],[-.35,.01,-2.63,.29,1.59,-2.06],[-.36,.01,-2.64,.25,1.59,-2.06],[-.36,.01,-2.63,.2,1.6,-2],[-.34,.01,-2.64,.18,1.6,-1.96],[-.34,.01,-2.64,.18,1.6,-1.95],[-.35,.01,-2.64,.18,1.6,-1.94],[-.34,.01,-2.63,.18,1.6,-1.94],[-.33,.01,-2.63,.18,1.6,-1.93],[-.33,.01,-2.63,.18,1.6,-1.93],[-.33,.01,-2.63,.18,1.6,-1.95],[-.33,.01,-2.62,.21,1.59,-2.01],[-.34,.01,-2.61,.23,1.59,-2.06],[-.37,.01,-2.61,.26,1.59,-2.06],[-.36,.02,-2.61,.26,1.6,-2.06],[-.36,.01,-2.62,.26,1.6,-2.06],[-.36,.01,-2.6,.26,1.56,-2.04],[-.36,.01,-2.59,.27,1.56,-2.04],[-.36,.01,-2.61,.27,1.57,-2.05],[-.38,.01,-2.62,.27,1.58,-2.05],[-.42,.02,-2.63,.26,1.6,-2.06],[-.44,.02,-2.63,.27,1.61,-2.06],[-.4,.02,-2.64,.27,1.6,-2.05],[-.37,.02,-2.63,.27,1.59,-2.05],[-.37,.01,-2.63,.27,1.58,-2.05],[-.37,.02,-2.62,.27,1.57,-2.04],[-.38,.01,-2.62,.27,1.56,-2.03],[-.38,.01,-2.62,.27,1.56,-2.03],[-.39,.01,-2.62,.27,1.56,-2.03],[-.39,.01,-2.62,.26,1.56,-2.02],[-.39,.01,-2.61,.26,1.56,-2.03],[-.39,.01,-2.62,.26,1.56,-2.03],[-.39,.01,-2.62,.27,1.56,-2.03],[-.39,.01,-2.62,.27,1.56,-2.03]]},dclean:{frames:838,grid:[92,160],win:[318,70,6],src:[1088,1136],vid:[552,960],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[[-.44,.02,-2.22,.3,1.65,-1.92],[-.44,.02,-2.2,.31,1.65,-1.92],[-.43,.02,-2.2,.31,1.65,-1.93],[-.43,.02,-2.19,.31,1.65,-1.93],[-.43,.02,-2.2,.31,1.66,-1.93],[-.44,.02,-2.21,.31,1.66,-1.93],[-.44,.02,-2.21,.32,1.65,-1.93],[-.44,.02,-2.21,.34,1.65,-1.94],[-.42,.02,-2.21,.33,1.62,-1.94],[-.41,.02,-2.21,.32,1.58,-1.93],[-.43,.02,-2.21,.32,1.57,-1.93],[-.42,.02,-2.22,.32,1.58,-1.93],[-.44,.02,-2.22,.32,1.59,-1.91],[-.42,.02,-2.24,.29,1.61,-1.89],[-.41,.02,-2.28,.27,1.62,-1.87],[-.41,.02,-2.27,.29,1.61,-1.86],[-.42,.02,-2.25,.31,1.59,-1.87],[-.42,.02,-2.25,.31,1.58,-1.89],[-.41,.02,-2.25,.3,1.56,-1.9],[-.42,.02,-2.26,.3,1.54,-1.91],[-.42,.02,-2.27,.29,1.54,-1.93],[-.43,.02,-2.27,.29,1.53,-1.94],[-.43,.02,-2.26,.28,1.51,-1.93],[-.43,.02,-2.25,.28,1.47,-1.9],[-.44,.01,-2.24,.28,1.43,-1.87],[-.42,.01,-2.22,.27,1.48,-1.89],[-.43,.02,-2.23,.26,1.58,-1.88],[-.41,.02,-2.23,.26,1.63,-1.88],[-.37,.01,-2.26,.27,1.63,-1.79],[-.37,.01,-2.29,.26,1.62,-1.75],[-.38,.01,-2.28,.26,1.62,-1.75],[-.38,.01,-2.19,.26,1.62,-1.75],[-.38,.01,-2.2,.26,1.62,-1.75],[-.37,.01,-2.26,.26,1.63,-1.76],[-.37,.01,-2.36,.26,1.62,-1.84],[-.37,.01,-2.37,.26,1.6,-1.86],[-.37,.01,-2.32,.26,1.6,-1.85],[-.37,.01,-2.3,.26,1.6,-1.84],[-.37,.01,-2.36,.26,1.6,-1.84],[-.39,.01,-2.34,.26,1.6,-1.83],[-.42,.01,-2.3,.25,1.61,-1.84],[-.43,.02,-2.22,.25,1.61,-1.85],[-.44,.02,-2.2,.25,1.61,-1.87],[-.44,.02,-2.23,.28,1.62,-1.85],[-.44,.02,-2.26,.28,1.63,-1.82],[-.43,.02,-2.29,.28,1.64,-1.79],[-.4,.02,-2.33,.28,1.64,-1.82],[-.39,.02,-2.35,.29,1.63,-1.82],[-.39,.02,-2.35,.29,1.63,-1.82],[-.38,.01,-2.33,.29,1.64,-1.83],[-.37,.01,-2.34,.29,1.63,-1.83],[-.37,.01,-2.35,.3,1.64,-1.83],[-.37,.01,-2.26,.29,1.65,-1.83],[-.37,.01,-2.22,.29,1.65,-1.82],[-.37,.01,-2.2,.29,1.64,-1.82],[-.37,.01,-2.24,.29,1.65,-1.82],[-.4,.01,-2.41,.29,1.66,-1.84],[-.43,.01,-2.42,.29,1.67,-1.89],[-.43,.01,-2.4,.29,1.66,-1.88],[-.42,.01,-2.39,.29,1.66,-1.88],[-.43,.01,-2.38,.3,1.66,-1.88],[-.44,.01,-2.38,.3,1.65,-1.85],[-.43,.01,-2.38,.3,1.64,-1.82],[-.43,.01,-2.36,.3,1.63,-1.8],[-.43,.01,-2.33,.3,1.62,-1.8],[-.44,.01,-2.3,.3,1.61,-1.8],[-.43,.02,-2.21,.3,1.61,-1.81],[-.44,.02,-2.18,.31,1.62,-1.83],[-.45,.02,-2.22,.28,1.61,-1.85],[-.43,.02,-2.29,.25,1.6,-1.85],[-.41,.01,-2.34,.25,1.61,-1.8],[-.39,.01,-2.39,.25,1.61,-1.79],[-.37,.01,-2.38,.26,1.61,-1.82],[-.37,.01,-2.35,.28,1.62,-1.81],[-.37,.01,-2.33,.3,1.62,-1.83],[-.37,.01,-2.3,.33,1.63,-1.89],[-.42,.01,-2.26,.35,1.64,-1.91],[-.41,.02,-2.21,.35,1.64,-1.9],[-.43,.01,-2.23,.31,1.63,-1.89],[-.44,.02,-2.21,.28,1.64,-1.88],[-.45,.02,-2.21,.34,1.63,-1.87],[-.45,.02,-2.2,.32,1.61,-1.86],[-.46,.02,-2.21,.32,1.59,-1.85],[-.46,.02,-2.21,.32,1.59,-1.85],[-.46,.02,-2.21,.32,1.59,-1.84],[-.45,.02,-2.21,.31,1.59,-1.84],[-.45,.02,-2.2,.26,1.61,-1.84],[-.44,.02,-2.18,.24,1.62,-1.86],[-.44,.02,-2.17,.25,1.58,-1.84],[-.46,.02,-2.16,.29,1.56,-1.81],[-.44,.02,-2.18,.29,1.51,-1.8],[-.44,.02,-2.19,.29,1.51,-1.8],[-.44,.02,-2.19,.29,1.53,-1.81],[-.4,.01,-2.18,.28,1.54,-1.82],[-.38,.01,-2.17,.28,1.54,-1.81],[-.38,.01,-2.17,.28,1.54,-1.81],[-.4,.02,-2.17,.28,1.55,-1.81],[-.42,.02,-2.17,.29,1.54,-1.8],[-.43,.02,-2.17,.29,1.53,-1.79],[-.43,.02,-2.18,.28,1.53,-1.79],[-.43,.02,-2.18,.27,1.54,-1.79],[-.43,.02,-2.17,.28,1.54,-1.79],[-.43,.02,-2.17,.28,1.55,-1.79],[-.42,.02,-2.17,.28,1.56,-1.79],[-.41,.02,-2.17,.27,1.6,-1.8],[-.4,.02,-2.16,.26,1.59,-1.77],[-.41,.02,-2.19,.26,1.57,-1.75],[-.41,.01,-2.18,.27,1.56,-1.74],[-.4,.02,-2.18,.27,1.57,-1.76],[-.4,.02,-2.17,.27,1.59,-1.78],[-.39,.02,-2.16,.26,1.61,-1.82],[-.38,.02,-2.15,.26,1.66,-1.93],[-.38,.02,-2.15,.26,1.67,-1.94],[-.41,.02,-2.15,.25,1.66,-1.94],[-.44,.02,-2.16,.25,1.67,-1.9],[-.44,.02,-2.19,.26,1.63,-1.83],[-.43,.01,-2.22,.26,1.6,-1.79],[-.43,.01,-2.21,.26,1.6,-1.78],[-.42,.01,-2.19,.26,1.6,-1.78],[-.43,.01,-2.18,.26,1.58,-1.78],[-.43,.01,-2.18,.25,1.57,-1.77],[-.42,.01,-2.19,.25,1.57,-1.78],[-.42,.01,-2.2,.25,1.57,-1.78],[-.43,.01,-2.2,.25,1.57,-1.79],[-.43,.01,-2.21,.25,1.57,-1.81],[-.42,.01,-2.21,.25,1.58,-1.84],[-.41,.01,-2.23,.26,1.63,-1.89],[-.4,.02,-2.25,.26,1.67,-1.95],[-.38,.02,-2.26,.26,1.68,-1.86],[-.38,.01,-2.29,.26,1.67,-1.64],[-.38,.01,-2.19,.26,1.68,-1.63],[-.38,.01,-2.18,.27,1.67,-1.6],[-.38,.01,-2.18,.27,1.67,-1.6],[-.38,.01,-2.18,.27,1.67,-1.6],[-.38,.01,-2.18,.27,1.67,-1.6],[-.38,.01,-2.17,.26,1.67,-1.62],[-.38,.01,-2.17,.26,1.68,-1.73],[-.38,.01,-2.18,.26,1.67,-1.85],[-.42,.01,-2.2,.26,1.66,-1.89],[-.42,.01,-2.19,.26,1.65,-1.88],[-.43,.01,-2.2,.26,1.65,-1.87],[-.43,.02,-2.21,.25,1.64,-1.86],[-.4,.02,-2.19,.25,1.63,-1.84],[-.37,.01,-2.19,.26,1.64,-1.84],[-.37,.01,-2.18,.26,1.64,-1.84],[-.38,.01,-2.17,.26,1.64,-1.84],[-.38,.01,-2.16,.26,1.64,-1.83],[-.38,.01,-2.16,.26,1.63,-1.83],[-.38,.01,-2.16,.26,1.62,-1.82],[-.38,.01,-2.17,.26,1.58,-1.8],[-.38,.01,-2.19,.26,1.57,-1.79],[-.37,.01,-2.27,.26,1.59,-1.8],[-.37,.01,-2.22,.26,1.63,-1.82],[-.38,.01,-2.21,.26,1.64,-1.84],[-.38,.01,-2.18,.26,1.66,-1.86],[-.37,.01,-2.17,.26,1.67,-1.87],[-.38,.01,-2.17,.26,1.66,-1.86],[-.39,.01,-2.17,.25,1.66,-1.83],[-.38,.01,-2.18,.25,1.66,-1.79],[-.37,.01,-2.18,.26,1.66,-1.77],[-.38,.01,-2.18,.26,1.66,-1.77],[-.38,.01,-2.17,.26,1.65,-1.77],[-.38,.01,-2.17,.26,1.65,-1.75],[-.38,.01,-2.17,.26,1.64,-1.69],[-.38,.01,-2.17,.26,1.62,-1.53],[-.38,.01,-2.17,.27,1.61,-1.56],[-.39,.01,-2.17,.27,1.61,-1.69],[-.41,0,-2.17,.26,1.62,-1.8]]},ddraw:{frames:929,grid:[92,156],win:[330,80,6],src:[1088,1136],vid:[552,936],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[[-.32,.01,-2.45,.41,1.49,-1.92],[-.32,.01,-2.44,.41,1.49,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.45,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.43,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.43,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.43,.41,1.51,-1.92],[-.32,.01,-2.43,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.91],[-.32,.01,-2.44,.41,1.5,-1.91],[-.32,.01,-2.43,.41,1.5,-1.91],[-.32,.01,-2.43,.41,1.5,-1.91],[-.32,.01,-2.43,.41,1.5,-1.91],[-.32,.01,-2.43,.41,1.5,-1.91],[-.32,.01,-2.44,.41,1.5,-1.91],[-.32,.01,-2.44,.41,1.5,-1.91],[-.32,.01,-2.44,.41,1.51,-1.91],[-.32,.01,-2.44,.41,1.51,-1.91],[-.32,.01,-2.44,.4,1.5,-1.91],[-.32,.01,-2.43,.4,1.5,-1.91],[-.33,.01,-2.41,.36,1.45,-1.91],[-.34,.01,-2.42,.36,1.45,-1.91],[-.34,.01,-2.43,.36,1.49,-1.92],[-.34,.01,-2.42,.34,1.53,-1.93],[-.34,.01,-2.43,.34,1.55,-1.93],[-.34,.01,-2.43,.33,1.57,-1.92],[-.34,.01,-2.43,.33,1.59,-1.92],[-.34,.01,-2.44,.33,1.58,-1.92],[-.34,.01,-2.44,.33,1.59,-1.92],[-.34,.01,-2.43,.32,1.59,-1.92],[-.34,.01,-2.43,.32,1.6,-1.93],[-.34,.01,-2.42,.32,1.62,-1.93],[-.34,.01,-2.4,.32,1.63,-1.95],[-.34,.01,-2.4,.32,1.64,-1.95],[-.34,.01,-2.39,.33,1.64,-1.96],[-.33,.02,-2.39,.33,1.64,-1.95],[-.33,.02,-2.39,.33,1.64,-1.94],[-.33,.01,-2.4,.33,1.63,-1.93],[-.33,.01,-2.41,.33,1.63,-1.93],[-.32,.02,-2.41,.33,1.63,-1.93],[-.33,.01,-2.4,.31,1.58,-1.91],[-.33,.01,-2.44,.31,1.51,-1.89],[-.33,.01,-2.47,.31,1.53,-1.9],[-.33,.01,-2.46,.31,1.58,-1.91],[-.32,.01,-2.46,.31,1.6,-1.93],[-.32,.01,-2.47,.33,1.63,-1.94],[-.32,.02,-2.48,.34,1.64,-1.95],[-.32,.01,-2.47,.34,1.64,-1.96],[-.32,.01,-2.46,.34,1.64,-1.96],[-.32,.01,-2.46,.33,1.64,-1.95],[-.32,.01,-2.46,.33,1.64,-1.95],[-.32,.01,-2.45,.34,1.64,-1.95],[-.32,.01,-2.44,.34,1.64,-1.95],[-.32,.02,-2.45,.34,1.64,-1.95],[-.32,.02,-2.45,.34,1.64,-1.95],[-.32,.02,-2.45,.34,1.64,-1.95],[-.32,.02,-2.45,.34,1.64,-1.95],[-.32,.02,-2.37,.34,1.64,-1.95],[-.32,.01,-2.34,.33,1.64,-1.96],[-.33,.02,-2.3,.36,1.63,-1.99],[-.31,.02,-2.33,.4,1.63,-2.03],[-.24,.05,-2.41,.39,1.64,-2.08],[-.23,.02,-2.55,.39,1.61,-2.11],[-.24,.02,-2.63,.36,1.58,-2],[-.25,.02,-2.63,.36,1.56,-2],[-.25,.01,-2.62,.37,1.56,-1.94],[-.25,.01,-2.62,.36,1.56,-1.98],[-.26,.01,-2.62,.36,1.58,-2.08],[-.26,.01,-2.64,.36,1.61,-2.17],[-.28,.01,-2.67,.36,1.61,-2.18],[-.28,.01,-2.66,.36,1.62,-2.15],[-.28,.02,-2.66,.36,1.62,-2.2],[-.28,.02,-2.66,.36,1.62,-2.19],[-.27,.02,-2.65,.35,1.62,-2.19],[-.25,.02,-2.61,.35,1.63,-2.2],[-.22,.03,-2.57,.38,1.66,-2.19],[-.12,.05,-2.47,.46,1.68,-2.15],[-.05,.03,-2.38,.44,1.69,-2.12],[-.07,.02,-2.35,.43,1.69,-2.06],[-.09,.01,-2.35,.42,1.69,-2.05],[-.13,.01,-2.34,.38,1.68,-1.95],[-.19,.02,-2.35,.33,1.68,-1.93],[-.21,.03,-2.26,.3,1.68,-1.87],[-.23,.01,-2.25,.29,1.68,-1.89],[-.23,.01,-2.33,.29,1.68,-1.82],[-.23,.01,-2.35,.32,1.68,-1.78],[-.24,.01,-2.33,.32,1.68,-1.9],[-.27,.01,-2.33,.3,1.69,-1.94],[-.27,.01,-2.34,.28,1.68,-1.97],[-.28,.01,-2.33,.31,1.67,-1.98],[-.28,.01,-2.31,.33,1.67,-1.99],[-.28,.01,-2.31,.32,1.67,-2],[-.28,.01,-2.31,.31,1.67,-2.01],[-.3,.01,-2.32,.29,1.66,-2],[-.33,.01,-2.35,.28,1.65,-1.99],[-.35,.01,-2.37,.28,1.65,-1.99],[-.36,.01,-2.37,.28,1.65,-1.99],[-.36,.01,-2.35,.28,1.65,-2],[-.36,.01,-2.35,.28,1.64,-2],[-.37,.01,-2.36,.29,1.64,-2],[-.37,.01,-2.37,.28,1.64,-2],[-.34,.01,-2.38,.28,1.65,-2.03],[-.32,.01,-2.37,.28,1.67,-2.03],[-.33,.01,-2.37,.29,1.67,-2.03],[-.32,.02,-2.38,.3,1.67,-1.99],[-.31,.04,-2.39,.27,1.67,-1.95],[-.32,.05,-2.42,.24,1.66,-1.97],[-.34,.02,-2.47,.27,1.66,-2.07],[-.37,.02,-2.52,.33,1.66,-2.13],[-.45,.02,-2.58,.38,1.65,-2.16],[-.45,.02,-2.62,.38,1.63,-2.19],[-.43,.04,-2.69,.37,1.63,-2.22],[-.43,.05,-2.73,.32,1.62,-2.23],[-.42,.05,-2.76,.28,1.62,-2.2],[-.37,.04,-2.81,.28,1.63,-2.17],[-.34,.04,-2.82,.24,1.63,-2.18],[-.33,.02,-2.82,.22,1.64,-2.16],[-.33,.01,-2.77,.19,1.65,-2.17],[-.36,.02,-2.71,.2,1.64,-2.17],[-.38,.02,-2.64,.21,1.64,-2.13],[-.4,.03,-2.59,.23,1.64,-2.19],[-.4,.04,-2.59,.29,1.65,-2.18],[-.37,.03,-2.59,.33,1.64,-2.2],[-.33,.03,-2.59,.33,1.65,-2.24],[-.28,.03,-2.6,.34,1.65,-2.29],[-.22,.02,-2.62,.37,1.65,-2.33],[-.21,.03,-2.63,.37,1.65,-2.35],[-.2,.03,-2.63,.38,1.66,-2.36],[-.2,.03,-2.63,.38,1.64,-2.36],[-.19,.02,-2.63,.38,1.65,-2.36],[-.17,.02,-2.63,.38,1.66,-2.37],[-.15,.02,-2.63,.38,1.66,-2.37],[-.15,.02,-2.63,.35,1.65,-2.32],[-.14,.02,-2.64,.33,1.64,-2.33],[-.14,.02,-2.64,.34,1.64,-2.34],[-.14,.02,-2.64,.34,1.64,-2.34],[-.14,.02,-2.64,.34,1.65,-2.35],[-.14,.04,-2.64,.34,1.63,-2.36],[-.14,.05,-2.65,.35,1.62,-2.33],[-.13,.06,-2.66,.35,1.61,-2.31],[-.13,.07,-2.65,.35,1.6,-2.3],[-.13,.07,-2.65,.36,1.6,-2.3],[-.13,.07,-2.63,.37,1.61,-2.32],[-.11,.07,-2.63,.37,1.62,-2.35],[-.1,.07,-2.64,.37,1.63,-2.4],[-.11,.07,-2.67,.36,1.65,-2.44],[-.12,.05,-2.84,.33,1.65,-2.49],[-.15,.03,-3.01,.3,1.65,-2.53],[-.21,.03,-3.08,.26,1.65,-2.56],[-.26,.04,-3.14,.22,1.64,-2.61],[-.27,.07,-3.16,.2,1.64,-2.71],[-.3,.05,-3.17,.23,1.64,-2.8],[-.31,.04,-3.19,.29,1.64,-2.87],[-.31,.05,-3.35,.26,1.65,-2.92],[-.27,.06,-3.55,.23,1.65,-2.96],[-.23,.05,-3.6,.19,1.65,-3],[-.2,.03,-3.5,.19,1.64,-3.14],[-.18,.07,-3.54,.25,1.67,-3.23],[-.17,.06,-3.71,.26,1.66,-3.32],[-.15,.04,-3.84,.34,1.66,-3.36],[-.09,.07,-3.89,.55,1.64,-3.41],[-.05,.06,-4.01,.58,1.62,-3.55],[0,.04,-4.08,.54,1.6,-3.64],[.05,.04,-4.1,.63,1.6,-3.72],[.19,.08,-4.13,.73,1.61,-3.76],[.34,.06,-4.18,.8,1.63,-3.79],[.41,.06,-4.28,.87,1.63,-3.83]]},dgood:{frames:530,grid:[102,180],win:[378,158,4],src:[1088,1136],vid:[408,720],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[[-.28,.02,-3.25,.03,1.62,-2.32],[-.3,.03,-3.27,.07,1.55,-2.48],[-.3,.03,-3.43,.08,1.46,-2.61],[-.38,.12,-3.48,.11,1.41,-2.82],[-.48,.02,-3.5,.25,1.21,-2.98],[-.52,-.01,-3.69,.23,.82,-2.9],[-.56,0,-3.77,.3,.61,-2.92],[-.54,.01,-3.88,.33,.6,-3],[-.56,.03,-3.95,.29,.6,-2.98],[-.58,.05,-3.99,.29,.61,-2.94],[-.53,.04,-3.99,.32,.58,-2.88],[-.52,.04,-4.01,.37,.54,-2.88],[-.48,.04,-4.01,.38,.55,-2.87],[-.48,.04,-3.99,.39,.57,-2.88],[-.47,.03,-3.96,.4,.58,-2.9],[-.49,.03,-3.93,.38,.6,-2.9],[-.49,.03,-3.9,.37,.61,-2.88],[-.5,.02,-3.84,.35,.63,-2.88],[-.5,.02,-3.8,.32,.63,-2.9],[-.51,-0,-3.76,.29,.62,-2.88],[-.53,-.01,-3.73,.29,.59,-2.85],[-.55,-.01,-3.72,.3,.57,-2.85],[-.57,-.02,-3.7,.3,.55,-2.85],[-.59,-.01,-3.71,.3,.54,-2.84],[-.61,-.01,-3.7,.3,.53,-2.85],[-.6,-.01,-3.68,.31,.52,-2.84],[-.59,-.01,-3.68,.31,.51,-2.83],[-.58,-.01,-3.68,.32,.52,-2.83],[-.57,-.01,-3.69,.32,.53,-2.83],[-.55,-.01,-3.7,.31,.55,-2.83],[-.54,-.01,-3.71,.32,.56,-2.82],[-.52,-.01,-3.72,.32,.58,-2.83],[-.5,-.01,-3.72,.32,.59,-2.83],[-.48,-.01,-3.72,.33,.59,-2.83],[-.48,-.01,-3.72,.33,.59,-2.82],[-.48,-.01,-3.73,.33,.59,-2.82],[-.47,-0,-3.75,.34,.58,-2.82],[-.49,-0,-3.79,.34,.56,-2.82],[-.51,-0,-3.84,.34,.52,-2.82],[-.55,-0,-3.91,.35,.47,-2.82],[-.56,.01,-4.02,.35,.45,-2.84],[-.57,.01,-4.06,.36,.44,-2.85],[-.56,.01,-4.07,.37,.44,-2.85],[-.58,.01,-4.06,.37,.43,-2.82],[-.57,.01,-4.04,.37,.44,-2.79],[-.57,.01,-4.04,.37,.44,-2.77],[-.58,.01,-4.06,.36,.43,-2.8],[-.61,0,-4.12,.36,.4,-2.8],[-.61,-.01,-4.21,.35,.39,-2.65],[-.61,-.01,-4.1,.35,.39,-2.6],[-.59,-.01,-4.12,.35,.38,-2.6],[-.61,-.01,-4.12,.35,.38,-2.6],[-.61,-.01,-4.13,.34,.38,-2.6],[-.61,-.01,-4.13,.34,.38,-2.6],[-.6,-.01,-4.13,.35,.38,-2.6],[-.61,-.01,-4.13,.35,.38,-2.6],[-.6,-.01,-4.11,.35,.38,-2.6],[-.6,-.01,-4.12,.35,.38,-2.6],[-.6,-.01,-4.11,.35,.38,-2.6],[-.6,-.01,-4.12,.35,.38,-2.61],[-.6,-.01,-4.12,.35,.38,-2.61],[-.6,-.01,-4.14,.36,.38,-2.6],[-.6,-.01,-4.14,.36,.38,-2.61],[-.6,-.01,-4.13,.35,.38,-2.6],[-.6,-.01,-4.15,.36,.38,-2.6],[-.6,-.01,-4.14,.36,.38,-2.61],[-.6,-.01,-4.15,.36,.38,-2.6],[-.6,-.01,-4.16,.36,.38,-2.61],[-.59,-.01,-4.16,.36,.38,-2.61],[-.59,-.01,-4.15,.36,.39,-2.6],[-.6,-.01,-4.14,.36,.38,-2.61],[-.59,-.01,-4.16,.36,.38,-2.6],[-.6,-.01,-4.15,.36,.38,-2.6],[-.59,-.01,-4.15,.36,.38,-2.6],[-.6,-.01,-4.12,.36,.38,-2.61],[-.6,-.01,-4.11,.36,.38,-2.6],[-.6,-.01,-4.12,.36,.38,-2.6],[-.6,-.01,-4.11,.36,.38,-2.6],[-.6,-.01,-4.14,.36,.38,-2.61],[-.51,-.01,-4.15,.36,.38,-2.61],[-.44,-.01,-4.14,.36,.38,-2.61],[-.37,-.01,-4.13,.36,.38,-2.6],[-.31,-.01,-4.13,.36,.38,-2.6],[-.27,-.01,-4.13,.36,.39,-2.6],[-.25,-.01,-4.12,.36,.39,-2.6],[-.23,-.01,-4.1,.36,.39,-2.6],[-.22,-.01,-4.1,.36,.4,-2.6],[-.22,-.01,-4.1,.36,.39,-2.6],[-.22,-.01,-4.08,.36,.39,-2.6],[-.22,-.01,-4.09,.36,.39,-2.6],[-.22,-.01,-4.09,.36,.39,-2.6],[-.22,-.01,-4.08,.36,.39,-2.6],[-.22,-.01,-4.08,.36,.39,-2.6],[-.22,-.01,-4.08,.36,.39,-2.59],[-.23,-.01,-4.09,.36,.39,-2.6],[-.27,-.01,-4.12,.36,.38,-2.59],[-.51,-.01,-4.16,.36,.38,-2.6],[-.57,-.01,-4.14,.36,.38,-2.6],[-.57,-.01,-4.18,.37,.38,-2.61],[-.53,-.01,-4.15,.37,.38,-2.6],[-.52,-.01,-4.16,.37,.38,-2.6],[-.52,-.01,-4.18,.37,.38,-2.6],[-.52,-.01,-4.18,.37,.38,-2.6],[-.53,-.01,-4.17,.37,.38,-2.6],[-.52,-.01,-4.15,.37,.38,-2.6],[-.52,-.01,-4.17,.37,.38,-2.6]]},dshoot:{frames:511,grid:[108,228],win:[374,146,4],src:[1088,1136],vid:[432,912],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[[-.38,.02,-2.61,.29,1.57,-2.04],[-.38,.02,-2.61,.29,1.57,-2.04],[-.38,.02,-2.61,.29,1.57,-2.04],[-.38,.02,-2.61,.29,1.57,-2.04],[-.38,.02,-2.61,.29,1.56,-2.04],[-.38,.02,-2.61,.29,1.57,-2.04],[-.37,.02,-2.61,.3,1.56,-2.04],[-.31,.02,-2.59,.3,1.55,-2.04],[-.35,.02,-2.57,.3,1.53,-2.06],[-.41,.02,-2.55,.26,1.55,-2.06],[-.41,.07,-2.66,.2,1.56,-2.14],[-.35,.04,-2.82,.21,1.59,-2.31],[-.31,.03,-3.02,.15,1.59,-2.11],[-.31,.03,-3.15,.05,1.6,-1.99],[-.33,.04,-3.02,0,1.59,-2.09],[-.34,.03,-3.19,0,1.57,-2.21],[-.3,.02,-3.23,0,1.57,-2.26],[-.29,.02,-3.23,.01,1.58,-2.26],[-.29,.02,-3.21,.01,1.58,-2.24],[-.28,.02,-3.2,.02,1.57,-2.24],[-.28,.02,-3.2,.02,1.57,-2.24],[-.28,.02,-3.2,.02,1.57,-2.27],[-.28,.02,-3.24,.01,1.58,-2.28],[-.27,.02,-3.25,.02,1.58,-2.35],[-.27,.02,-3.22,.02,1.6,-2.43],[-.29,.02,-3.21,.02,1.59,-2.43],[-.3,.03,-3.19,.03,1.59,-2.49],[-.3,.03,-3.18,.03,1.59,-2.55],[-.32,.02,-3.19,.03,1.59,-2.58],[-.34,.02,-3.44,.04,1.59,-2.61],[-.34,.02,-3.43,.05,1.6,-2.61],[-.34,.02,-3.42,.05,1.62,-2.65],[-.35,.02,-3.42,.06,1.62,-2.65],[-.35,.02,-3.4,.08,1.63,-2.68],[-.36,.02,-3.37,.1,1.62,-2.69],[-.34,.02,-3.35,.09,1.62,-2.69],[-.34,.02,-3.32,.09,1.62,-2.69],[-.34,.02,-3.31,.09,1.62,-2.67],[-.33,.02,-3.3,.1,1.62,-2.68],[-.35,.02,-3.31,.11,1.63,-2.7],[-.35,.02,-3.31,.11,1.63,-2.7],[-.36,.02,-3.33,.11,1.63,-2.7],[-.35,.02,-3.35,.11,1.63,-2.7],[-.34,.02,-3.36,.11,1.63,-2.7],[-.35,.02,-3.36,.11,1.63,-2.7],[-.36,.02,-3.36,.09,1.62,-2.69],[-.36,.02,-3.36,.09,1.62,-2.7],[-.36,.02,-3.36,.11,1.62,-2.7],[-.37,.02,-3.37,.11,1.61,-2.7],[-.39,.02,-3.36,.11,1.6,-2.7],[-.43,.02,-3.37,.11,1.6,-2.7],[-.45,.02,-3.36,.12,1.59,-2.71],[-.44,.03,-3.35,.11,1.59,-2.7],[-.45,.03,-3.34,.11,1.6,-2.7],[-.46,.02,-3.35,.11,1.6,-2.71],[-.42,.02,-3.35,.11,1.61,-2.7],[-.44,.02,-3.33,.12,1.62,-2.7],[-.43,.02,-3.33,.14,1.62,-2.7],[-.4,.02,-3.35,.16,1.61,-2.7],[-.37,.02,-3.34,.14,1.62,-2.7],[-.39,.02,-3.32,.13,1.61,-2.7],[-.39,.02,-3.33,.11,1.61,-2.7],[-.39,.02,-3.33,.11,1.6,-2.69],[-.4,.02,-3.32,.12,1.59,-2.7],[-.4,.02,-3.32,.12,1.59,-2.7],[-.39,.02,-3.31,.13,1.59,-2.7],[-.38,.02,-3.31,.15,1.57,-2.7],[-.38,.02,-3.31,.18,1.55,-2.7],[-.39,.02,-3.3,.19,1.54,-2.7],[-.39,.02,-3.29,.2,1.54,-2.7],[-.39,.02,-3.29,.19,1.54,-2.7],[-.39,.02,-3.29,.19,1.53,-2.7],[-.4,.02,-3.29,.19,1.54,-2.69],[-.39,.02,-3.29,.13,1.55,-2.69],[-.38,.02,-3.28,.04,1.58,-2.7],[-.38,.02,-3.29,.03,1.59,-2.7],[-.39,.02,-3.3,.03,1.6,-2.69],[-.39,.02,-3.31,.04,1.61,-2.69],[-.41,.02,-3.3,.04,1.61,-2.7],[-.48,.02,-3.34,.05,1.62,-2.7],[-.51,.03,-3.43,.08,1.63,-2.71],[-.5,.03,-3.44,.08,1.63,-2.71],[-.49,.02,-3.42,.09,1.63,-2.7],[-.5,.03,-3.42,.11,1.63,-2.7],[-.49,.03,-3.42,.09,1.63,-2.71],[-.49,.03,-3.42,.09,1.63,-2.71],[-.49,.03,-3.41,.09,1.63,-2.71],[-.49,.02,-3.4,.09,1.63,-2.7],[-.49,.02,-3.4,.08,1.62,-2.71],[-.49,.02,-3.4,.08,1.62,-2.71],[-.49,.03,-3.4,.08,1.62,-2.71],[-.49,.03,-3.39,.08,1.61,-2.7],[-.47,.02,-3.4,.09,1.61,-2.71],[-.43,.02,-3.41,.07,1.62,-2.7],[-.34,.02,-3.43,.05,1.62,-2.67],[-.32,.02,-3.44,.04,1.62,-2.63],[-.33,.02,-3.43,.03,1.62,-2.63],[-.34,.02,-3.43,.03,1.63,-2.64],[-.37,.02,-3.42,.03,1.63,-2.69],[-.46,.02,-3.42,.04,1.62,-2.7],[-.53,.02,-3.41,.04,1.61,-2.7],[-.53,.02,-3.4,.06,1.61,-2.7],[-.44,.02,-3.41,.06,1.62,-2.71]]},j:{frames:218,grid:[92,136],win:[786,438,6],src:[2048,1536],vid:[552,816],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[null,[-.78,.9,-4.03,-.69,1.46,-3.86],[-.78,.87,-4.02,-.63,1.65,-3.87],[-.8,.74,-4.05,-.59,1.63,-3.91],[-.8,.66,-4.06,-.52,1.61,-3.88],[-.79,.68,-4.05,-.41,1.69,-3.85],[-.77,.69,-3.97,-.29,1.78,-3.52],[-.72,.56,-3.92,-.11,1.82,-3.24],[-.47,.2,-3.81,.09,1.64,-3.36],[-.32,-.01,-3.69,.39,1.28,-3.21],[-.2,-.01,-3.66,.46,1.1,-3.15],[-.18,-.01,-3.69,.5,1.1,-3.15],[-.17,0,-3.69,.52,1.15,-3.14],[-.14,.02,-3.73,.52,1.19,-3.17],[-.15,.01,-3.79,.47,1.21,-3.22],[-.17,.01,-3.85,.44,1.23,-3.13],[-.17,.01,-3.88,.43,1.25,-3.1],[-.17,.01,-3.9,.43,1.24,-3.11],[-.17,.01,-3.9,.45,1.23,-3.13],[-.16,.02,-3.9,.45,1.26,-3.2],[-.17,.02,-3.88,.46,1.22,-3.35],[-.17,.02,-3.87,.46,1.21,-3.36],[-.17,.01,-3.87,.46,1.22,-3.35],[-.17,.02,-3.86,.46,1.22,-3.29],[-.17,.01,-3.86,.46,1.29,-3.38],[-.12,.04,-3.82,.47,1.4,-3.33],[-.07,.05,-3.76,.53,1.5,-3.37],[-.03,.08,-3.68,.61,1.57,-3.32],[-.01,.01,-3.63,.65,1.59,-3.28],[-.03,.05,-3.56,.64,1.59,-3.14],[-.06,.02,-3.53,.53,1.59,-3.01],[-.13,.03,-3.43,.46,1.62,-2.92],[-.19,.04,-3.19,.42,1.65,-2.83],[-.21,.03,-3.02,.38,1.66,-2.71],[-.2,.03,-2.99,.41,1.65,-2.61],[-.17,.01,-2.96,.48,1.66,-2.52],[-.12,.02,-2.91,.57,1.68,-2.44],[-.08,.03,-2.84,.61,1.66,-2.36],[-.07,.02,-2.75,.59,1.66,-2.31],[-.05,0,-2.69,.57,1.67,-2.3],[-.04,0,-2.66,.56,1.66,-2.31],[-.03,-0,-2.67,.55,1.65,-2.3],[-.03,-0,-2.68,.54,1.65,-2.3],[-.04,-0,-2.68,.55,1.66,-2.31]]},jd:{frames:117,grid:[120,132],win:[790,598,4],src:[2048,1536],vid:[480,528],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.14,.02,-3.83,.56,1.31,-3.29],[-.09,.05,-3.89,.62,1.28,-3.35],[-0,.03,-3.81,.67,1.15,-3.17],[-.12,0,-3.85,.71,.91,-3],[-.11,.03,-3.84,.59,.79,-3.07],[-.11,.05,-3.8,.68,.93,-3.08],[-.66,.03,-3.84,.68,1.03,-3.1],[-.68,.01,-3.86,.67,1.03,-3.13],[-.12,.01,-3.86,.67,.93,-3.12],[-.12,.01,-3.85,.66,.92,-3.12],[-.11,.01,-3.84,.67,.91,-3.13],[-.12,.01,-3.83,.67,.92,-3.13],[-.11,.01,-3.81,.67,.91,-3.12],[-.11,.01,-3.8,.68,.91,-3.13],[-.1,.01,-3.79,.68,.9,-3.13],[-.1,.01,-3.79,.68,.9,-3.13],[-.1,.01,-3.77,.67,.92,-3.12],[-.1,.01,-3.76,.67,.85,-3.11],[-.1,.01,-3.86,.62,.81,-3.11],[-.1,.01,-3.91,.63,.78,-3.11],[-.09,.01,-3.87,.62,.77,-3.12],[-.09,.01,-3.84,.63,.67,-3.11],[-.1,.01,-3.82,.64,.64,-3.11],[-.1,.01,-3.8,.64,.67,-3.1]]},l1:{frames:113,grid:[90,150],win:[894,486,4],src:[2048,1536],vid:[360,600],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.17,.14,-3.87,.53,.94,-3.44],[-.16,.15,-3.87,.53,.94,-3.46],[-.16,.15,-3.87,.51,.95,-3.44],[-.17,.15,-3.87,.49,.95,-3.49],[-.18,.15,-3.88,.48,.97,-3.51],[-.18,.15,-3.92,.5,1.08,-3.56],[-.21,.17,-3.97,.57,1.31,-3.71],[-.25,.18,-4,.58,1.51,-3.75],[-.15,.2,-4.02,.66,1.55,-3.75],[-.09,.25,-3.94,.69,1.62,-3.61],[-.05,.42,-3.94,.67,1.64,-3.5],[-.15,.18,-3.9,.59,1.55,-3.42],[-.16,.04,-3.87,.54,1.36,-3.44],[-.13,.03,-3.91,.6,1.34,-3.4],[-.12,.03,-3.94,.56,1.39,-3.24],[-.12,.06,-3.89,.53,1.41,-3.24],[-.1,.03,-3.83,.53,1.37,-3.24],[-.12,.04,-3.81,.53,1.38,-3.26],[-.13,.04,-3.81,.54,1.41,-3.26],[-.11,.04,-3.79,.58,1.48,-3.31],[-.14,.05,-3.77,.58,1.56,-3.4],[-.1,.06,-3.79,.58,1.59,-3.48],[-.03,.07,-3.83,.6,1.62,-3.56]]},l1a:{frames:100,grid:[102,126],win:[798,514,4],src:[2048,1536],vid:[408,504],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.75,.46,-4.01,-.53,1.62,-3.85],[-.75,.46,-4.01,-.53,1.62,-3.85],[-.75,.45,-4.01,-.52,1.62,-3.85],[-.75,.46,-4.01,-.51,1.62,-3.85],[-.74,.44,-4.02,-.41,1.58,-3.83],[-.73,.24,-4.02,-.27,1.54,-3.75],[-.71,.28,-4.03,-.1,1.46,-3.72],[-.7,.26,-3.92,.17,1.4,-3.56],[-.65,.16,-3.92,.3,1.31,-3.43],[-.61,.11,-3.94,.41,1.22,-3.69],[-.3,.16,-3.95,.51,1.18,-3.67],[-.21,.17,-3.93,.55,1.07,-3.69],[-.18,.16,-3.89,.53,.99,-3.65],[-.16,.15,-3.89,.54,.97,-3.52],[-.15,.16,-3.89,.54,.97,-3.51],[-.15,.14,-3.88,.54,.97,-3.47],[-.16,.15,-3.88,.54,.96,-3.47],[-.16,.14,-3.87,.54,.96,-3.48],[-.16,.14,-3.87,.53,.96,-3.46],[-.17,.16,-3.88,.53,.94,-3.46]]},l1d:{frames:125,grid:[126,132],win:[776,664,4],src:[2048,1536],vid:[504,528],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.04,.07,-3.84,.49,1.11,-3.3],[-.13,.08,-3.8,.51,1.03,-3.32],[-.22,.08,-3.8,.53,.88,-3.36],[-.2,.02,-3.8,.52,.75,-3.25],[-.22,0,-3.77,.55,.65,-3.22],[-.25,0,-3.79,.68,.53,-3.19],[-.23,0,-3.75,.71,.51,-3.17],[-.23,.01,-3.71,.69,.5,-3.12],[-.23,0,-3.72,.69,.5,-3.1],[-.23,0,-3.72,.69,.51,-3.1],[-.23,0,-3.72,.7,.52,-3.12],[-.24,-.01,-3.71,.69,.55,-3.12],[-.28,0,-3.72,.69,.67,-3.1],[-.35,.01,-3.72,.7,.74,-3.03],[-.39,0,-3.72,.7,.75,-3],[-.43,0,-3.72,.69,.66,-3.01],[-.48,-.01,-3.74,.69,.43,-2.79],[-.57,0,-3.75,.61,.39,-2.79],[-.57,0,-3.73,.52,.33,-2.78],[-.56,0,-3.73,.52,.3,-2.78],[-.56,0,-3.73,.55,.3,-2.78],[-.57,0,-3.73,.59,.26,-2.77],[-.57,0,-3.73,.61,.27,-2.77],[-.57,0,-3.73,.6,.27,-2.77],[-.57,0,-3.73,.61,.27,-2.77]]},l2:{frames:202,grid:[132,198],win:[790,450,4],src:[2048,1536],vid:[528,792],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.26,.01,-3.82,.91,.61,-3.25],[-.28,.01,-3.81,.9,.59,-3.28],[-.32,.02,-3.78,.88,.58,-3.33],[-.33,.02,-3.81,.88,.55,-3.38],[-.32,.02,-3.8,.89,.54,-3.44],[-.32,.02,-3.84,.89,.54,-3.46],[-.36,.02,-3.85,.87,.52,-3.46],[-.48,.03,-3.85,.8,.52,-3.44],[-.54,.03,-3.86,.7,.57,-3.39],[-.56,.04,-3.84,.63,.64,-3.36],[-.57,.02,-3.83,.65,.66,-3.36],[-.57,.01,-3.82,.63,.7,-3.36],[-.58,0,-3.77,.61,.74,-3.33],[-.57,-0,-3.66,.55,.75,-3.27],[-.55,0,-3.59,.53,.78,-3.21],[-.58,-.01,-3.54,.52,.85,-3.11],[-.57,-.01,-3.53,.53,.88,-3.03],[-.46,-0,-3.4,.49,.92,-2.94],[-.37,.02,-3.36,.42,1.04,-2.72],[-.37,-0,-3.36,.34,1.15,-2.64],[-.36,-0,-3.35,.3,1.2,-2.62],[-.38,-0,-3.33,.27,1.2,-2.61],[-.38,-.01,-3.36,.26,1.2,-2.61],[-.38,-0,-3.35,.25,1.21,-2.6],[-.39,0,-3.36,.2,1.21,-2.61],[-.41,.01,-3.39,.17,1.19,-2.65],[-.4,0,-3.4,.15,1.21,-2.63],[-.45,.01,-3.23,.21,1.34,-2.61],[-.41,.08,-3.15,.27,1.5,-2.58],[-.32,.12,-3.05,.29,1.61,-2.55],[-.31,.07,-2.88,.27,1.67,-2.46],[-.34,.02,-2.99,.29,1.68,-2.47],[-.29,.02,-2.98,.3,1.69,-2.56],[-.24,.02,-2.99,.32,1.69,-2.61],[-.23,.02,-3,.36,1.69,-2.59],[-.24,.02,-2.99,.36,1.69,-2.63],[-.23,.02,-2.99,.35,1.69,-2.64],[-.25,.02,-2.99,.34,1.68,-2.64],[-.26,.02,-2.99,.32,1.68,-2.63],[-.31,.02,-2.97,.31,1.68,-2.62],[-.41,.02,-2.97,.29,1.67,-2.6]]},l2a:{frames:107,grid:[132,126],win:[796,572,4],src:[2048,1536],vid:[528,504],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.72,.02,-3.9,-.3,1.39,-3.66],[-.71,.02,-3.91,-.28,1.4,-3.6],[-.71,.04,-3.76,-.14,1.38,-3.55],[-.7,-0,-3.73,-.09,1.27,-3.16],[-.64,0,-3.78,.05,1.09,-3.14],[-.62,-0,-3.75,.22,.9,-3.13],[-.65,.02,-3.8,.45,.74,-3.29],[-.59,.03,-3.83,.72,.58,-3.29],[-.54,.05,-3.81,.92,.59,-3.33],[-.44,.03,-3.84,.96,.68,-3.29],[-.36,.03,-3.85,.94,.72,-3.24],[-.15,.02,-3.84,.93,.73,-3.25],[-.2,.02,-3.84,.92,.7,-3.25],[-.24,.01,-3.83,.92,.67,-3.24],[-.27,.01,-3.8,.91,.63,-3.24],[-.27,.01,-3.81,.91,.62,-3.24],[-.27,.01,-3.82,.9,.63,-3.24],[-.27,.01,-3.81,.9,.63,-3.24],[-.28,.01,-3.81,.9,.62,-3.24],[-.29,.01,-3.81,.9,.62,-3.25],[-.27,.01,-3.81,.9,.62,-3.24],[-.26,.01,-3.82,.9,.61,-3.25]]},l2d:{frames:106,grid:[132,78],win:[822,786,4],src:[2048,1536],vid:[528,312],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.24,.01,-3.89,.95,.6,-3.47],[-.24,0,-3.88,.94,.58,-3.53],[-.22,-0,-3.87,.92,.56,-3.56],[-.25,-0,-3.88,.92,.59,-3.51],[-.36,-0,-3.87,.97,.55,-3.52],[-.54,-0,-3.83,1.03,.39,-3.49],[-.5,-.02,-3.82,1.03,.32,-3.41],[-.5,-.01,-3.82,1.03,.33,-3.4],[-.54,-.01,-3.81,1.03,.32,-3.41],[-.5,-.01,-3.81,1.03,.32,-3.41],[-.48,-.01,-3.81,1.03,.32,-3.38],[-.49,-.01,-3.82,1.03,.33,-3.41],[-.5,-.01,-3.81,1.03,.32,-3.38],[-.48,-.01,-3.82,1.03,.33,-3.4],[-.48,-.01,-3.82,1.03,.33,-3.41],[-.49,-.01,-3.81,1.02,.33,-3.4],[-.49,-.01,-3.82,1.02,.33,-3.38],[-.49,-.01,-3.81,1.02,.33,-3.39],[-.48,-.01,-3.81,1.02,.33,-3.38],[-.49,-.01,-3.81,1.03,.33,-3.39],[-.49,-.01,-3.81,1.03,.33,-3.39],[-.48,-.01,-3.81,1.02,.33,-3.39]]},mdies:{frames:654,grid:[104,152],win:[0,32,6],src:[640,944],vid:[624,912],f:[917.02,917.25,371.4,424.59],floor:[.009,.264,-1.456],box:[[-.36,.03,-2.47,.29,1.56,-1.82],[-.35,.03,-2.46,.31,1.51,-1.83],[-.34,.02,-2.48,.31,1.48,-1.84],[-.34,.02,-2.48,.31,1.47,-1.87],[-.34,.03,-2.45,.31,1.47,-1.83],[-.33,.03,-2.42,.31,1.45,-1.82],[-.34,.03,-2.4,.3,1.43,-1.81],[-.34,.03,-2.38,.29,1.41,-1.8],[-.34,.03,-2.37,.28,1.39,-1.77],[-.34,.03,-2.36,.27,1.37,-1.77],[-.36,.03,-2.34,.27,1.36,-1.75],[-.46,.01,-2.29,.27,1.27,-1.74],[-.48,.03,-2.26,.28,1.2,-1.82],[-.48,.03,-2.27,.28,1.19,-1.81],[-.48,.03,-2.28,.28,1.19,-1.82],[-.48,.03,-2.29,.28,1.2,-1.84],[-.48,.03,-2.3,.29,1.19,-1.87],[-.48,.03,-2.3,.29,1.19,-1.88],[-.48,.03,-2.32,.29,1.21,-1.91],[-.48,.03,-2.33,.28,1.29,-1.96],[-.48,.03,-2.35,.28,1.32,-1.99],[-.48,.03,-2.36,.28,1.33,-1.98],[-.48,.03,-2.36,.28,1.34,-1.97],[-.48,.03,-2.35,.28,1.35,-1.98],[-.48,.03,-2.35,.28,1.35,-1.98],[-.48,.03,-2.34,.28,1.34,-1.98],[-.48,.03,-2.33,.28,1.33,-1.99],[-.48,.03,-2.33,.28,1.32,-1.99],[-.48,.03,-2.34,.28,1.3,-1.99],[-.48,.03,-2.34,.29,1.26,-1.98],[-.49,.03,-2.34,.29,1.24,-1.97],[-.49,.03,-2.33,.29,1.23,-1.96],[-.49,.03,-2.32,.3,1.22,-1.95],[-.49,.03,-2.32,.33,1.22,-1.95],[-.46,.03,-2.32,.38,1.21,-1.95],[-.29,.05,-2.38,.4,1.2,-1.98],[-.18,.06,-2.35,.41,1.13,-2.01],[-.19,.01,-2.32,.35,.96,-2.02],[-.32,.03,-2.28,.32,.83,-1.88],[-.35,.02,-2.3,.32,.82,-1.87],[-.37,.02,-2.3,.33,.83,-1.87],[-.4,.02,-2.29,.33,.82,-1.86],[-.41,.02,-2.28,.34,.83,-1.86],[-.42,.02,-2.29,.33,.83,-1.86],[-.41,.02,-2.31,.34,.82,-1.89],[-.41,.02,-2.32,.33,.83,-1.95],[-.41,.02,-2.34,.33,.85,-2.02],[-.41,.02,-2.37,.33,.87,-2.08],[-.41,.03,-2.39,.33,.88,-2.11],[-.41,.02,-2.4,.33,.88,-2.12],[-.42,.02,-2.38,.33,.89,-2.12],[-.42,.02,-2.38,.33,.9,-2.11],[-.42,.02,-2.41,.33,.9,-2.1],[-.42,.02,-2.41,.33,.89,-2.1],[-.42,.02,-2.38,.33,.89,-2.1],[-.41,.02,-2.4,.33,.89,-2.1],[-.42,.02,-2.41,.34,.91,-2.09],[-.42,.02,-2.37,.34,.91,-2.1],[-.41,.02,-2.38,.33,.92,-2.11],[-.43,.03,-2.41,.33,.94,-2.13],[-.47,.03,-2.42,.33,.95,-2.16],[-.5,.03,-2.41,.33,.94,-2.15],[-.51,.02,-2.41,.33,.94,-2.15],[-.51,.03,-2.39,.33,.94,-2.16],[-.5,.02,-2.39,.33,.93,-2.17],[-.5,.02,-2.4,.33,.94,-2.17],[-.5,.02,-2.4,.33,.94,-2.17],[-.5,.02,-2.4,.33,.94,-2.17],[-.5,.02,-2.4,.33,.93,-2.17],[-.5,.02,-2.4,.33,.93,-2.16],[-.5,.02,-2.4,.33,.93,-2.16],[-.5,.02,-2.4,.33,.94,-2.15],[-.49,.02,-2.41,.33,.93,-2.16],[-.49,.02,-2.43,.33,.93,-2.16],[-.49,.02,-2.45,.33,.93,-2.19],[-.49,.02,-2.46,.33,.93,-2.19],[-.49,.02,-2.45,.33,.94,-2.19],[-.49,.02,-2.43,.33,.94,-2.19],[-.5,.02,-2.41,.33,.93,-2.19],[-.5,.02,-2.39,.33,.92,-2.18],[-.5,.02,-2.37,.33,.92,-2.17],[-.5,.02,-2.36,.33,.92,-2.16],[-.5,.02,-2.35,.33,.93,-2.16],[-.5,.02,-2.35,.33,.93,-2.16],[-.5,.02,-2.34,.33,.92,-2.15],[-.5,.02,-2.34,.33,.91,-2.13],[-.5,.02,-2.34,.34,.91,-2.1],[-.5,.02,-2.34,.34,.91,-2.09],[-.5,.02,-2.33,.34,.92,-2.08],[-.5,.02,-2.33,.34,.91,-2.07],[-.5,.02,-2.33,.34,.91,-2.06],[-.5,.02,-2.33,.33,.91,-2.07],[-.49,.02,-2.34,.33,.91,-2.11],[-.49,.02,-2.36,.34,.91,-2.15],[-.48,.02,-2.38,.33,.92,-2.17],[-.48,.02,-2.39,.33,.93,-2.18],[-.48,.02,-2.41,.33,.94,-2.18],[-.47,.02,-2.42,.33,.94,-2.19],[-.47,.02,-2.43,.34,.94,-2.19],[-.47,.02,-2.44,.34,.95,-2.19],[-.47,.02,-2.44,.34,.95,-2.19],[-.47,.02,-2.43,.34,.95,-2.19],[-.47,.02,-2.42,.34,.95,-2.19],[-.47,.02,-2.42,.34,.95,-2.19],[-.47,.02,-2.42,.34,.96,-2.19],[-.47,.02,-2.43,.34,.96,-2.19],[-.46,.02,-2.46,.34,.95,-2.19],[-.47,.03,-2.48,.34,.94,-2.19],[-.47,.02,-2.47,.34,.93,-2.2],[-.47,.01,-2.43,.34,.93,-2.2],[-.48,.01,-2.38,.34,.89,-2.16],[-.5,.01,-2.35,.34,.88,-2.11],[-.51,.01,-2.35,.34,.86,-2.05],[-.51,.01,-2.34,.34,.83,-1.99],[-.52,.01,-2.33,.34,.81,-1.93],[-.54,0,-2.34,.35,.69,-1.88],[-.65,-.02,-2.4,.4,.55,-1.82],[-.71,.01,-2.46,.35,.41,-1.77],[-.71,.01,-2.49,.16,.41,-1.78],[-.7,0,-2.49,.17,.39,-1.79],[-.71,0,-2.48,.17,.38,-1.79],[-.71,0,-2.47,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.47,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79]]},mdraw:{frames:528,grid:[104,164],win:[106,0,6],src:[784,992],vid:[624,984],f:[917.02,917.25,402.36,472.49],floor:[.0088,.1604,-1.2456],box:[[-.47,.02,-2.13,.26,1.54,-1.78],[-.47,.02,-2.13,.27,1.53,-1.78],[-.46,.02,-2.13,.27,1.52,-1.77],[-.45,.02,-2.14,.28,1.53,-1.77],[-.43,.01,-2.14,.3,1.53,-1.76],[-.41,.01,-2.16,.33,1.52,-1.76],[-.39,.01,-2.17,.35,1.52,-1.77],[-.38,.01,-2.19,.37,1.53,-1.78],[-.36,.01,-2.19,.4,1.54,-1.77],[-.31,.03,-2.2,.43,1.54,-1.77],[-.3,.02,-2.24,.42,1.53,-1.8],[-.33,.02,-2.26,.36,1.53,-1.83],[-.37,.02,-2.28,.31,1.54,-1.85],[-.41,.02,-2.29,.29,1.54,-1.87],[-.44,.02,-2.29,.28,1.56,-1.88],[-.4,.03,-2.27,.31,1.55,-1.85],[-.34,.04,-2.24,.37,1.55,-1.8],[-.3,.06,-2.24,.4,1.54,-1.79],[-.32,.05,-2.24,.39,1.53,-1.81],[-.36,.05,-2.25,.37,1.51,-1.82],[-.35,.06,-2.25,.36,1.49,-1.82],[-.34,.05,-2.26,.36,1.48,-1.82],[-.34,.05,-2.27,.36,1.49,-1.83],[-.34,.05,-2.27,.36,1.49,-1.83],[-.35,.05,-2.27,.36,1.49,-1.83],[-.34,.05,-2.26,.37,1.49,-1.82],[-.33,.05,-2.26,.38,1.49,-1.82],[-.33,.05,-2.26,.38,1.49,-1.83],[-.33,.05,-2.27,.36,1.5,-1.83],[-.33,.05,-2.27,.36,1.5,-1.83],[-.34,.05,-2.27,.36,1.5,-1.83],[-.33,.05,-2.27,.36,1.5,-1.83],[-.33,.05,-2.27,.36,1.5,-1.83],[-.34,.05,-2.27,.35,1.5,-1.83],[-.34,.05,-2.27,.35,1.49,-1.83],[-.34,.05,-2.27,.34,1.49,-1.83],[-.34,.05,-2.27,.34,1.5,-1.84],[-.34,.05,-2.27,.34,1.5,-1.84],[-.34,.05,-2.27,.34,1.5,-1.84],[-.34,.05,-2.26,.35,1.49,-1.84],[-.34,.05,-2.27,.35,1.5,-1.84],[-.34,.05,-2.27,.35,1.51,-1.84],[-.34,.05,-2.27,.34,1.51,-1.84],[-.33,.05,-2.27,.34,1.51,-1.84],[-.27,.05,-2.26,.34,1.5,-1.85],[-.37,.05,-2.23,.3,1.5,-1.86],[-.34,.05,-2.22,.25,1.51,-1.79],[-.29,.04,-2.27,.25,1.5,-1.51],[-.36,.03,-2.32,.26,1.47,-1.58],[-.37,.03,-2.37,.25,1.46,-1.51],[-.38,.04,-2.28,.23,1.46,-1.48],[-.39,.04,-2.28,.22,1.46,-1.48],[-.38,.04,-2.31,.23,1.47,-1.47],[-.38,.03,-2.31,.23,1.47,-1.47],[-.37,.04,-2.31,.23,1.47,-1.47],[-.37,.03,-2.31,.23,1.47,-1.47],[-.36,.03,-2.31,.23,1.47,-1.47],[-.36,.04,-2.31,.23,1.47,-1.47],[-.36,.03,-2.31,.23,1.47,-1.47],[-.36,.03,-2.29,.23,1.47,-1.49],[-.36,.03,-2.35,.24,1.46,-1.52],[-.35,.03,-2.37,.24,1.48,-1.75],[-.35,.04,-2.37,.24,1.51,-1.79],[-.36,.04,-2.32,.24,1.53,-1.82],[-.34,.05,-2.3,.25,1.55,-1.85],[-.32,.05,-2.27,.26,1.57,-1.87],[-.29,.06,-2.24,.28,1.6,-1.84],[-.22,.07,-2.2,.36,1.63,-1.78],[-.18,.06,-2.07,.42,1.64,-1.7],[-.18,.05,-1.97,.4,1.65,-1.65],[-.2,.03,-1.97,.37,1.65,-1.64],[-.25,.03,-1.99,.3,1.65,-1.66],[-.31,.03,-2.02,.24,1.63,-1.69],[-.37,.04,-2.02,.23,1.64,-1.69],[-.39,.04,-2.02,.23,1.64,-1.61],[-.39,.04,-2.05,.2,1.64,-1.6],[-.38,.02,-2.11,.18,1.63,-1.61],[-.33,.02,-2.12,.22,1.64,-1.7],[-.28,.01,-2.12,.26,1.64,-1.82],[-.24,.01,-2.15,.3,1.64,-1.82],[-.21,.01,-2.16,.35,1.63,-1.87],[-.18,.02,-2.17,.39,1.64,-1.87],[-.18,.02,-2.17,.41,1.64,-1.88],[-.17,.02,-2.17,.41,1.64,-1.86],[-.17,.01,-2.17,.4,1.64,-1.86],[-.17,.01,-2.17,.39,1.64,-1.89],[-.17,.01,-2.16,.4,1.64,-1.89],[-.18,.01,-2.16,.42,1.64,-1.87],[-.17,.01,-2.15,.41,1.64,-1.87],[-.2,.02,-2.16,.39,1.64,-1.89],[-.24,.02,-2.17,.36,1.63,-1.89],[-.25,.02,-2.16,.32,1.63,-1.87],[-.26,.02,-2.15,.3,1.63,-1.86],[-.31,.02,-2.14,.29,1.63,-1.85],[-.36,.02,-2.13,.27,1.63,-1.84],[-.39,.02,-2.09,.25,1.62,-1.81],[-.42,.03,-2.04,.22,1.62,-1.78],[-.41,.02,-2.04,.22,1.63,-1.78],[-.36,.01,-2.09,.26,1.63,-1.77],[-.29,.01,-2.08,.34,1.64,-1.76],[-.17,.01,-2.07,.39,1.64,-1.75],[-.14,.03,-2.06,.43,1.65,-1.74],[-.13,.02,-2.07,.48,1.64,-1.79],[-.18,.03,-2.08,.48,1.63,-1.82],[-.18,.02,-2.15,.49,1.62,-1.78],[-.23,.03,-2.13,.46,1.61,-1.75]]},mfast:{frames:98,grid:[150,138],win:[0,392,4],src:[640,944],vid:[600,552],f:[917.02,917.25,371.4,424.59],floor:[.009,.264,-1.456],box:[[-.49,.02,-2.34,.33,.87,-2.1],[-.51,.02,-2.33,.33,.85,-2.04],[-.51,.02,-2.32,.33,.83,-1.97],[-.52,.02,-2.31,.33,.8,-1.9],[-.54,.01,-2.34,.34,.67,-1.85],[-.65,-0,-2.38,.39,.52,-1.78],[-.71,.02,-2.47,.3,.4,-1.76],[-.7,.01,-2.48,.13,.41,-1.78],[-.7,.01,-2.47,.16,.39,-1.79],[-.7,.01,-2.46,.16,.39,-1.78],[-.7,.01,-2.46,.16,.39,-1.78],[-.7,.01,-2.46,.16,.39,-1.78],[-.7,.01,-2.46,.16,.38,-1.78],[-.7,.01,-2.47,.16,.38,-1.78],[-.7,.01,-2.47,.16,.38,-1.78],[-.7,.01,-2.47,.16,.38,-1.78],[-.7,.01,-2.46,.16,.38,-1.78],[-.7,.01,-2.46,.16,.38,-1.78],[-.7,.01,-2.46,.16,.38,-1.78],[-.7,.01,-2.47,.16,.38,-1.78]]},mhello:{frames:539,grid:[128,168],win:[0,0,6],src:[768,1008],vid:[768,1008],f:[917.02,917.25,394.62,481.2],floor:[.0117,.1563,-1.253],box:[[-.75,-.04,-2.05,-.57,.21,-1.76],[-.76,-.03,-1.87,-.49,.23,-1.77],[-.75,-.01,-1.99,-.48,1.13,-1.77],[-.71,0,-2.03,-.37,1.58,-1.6],[-.7,.01,-2.2,-.28,1.65,-1.62],[-.68,.02,-2.26,-.12,1.6,-1.64],[-.6,.01,-2.25,-.05,1.6,-1.71],[-.49,.01,-2.25,.05,1.63,-1.83],[-.46,.01,-2.35,.26,1.65,-1.85],[-.42,.05,-2.25,.37,1.64,-1.87],[-.39,.06,-2.16,.33,1.64,-1.84],[-.35,.07,-2.08,.2,1.65,-1.77],[-.31,.08,-2.11,.19,1.65,-1.61],[-.28,.06,-2.02,.27,1.65,-1.5],[-.25,.05,-1.9,.36,1.64,-1.54],[-.21,.05,-1.93,.41,1.65,-1.66],[-.15,.05,-1.95,.53,1.65,-1.64],[-.12,.03,-2.06,.54,1.65,-1.63],[-.12,.03,-2.01,.48,1.65,-1.56],[-.13,.02,-2.08,.45,1.64,-1.69],[-.19,.02,-2.09,.4,1.64,-1.66],[-.27,.02,-2.1,.36,1.62,-1.73],[-.35,.02,-2.12,.34,1.62,-1.78],[-.39,.03,-2.12,.31,1.64,-1.81],[-.4,.02,-2.13,.29,1.63,-1.82],[-.37,.02,-2.1,.29,1.64,-1.82],[-.32,.02,-2.09,.29,1.64,-1.79],[-.27,.02,-2.07,.34,1.64,-1.76],[-.26,.02,-2.07,.38,1.65,-1.72],[-.27,.02,-2.06,.37,1.65,-1.7],[-.28,.02,-2.07,.31,1.65,-1.7],[-.3,.02,-2.07,.29,1.64,-1.71],[-.32,.02,-2.07,.28,1.65,-1.74],[-.33,.02,-2.08,.3,1.65,-1.76],[-.33,.02,-2.08,.33,1.65,-1.78],[-.31,.02,-2.08,.33,1.65,-1.79],[-.3,.02,-2.08,.32,1.66,-1.78],[-.3,.02,-2.08,.3,1.65,-1.77],[-.3,.01,-2.08,.3,1.63,-1.74],[-.32,.01,-2.07,.31,1.61,-1.7],[-.34,.01,-2.08,.31,1.59,-1.68],[-.36,.01,-2.1,.3,1.57,-1.66],[-.35,.01,-2.11,.3,1.56,-1.66],[-.33,.01,-2.08,.3,1.61,-1.72],[-.32,.02,-2.09,.3,1.65,-1.8],[-.29,.02,-2.09,.31,1.64,-1.78],[-.24,.02,-2.09,.37,1.63,-1.77],[-.18,.02,-2.06,.46,1.64,-1.75],[-.12,.03,-1.99,.53,1.65,-1.72],[-.14,.02,-1.94,.53,1.64,-1.68],[-.21,.04,-1.93,.45,1.64,-1.65],[-.26,.04,-1.92,.36,1.63,-1.64],[-.32,.04,-1.91,.29,1.65,-1.64],[-.37,.04,-1.92,.28,1.63,-1.61],[-.42,.04,-1.9,.24,1.63,-1.59],[-.46,.05,-1.95,.16,1.62,-1.6],[-.56,.05,-2.04,.13,1.62,-1.61],[-.56,.04,-2.09,.14,1.61,-1.61],[-.46,.03,-2.12,.15,1.6,-1.64],[-.37,.03,-2.13,.19,1.6,-1.67],[-.37,.03,-2.14,.2,1.62,-1.69],[-.4,.03,-2.14,.18,1.63,-1.7],[-.44,.03,-2.13,.15,1.64,-1.7],[-.47,.03,-2.11,.13,1.64,-1.68],[-.45,.04,-2.09,.12,1.64,-1.63],[-.4,.03,-2.06,.13,1.64,-1.63],[-.37,.03,-2.06,.15,1.64,-1.6],[-.33,.03,-2.09,.17,1.65,-1.63],[-.31,.03,-2.1,.19,1.65,-1.67],[-.35,.03,-2.11,.2,1.65,-1.75],[-.38,.04,-2.11,.21,1.65,-1.76],[-.37,.04,-2.11,.2,1.65,-1.76],[-.37,.04,-2.11,.17,1.64,-1.71],[-.4,.04,-2.09,.17,1.63,-1.68],[-.44,.04,-2.09,.16,1.63,-1.66],[-.47,.04,-2.09,.15,1.62,-1.64],[-.46,.04,-2.09,.13,1.63,-1.65],[-.42,.04,-2.09,.15,1.64,-1.67],[-.39,.04,-2.09,.18,1.65,-1.71],[-.39,.04,-2.1,.21,1.65,-1.76],[-.38,.04,-2.11,.24,1.64,-1.78],[-.37,.04,-2.11,.25,1.64,-1.78],[-.34,.04,-2.11,.25,1.64,-1.78],[-.3,.04,-2.11,.24,1.65,-1.73],[-.33,.04,-2.1,.21,1.65,-1.71],[-.43,.04,-2.08,.2,1.65,-1.74],[-.46,.04,-2.07,.25,1.6,-1.73],[-.42,.03,-2.08,.32,1.57,-1.71],[-.41,.01,-2.1,.31,1.59,-1.73],[-.44,.01,-2.09,.26,1.59,-1.73],[-.47,.01,-2.09,.24,1.59,-1.72],[-.48,.01,-2.09,.23,1.6,-1.73],[-.49,.01,-2.09,.23,1.6,-1.73],[-.48,.01,-2.09,.23,1.61,-1.74],[-.48,.01,-2.09,.23,1.62,-1.75],[-.48,.01,-2.09,.24,1.62,-1.75],[-.49,.01,-2.09,.24,1.61,-1.76],[-.48,.01,-2.09,.26,1.57,-1.75],[-.48,.01,-2.09,.25,1.54,-1.73],[-.48,.01,-2.1,.24,1.55,-1.73],[-.48,.01,-2.1,.23,1.55,-1.73],[-.48,.01,-2.11,.23,1.56,-1.73],[-.48,.01,-2.11,.23,1.56,-1.73],[-.49,.01,-2.11,.23,1.56,-1.73],[-.49,.01,-2.11,.22,1.56,-1.74],[-.49,.01,-2.12,.22,1.56,-1.74],[-.49,.01,-2.12,.22,1.56,-1.74],[-.49,.01,-2.12,.22,1.56,-1.74]]},mmad:{frames:327,grid:[116,152],win:[40,160,6],src:[736,1072],vid:[696,912],f:[917.02,917.25,371.4,553.06],floor:[.007,.1829,-1.2665],box:[[-.45,-0,-2.36,.23,1.53,-2.01],[-.43,0,-2.4,.25,1.5,-2.01],[-.4,.04,-2.48,.27,1.49,-2.05],[-.43,.01,-2.54,.24,1.47,-2.11],[-.45,.02,-2.62,.28,1.41,-2.14],[-.4,.02,-2.66,.33,1.43,-2.17],[-.34,.03,-2.67,.35,1.43,-2.15],[-.31,.03,-2.62,.37,1.41,-2.12],[-.29,.03,-2.61,.38,1.44,-2.14],[-.29,.03,-2.6,.37,1.49,-2.19],[-.31,.03,-2.6,.36,1.49,-2.2],[-.32,.03,-2.6,.35,1.48,-2.19],[-.33,.03,-2.6,.34,1.48,-2.18],[-.32,.02,-2.57,.33,1.5,-2.16],[-.33,.02,-2.53,.33,1.51,-2.14],[-.36,.03,-2.47,.32,1.5,-2.13],[-.37,.03,-2.48,.32,1.48,-2.15],[-.36,.03,-2.48,.32,1.48,-2.14],[-.35,.02,-2.47,.32,1.46,-2.13],[-.35,.02,-2.44,.31,1.44,-2.1],[-.37,.03,-2.4,.31,1.39,-2.07],[-.44,.02,-2.36,.3,1.31,-2.01],[-.52,-0,-2.37,.3,1.17,-1.95],[-.48,-.01,-2.31,.29,1.12,-1.9],[-.4,.02,-2.25,.29,1.12,-1.83],[-.4,.02,-2.23,.29,1.13,-1.81],[-.42,.02,-2.23,.29,1.1,-1.87],[-.44,.02,-2.23,.3,1.07,-1.89],[-.45,.02,-2.27,.3,1.04,-1.94],[-.46,.02,-2.31,.3,1.02,-1.99],[-.48,.02,-2.36,.31,1,-2],[-.47,.02,-2.4,.31,.99,-1.99],[-.45,.02,-2.39,.31,1,-1.94],[-.43,.02,-2.33,.31,.99,-1.89],[-.42,.02,-2.27,.31,.99,-1.83],[-.42,.02,-2.23,.3,.98,-1.76],[-.42,.02,-2.21,.3,.97,-1.72],[-.44,.03,-2.24,.32,1,-1.69],[-.44,.03,-2.25,.31,1.01,-1.67],[-.44,.06,-2.36,.26,1.01,-1.66],[-.43,.05,-2.22,.13,1.01,-1.66],[-.38,.04,-2.19,.11,1,-1.66],[-.31,.02,-2.21,.15,.98,-1.68],[-.29,.02,-2.24,.18,.96,-1.69],[-.36,.02,-2.44,.2,.95,-1.73],[-.37,.02,-2.45,.2,.92,-1.81],[-.38,.01,-2.48,.2,.89,-1.92],[-.39,.01,-2.51,.19,.87,-2.01],[-.35,.02,-2.54,.2,.89,-2.09],[-.3,.02,-2.56,.23,.89,-2.15],[-.3,.02,-2.56,.29,.88,-2.18],[-.24,.04,-2.55,.36,.86,-2.18],[-.21,.03,-2.43,.41,.8,-2.17],[-.19,-.03,-2.35,.41,.69,-2.02],[-.15,-.02,-2.4,.47,.55,-1.86],[-.09,-.02,-2.43,.67,.43,-1.78],[-.02,.02,-2.44,.76,.42,-1.68],[-0,.02,-2.43,.75,.43,-1.66],[-.03,-0,-2.39,.75,.42,-1.69],[-.03,-.01,-2.37,.74,.4,-1.75],[-.07,-.01,-2.35,.71,.4,-1.76],[-.03,-.01,-2.34,.71,.4,-1.76],[-.01,-0,-2.34,.73,.4,-1.76],[-.01,-0,-2.35,.73,.4,-1.76],[-.01,-0,-2.34,.73,.4,-1.76],[-.01,-0,-2.34,.73,.4,-1.76]]},msad:{frames:248,grid:[124,168],win:[56,0,6],src:[800,1024],vid:[744,1008],f:[917.02,917.25,402.36,502.97],floor:[.0094,.195,-1.3147],box:[[-.44,.02,-2.21,.35,1.55,-1.92],[-.41,.02,-2.27,.33,1.54,-1.9],[-.39,.02,-2.21,.36,1.51,-1.67],[-.26,.04,-2.24,.44,1.57,-1.57],[-.14,.05,-2.2,.49,1.6,-1.58],[-.13,.04,-2.19,.49,1.59,-1.59],[-.2,.03,-2.16,.46,1.58,-1.61],[-.27,.02,-2.19,.43,1.56,-1.85],[-.32,.03,-2.14,.39,1.57,-1.81],[-.32,.02,-2.18,.35,1.56,-1.55],[-.3,.02,-2.13,.31,1.56,-1.25],[-.33,.01,-2.12,.32,1.56,-1.28],[-.33,.01,-2.13,.32,1.57,-1.28],[-.32,.01,-2.13,.32,1.58,-1.3],[-.31,.01,-2.14,.32,1.57,-1.33],[-.31,.01,-2.14,.33,1.56,-1.29],[-.31,.01,-2.14,.33,1.56,-1.29],[-.31,.01,-2.14,.33,1.56,-1.29],[-.31,.01,-2.14,.33,1.56,-1.29],[-.31,.01,-2.14,.33,1.57,-1.45],[-.3,.01,-2.14,.33,1.56,-1.5],[-.3,.01,-2.14,.32,1.56,-1.48],[-.31,.01,-2.15,.32,1.57,-1.51],[-.31,.01,-2.14,.31,1.62,-1.73],[-.32,.02,-2.14,.31,1.63,-1.83],[-.31,.02,-2.14,.31,1.61,-1.85],[-.27,.02,-2.15,.34,1.61,-1.86],[-.22,.02,-2.17,.43,1.63,-1.88],[-.14,.03,-2.15,.49,1.66,-1.93],[-.1,.02,-2.14,.51,1.67,-1.95],[-.13,.02,-2.15,.49,1.67,-1.94],[-.17,.02,-2.13,.45,1.66,-1.9],[-.21,.03,-2.11,.42,1.64,-1.85],[-.19,.03,-2.1,.41,1.65,-1.81],[-.17,.03,-2.09,.44,1.64,-1.79],[-.1,.04,-2.07,.5,1.66,-1.72],[-.09,.04,-2.06,.54,1.66,-1.68],[-.04,.04,-2.06,.55,1.66,-1.66],[-.04,.06,-2.06,.54,1.66,-1.68],[-.04,.04,-2.06,.52,1.66,-1.7],[-.04,.04,-2.07,.48,1.66,-1.72],[-.1,.04,-2.08,.44,1.65,-1.74],[-.15,.03,-2.09,.39,1.65,-1.8],[-.22,.03,-2.11,.35,1.64,-1.83],[-.26,.02,-2.13,.29,1.65,-1.81],[-.27,.03,-2.15,.27,1.66,-1.8],[-.28,.05,-2.17,.23,1.67,-1.81],[-.29,.05,-2.16,.19,1.65,-1.78],[-.3,.05,-2.03,.14,1.65,-1.71],[-.41,.05,-2.06,.06,1.6,-1.61]]},v:{frames:51,grid:[126,204],win:[790,552,4],src:[2048,1536],vid:[504,816],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.71,.17,-3.92,-.23,1.41,-3.63],[-.69,.14,-3.93,-.19,1.37,-3.61],[-.62,.16,-3.84,-.03,1.44,-3.45],[-.55,.21,-3.71,.08,1.45,-3.1],[-.4,.05,-3.48,.39,1.31,-2.88],[-.38,-0,-3.27,.55,1.01,-2.32],[-.41,0,-2.89,.48,.73,-2.17],[-.24,.04,-3.24,.38,.59,-2.1],[-.23,.03,-3.14,.35,.65,-1.85],[-.23,.04,-2.56,.39,.71,-1.84],[-.24,0,-2.85,.49,.71,-1.79]]},vd:{frames:63,grid:[138,114],win:[814,896,4],src:[2048,1536],vid:[552,456],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.24,-0,-2.74,.49,.71,-1.8],[-.25,0,-2.72,.45,.69,-2.08],[-.29,.03,-2.71,.41,.65,-2.1],[-.3,.04,-2.82,.44,.58,-2.12],[-.35,.02,-2.92,.43,.57,-2.1],[-.37,.03,-3.21,.4,.57,-2.05],[-.37,.02,-3.27,.45,.43,-1.98],[-.36,.02,-3.11,.4,.44,-1.95],[-.32,.01,-3.06,.43,.38,-2.01],[-.28,.01,-3.02,.43,.36,-2.04],[-.28,.01,-3.01,.43,.35,-2.05],[-.29,.01,-3.03,.42,.35,-2.05],[-.29,.01,-3.07,.43,.35,-2.05]]},vx:{frames:138,grid:[126,216],win:[842,494,4],src:[2048,1536],vid:[504,864],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.18,.01,-3.25,.62,.58,-1.74],[-.19,0,-3.22,.61,.59,-1.84],[-.19,0,-3.22,.62,.62,-1.89],[-.19,-0,-3.17,.62,.63,-1.89],[-.19,-0,-3.21,.62,.6,-1.87],[-.19,-0,-3.22,.62,.59,-1.86],[-.19,-0,-3.22,.62,.59,-1.85],[-.19,-0,-3.21,.62,.59,-1.84],[-.19,-0,-3.2,.62,.59,-1.87],[-.19,-0,-3.16,.62,.59,-1.9],[-.19,0,-3.11,.61,.61,-2.05],[-.19,0,-3.11,.61,.62,-2.1],[-.24,.02,-2.8,.59,.68,-2.11],[-.27,.03,-2.88,.61,.72,-2.13],[-.27,.02,-2.97,.56,.78,-2.36],[-.25,-0,-3.11,.58,.79,-2.54],[-.23,-.01,-3.13,.47,.86,-2.54],[-.27,-.01,-3.03,.48,.9,-2.47],[-.34,-.01,-3.02,.34,.92,-2.45],[-.19,-.01,-2.97,.34,.95,-2.47],[-.16,-.01,-2.95,.42,.98,-2.5],[-.12,.01,-2.99,.55,1,-2.53],[-.1,.04,-3.07,.61,1.13,-2.52],[-.08,.03,-3.11,.66,1.26,-2.65],[-.07,.06,-3.11,.6,1.39,-2.69],[-.11,.04,-3.11,.46,1.51,-2.66],[-.18,.04,-3.22,.4,1.58,-2.7],[-.26,.06,-3.33,.35,1.59,-2.85]]},sintro:{frames:1437,grid:[104,168],win:[672,368,6],src:[2048,1536],vid:[624,1008],lo:1.5,f:[978.15,978.4,1019.67,781.96],floor:[.0632,.2071,-1.533],box:[[.16,.28,-4.14,.56,1.65,-3.77],[.14,.23,-4.11,.53,1.63,-3.69],[.06,.25,-4.11,.48,1.58,-3.61],[-.04,.25,-3.89,.45,1.59,-3.47],[-.07,.12,-3.85,.47,1.63,-3.27],[-.1,.07,-3.66,.45,1.58,-2.98],[-.12,.06,-3.33,.37,1.59,-2.71],[-.16,.06,-3.04,.32,1.6,-2.47],[-.21,.1,-2.64,.32,1.55,-2.32],[-.18,.09,-2.54,.39,1.59,-2.16],[-.12,.04,-2.48,.42,1.57,-2.02],[-.07,.06,-2.42,.41,1.55,-1.93],[-.07,.05,-2.44,.4,1.56,-1.92],[-.12,.05,-2.47,.38,1.55,-1.99],[-.18,.08,-2.5,.36,1.56,-2.07],[-.18,.07,-2.57,.34,1.57,-2.13],[-.16,.06,-2.69,.37,1.58,-2.18],[-.13,.06,-2.88,.42,1.58,-2.25],[-.13,.08,-2.85,.46,1.59,-2.31],[-.16,.07,-2.93,.46,1.6,-2.37],[-.19,.05,-3.03,.43,1.59,-2.43],[-.2,.04,-3.05,.36,1.6,-2.48],[-.21,.05,-3.02,.3,1.62,-2.52],[-.24,.04,-3.14,.26,1.62,-2.56],[-.25,.04,-3.13,.26,1.62,-2.57],[-.25,.04,-3.11,.26,1.62,-2.57],[-.25,.04,-3.05,.27,1.61,-2.57],[-.24,.04,-3.04,.28,1.61,-2.55],[-.25,.03,-3.11,.28,1.61,-2.56],[-.27,.03,-3.13,.28,1.61,-2.52],[-.33,.04,-3.12,.25,1.63,-2.58],[-.33,.04,-3.2,.22,1.63,-2.66],[-.35,.05,-3.2,.19,1.63,-2.67],[-.34,.05,-3.23,.2,1.64,-2.67],[-.32,.03,-3.24,.25,1.63,-2.65],[-.28,.04,-3.17,.3,1.64,-2.62],[-.23,.05,-3.05,.35,1.64,-2.55],[-.22,.07,-3.03,.37,1.62,-2.48],[-.25,.06,-3.04,.35,1.62,-2.42],[-.33,.04,-3.03,.28,1.65,-2.41],[-.34,.07,-2.84,.23,1.65,-2.38],[-.35,.06,-2.95,.21,1.63,-2.34],[-.32,.05,-2.95,.21,1.6,-2.27],[-.26,.05,-2.94,.21,1.52,-2.2],[-.26,.06,-2.87,.24,1.49,-2.2],[-.28,.05,-2.9,.28,1.54,-2.24],[-.25,.06,-2.95,.33,1.59,-2.31],[-.23,.05,-2.94,.4,1.62,-2.38],[-.21,.05,-2.99,.45,1.62,-2.44],[-.2,.05,-2.99,.47,1.62,-2.48],[-.18,.05,-3.1,.46,1.62,-2.52],[-.17,.06,-3.1,.42,1.64,-2.56],[-.19,.04,-3.15,.38,1.64,-2.6],[-.24,.04,-3.18,.33,1.65,-2.64],[-.29,.03,-3.15,.28,1.65,-2.68],[-.32,.04,-3.23,.24,1.66,-2.7],[-.35,.04,-3.22,.22,1.66,-2.7],[-.34,.05,-3.22,.2,1.65,-2.71],[-.33,.05,-3.27,.2,1.66,-2.72],[-.33,.03,-3.26,.23,1.65,-2.7],[-.31,.05,-3.12,.26,1.65,-2.68],[-.26,.03,-3.2,.3,1.64,-2.65],[-.19,.04,-3.19,.35,1.63,-2.61],[-.13,.04,-3.15,.43,1.63,-2.56],[-.07,.04,-3.11,.5,1.64,-2.53],[-.06,.05,-3.04,.53,1.64,-2.49],[-.06,.04,-3.06,.52,1.63,-2.46],[-.11,.03,-3.11,.46,1.64,-2.45],[-.13,.04,-3.09,.41,1.64,-2.46],[-.17,.04,-3.06,.38,1.63,-2.49],[-.19,.07,-3,.36,1.65,-2.43],[-.18,.03,-3.03,.38,1.64,-2.41],[-.15,.05,-2.93,.41,1.63,-2.37],[-.12,.05,-2.98,.46,1.63,-2.31],[-.06,.04,-2.92,.49,1.62,-2.24],[-.03,.03,-2.89,.51,1.62,-2.2],[0,.04,-2.88,.5,1.63,-2.18],[0,.05,-2.77,.51,1.62,-2.19],[-.02,.05,-2.82,.5,1.62,-2.21],[-.05,.04,-2.88,.45,1.63,-2.24],[-.1,.04,-2.94,.42,1.64,-2.3],[-.17,.04,-2.88,.4,1.65,-2.34],[-.17,.03,-2.98,.38,1.64,-2.37],[-.18,.04,-2.9,.38,1.63,-2.4],[-.15,.04,-2.86,.38,1.65,-2.4],[-.14,.04,-2.92,.36,1.65,-2.38],[-.16,.04,-2.95,.35,1.62,-2.31],[-.15,.05,-2.92,.34,1.61,-2.34],[-.13,.06,-2.86,.34,1.61,-2.32],[-.1,.05,-2.84,.36,1.6,-2.28],[-.04,.03,-2.98,.39,1.62,-2.22],[-0,.05,-2.82,.41,1.66,-2.17],[.02,.02,-2.94,.44,1.68,-2.13],[.03,.04,-2.85,.48,1.62,-2.09],[.05,.04,-2.81,.49,1.53,-2],[.04,.03,-2.9,.48,1.52,-2.04],[.01,.03,-2.91,.48,1.54,-2.13],[-.02,.04,-2.75,.43,1.59,-2.18],[-.06,.04,-2.75,.39,1.63,-2.23],[-.1,.06,-2.73,.37,1.63,-2.26],[-.11,.06,-2.69,.36,1.64,-2.27],[-.09,.05,-2.69,.39,1.64,-2.26],[-.06,.04,-2.75,.42,1.64,-2.25],[-.02,.04,-2.8,.44,1.65,-2.23],[-0,.04,-2.72,.47,1.65,-2.23],[.04,.05,-2.72,.49,1.64,-2.21],[.06,.03,-2.81,.49,1.65,-2.2],[.06,.03,-2.77,.49,1.65,-2.2],[.06,.03,-2.78,.5,1.65,-2.2],[.07,.02,-2.86,.5,1.65,-2.2],[.07,.03,-2.85,.5,1.67,-2.19],[.07,.03,-2.83,.5,1.68,-2.18],[.04,.03,-2.79,.5,1.67,-2.19],[.03,.03,-2.8,.5,1.66,-2.19],[.03,.03,-2.78,.5,1.65,-2.19],[.02,.03,-2.77,.5,1.65,-2.19],[-.02,.04,-2.73,.46,1.65,-2.21],[-.13,.03,-2.84,.42,1.66,-2.24],[-.15,.05,-2.73,.38,1.67,-2.27],[-.16,.04,-2.84,.34,1.65,-2.3],[-.17,.06,-2.75,.32,1.65,-2.31],[-.17,.04,-2.78,.32,1.64,-2.32],[-.18,.04,-2.83,.32,1.64,-2.33],[-.18,.04,-2.8,.32,1.63,-2.34],[-.18,.04,-2.84,.32,1.63,-2.34],[-.17,.04,-2.85,.32,1.63,-2.34],[-.19,.05,-2.84,.32,1.62,-2.34],[-.2,.04,-2.89,.32,1.63,-2.35],[-.19,.04,-2.85,.32,1.63,-2.35],[-.2,.04,-2.79,.32,1.63,-2.35],[-.2,.05,-2.78,.32,1.63,-2.35],[-.19,.04,-2.79,.32,1.63,-2.35],[-.19,.04,-2.87,.32,1.63,-2.35],[-.19,.04,-2.79,.32,1.63,-2.35],[-.18,.04,-2.85,.32,1.63,-2.35],[-.18,.04,-2.8,.32,1.63,-2.35],[-.18,.04,-2.78,.32,1.63,-2.35],[-.19,.05,-2.77,.32,1.63,-2.35],[-.19,.04,-2.81,.32,1.63,-2.35],[-.18,.04,-2.79,.33,1.63,-2.35],[-.18,.04,-2.78,.33,1.63,-2.34],[-.17,.05,-2.77,.33,1.64,-2.34],[-.17,.04,-2.85,.33,1.64,-2.29],[-.17,.05,-2.78,.32,1.64,-2.19],[-.17,.05,-2.76,.32,1.64,-2.24],[-.16,.05,-2.68,.33,1.64,-2.27],[-.16,.05,-2.78,.4,1.64,-2.36],[-.17,.03,-2.88,.41,1.64,-2.37],[-.19,.04,-2.82,.38,1.64,-2.37],[-.18,.05,-2.8,.41,1.64,-2.37],[-.18,.05,-2.78,.43,1.64,-2.32],[-.15,.05,-2.79,.43,1.64,-2.28],[-.12,.05,-2.81,.45,1.64,-2.22],[-.1,.06,-2.73,.48,1.63,-2.15],[-.09,.05,-2.84,.47,1.6,-2.17],[-.09,.05,-2.76,.39,1.55,-2.14],[-.1,.05,-2.68,.38,1.56,-2.19],[-.09,.06,-2.62,.39,1.62,-2.19],[-.1,.06,-2.68,.4,1.64,-2.25],[-.11,.05,-2.8,.42,1.65,-2.29],[-.13,.04,-2.86,.42,1.65,-2.34],[-.13,.04,-2.85,.41,1.64,-2.35],[-.13,.04,-2.85,.41,1.63,-2.34],[-.12,.05,-2.8,.42,1.63,-2.32],[-.09,.06,-2.78,.44,1.63,-2.3],[-.05,.05,-2.79,.46,1.63,-2.26],[-.03,.05,-2.79,.48,1.63,-2.25],[-.02,.04,-2.79,.49,1.63,-2.22],[-0,.04,-2.77,.49,1.63,-2.16],[-.01,.03,-2.88,.48,1.61,-2.02],[-.02,.04,-2.78,.47,1.62,-1.99],[-.06,.06,-2.7,.41,1.67,-1.96],[-.05,.05,-2.79,.35,1.74,-2.05],[-.07,.05,-2.76,.3,1.79,-2.08],[-.1,.05,-2.77,.29,1.76,-2.09],[-.43,.01,-3.33,.29,1.52,-2.19],[-.31,.02,-2.78,.32,1.49,-2.17],[-.3,.02,-2.7,.36,1.55,-2.17],[-.33,.02,-2.67,.38,1.61,-2.16],[-.31,.02,-2.9,.42,1.63,-2.17],[-.31,.02,-2.73,.47,1.66,-2.17],[-.31,.02,-2.69,.46,1.67,-2.17],[-.31,.02,-2.63,.44,1.67,-2.17],[-.31,.03,-2.63,.38,1.66,-2.17],[-.31,.03,-2.6,.34,1.64,-2.17],[-.31,.02,-2.59,.35,1.64,-2.17],[-.31,.02,-2.61,.37,1.64,-2.16],[-.31,.02,-2.7,.38,1.64,-2.14],[-.31,.02,-2.68,.39,1.63,-2.14],[-.31,.02,-2.75,.39,1.64,-2.15],[-.31,.02,-2.72,.37,1.65,-2.17],[-.31,.02,-2.78,.36,1.65,-2.17],[-.32,.02,-2.76,.32,1.65,-2.16],[-.34,.03,-2.8,.28,1.65,-2.17],[-.35,.03,-2.85,.27,1.66,-2.17],[-.35,.02,-2.87,.28,1.65,-2.17],[-.35,.02,-2.88,.29,1.64,-2.16],[-.34,.02,-2.77,.31,1.64,-2.17],[-.33,.02,-2.82,.33,1.65,-2.17],[-.32,.02,-2.7,.34,1.65,-2.17],[-.31,.02,-2.81,.35,1.66,-2.17],[-.31,.02,-2.79,.35,1.66,-2.17],[-.32,.02,-2.83,.34,1.65,-2.17],[-.32,.02,-2.8,.33,1.65,-2.16],[-.32,.02,-2.76,.31,1.65,-2.17],[-.32,.02,-2.82,.3,1.65,-2.17],[-.32,.02,-2.85,.3,1.66,-2.17],[-.32,.02,-2.87,.31,1.66,-2.17],[-.32,.03,-2.85,.29,1.66,-2.17],[-.32,.03,-2.77,.28,1.67,-2.16],[-.32,.02,-2.8,.31,1.67,-2.16],[-.32,.02,-2.87,.35,1.68,-2.16],[-.33,.02,-2.86,.38,1.67,-2.16],[-.33,.02,-2.9,.39,1.67,-2.16],[-.33,.01,-2.92,.38,1.67,-2.16],[-.33,.01,-2.99,.36,1.67,-2.16],[-.33,.01,-2.99,.34,1.66,-2.16],[-.33,.01,-2.95,.33,1.64,-2.16],[-.33,.01,-3.02,.35,1.64,-2.16],[-.33,.01,-2.98,.35,1.64,-2.16],[-.33,.01,-3.01,.38,1.63,-2.16],[-.32,.01,-2.97,.43,1.63,-2.16],[-.32,.02,-2.9,.47,1.64,-2.17],[-.32,.02,-2.74,.48,1.66,-2.17],[-.31,.02,-2.76,.48,1.67,-2.17],[-.31,.02,-2.79,.48,1.67,-2.17],[-.31,.02,-2.85,.47,1.66,-2.17],[-.31,.02,-2.64,.46,1.64,-2.17],[-.31,.02,-2.75,.42,1.65,-2.17],[-.31,.02,-2.8,.38,1.66,-2.17],[-.32,.02,-2.86,.38,1.66,-2.17],[-.32,.01,-2.89,.37,1.66,-2.17],[-.32,.02,-2.75,.35,1.66,-2.16],[-.32,.02,-2.77,.3,1.65,-2.14],[-.33,.02,-2.79,.28,1.65,-2.12],[-.33,.02,-2.75,.29,1.65,-2.11],[-.32,.02,-2.69,.33,1.65,-2.09],[-.32,.02,-2.77,.38,1.65,-2.16],[-.31,.02,-2.82,.44,1.65,-2.17],[-.32,.02,-2.66,.47,1.65,-2.17],[-.32,.02,-2.72,.48,1.63,-2.16],[-.32,.02,-2.75,.48,1.6,-2.16],[-.32,.01,-2.95,.44,1.58,-2.16],[-.32,.01,-2.95,.39,1.59,-2.16],[-.33,.01,-2.99,.4,1.58,-2.16],[-.33,.01,-2.98,.41,1.59,-2.16],[-.33,.01,-2.98,.41,1.6,-2.16],[-.33,.01,-2.92,.39,1.6,-2.16],[-.33,.01,-2.92,.38,1.62,-2.16],[-.33,.01,-2.98,.39,1.62,-2.16],[-.33,.01,-2.98,.4,1.61,-2.16],[-.33,.01,-3,.4,1.62,-2.16],[-.33,.01,-2.98,.39,1.62,-2.16],[-.33,.01,-2.98,.39,1.62,-2.16],[-.33,.01,-3.02,.4,1.62,-2.16],[-.33,.01,-3.02,.41,1.61,-2.16],[-.33,.01,-2.99,.42,1.61,-2.16],[-.33,.01,-3,.41,1.61,-2.16],[-.33,.01,-2.99,.4,1.62,-2.16],[-.33,.01,-2.94,.39,1.62,-2.16],[-.33,.01,-2.97,.39,1.63,-2.16],[-.33,.01,-3.01,.39,1.63,-2.16],[-.33,.01,-2.98,.39,1.62,-2.16],[-.33,.01,-2.99,.39,1.63,-2.16],[-.33,.01,-2.98,.39,1.63,-2.16],[-.33,.01,-2.99,.39,1.63,-2.16],[-.33,.01,-2.82,.41,1.6,-2.16],[-.34,.01,-2.91,.4,1.54,-2.16],[-.34,.01,-2.99,.37,1.58,-2.16],[-.34,.02,-2.99,.36,1.59,-2.16],[-.34,.02,-3.01,.39,1.58,-2.16],[-.34,.01,-2.91,.42,1.58,-2.16],[-.34,.02,-2.99,.48,1.59,-2.16],[-.34,.02,-2.96,.51,1.58,-2.16],[-.34,.02,-3.04,.49,1.56,-2.16],[-.34,.01,-3.08,.44,1.53,-2.15],[-.34,.01,-3.09,.42,1.54,-2.15],[-.34,.01,-3.12,.42,1.54,-2.15],[-.34,.01,-3.09,.43,1.55,-2.15],[-.34,.01,-3.08,.43,1.56,-2.15],[-.34,.01,-3.04,.44,1.56,-2.16],[-.34,.01,-3.05,.45,1.56,-2.16],[-.34,.01,-3.05,.44,1.56,-2.16],[-.34,.01,-3.04,.43,1.56,-2.16],[-.34,.02,-3.07,.42,1.56,-2.16],[-.34,.01,-3.06,.42,1.55,-2.16],[-.34,.01,-3.08,.42,1.55,-2.16],[-.34,.01,-3.08,.41,1.55,-2.16]]},sdraw:{frames:411,grid:[104,168],win:[672,368,6],src:[2048,1536],vid:[624,1008],lo:1.5,f:[978.15,978.4,1019.67,781.96],floor:[.0632,.2071,-1.533],box:[[-.34,.01,-3.09,.41,1.55,-2.16],[-.34,.01,-3.08,.41,1.55,-2.16],[-.34,.01,-3.06,.41,1.55,-2.16],[-.34,.01,-3.05,.41,1.55,-2.16],[-.34,.01,-3.08,.42,1.56,-2.16],[-.34,.01,-3.08,.42,1.55,-2.16],[-.34,.01,-3.05,.42,1.55,-2.16],[-.34,.01,-3.06,.42,1.55,-2.16],[-.34,.01,-3.07,.42,1.55,-2.16],[-.34,.01,-3.05,.42,1.55,-2.16],[-.34,.01,-3.08,.42,1.56,-2.16],[-.34,.01,-3.06,.41,1.56,-2.15],[-.34,.01,-3.07,.39,1.56,-2.16],[-.34,.01,-3.08,.36,1.56,-2.16],[-.35,.01,-3.11,.33,1.56,-2.13],[-.35,0,-3.16,.34,1.54,-2.13],[-.35,.01,-3.11,.33,1.54,-2.13],[-.35,-0,-3.17,.34,1.55,-2.14],[-.35,0,-3.19,.33,1.55,-2.15],[-.35,.01,-3.17,.34,1.56,-2.15],[-.35,0,-3.17,.34,1.56,-2.15],[-.35,.01,-3.17,.34,1.56,-2.14],[-.35,0,-3.17,.34,1.57,-2.14],[-.35,.01,-3.16,.34,1.57,-2.15],[-.35,.01,-3.17,.34,1.57,-2.15],[-.35,.01,-3.13,.34,1.57,-2.15],[-.34,0,-3.11,.35,1.57,-2.16],[-.34,.01,-3.08,.35,1.57,-2.16],[-.34,0,-3.12,.35,1.57,-2.16],[-.34,.01,-3.04,.36,1.57,-2.16],[-.34,.02,-2.97,.4,1.56,-2.16],[-.33,.02,-2.98,.48,1.59,-2.16],[-.33,.02,-2.98,.53,1.61,-2.16],[-.33,.02,-2.95,.52,1.62,-2.16],[-.32,.02,-2.98,.5,1.62,-2.17],[-.32,.01,-3.01,.44,1.62,-2.17],[-.32,.02,-3,.39,1.62,-2.16],[-.32,.02,-2.96,.35,1.62,-2.16],[-.33,.02,-2.91,.34,1.62,-2.16],[-.32,.02,-2.97,.34,1.62,-2.16],[-.32,.02,-2.92,.35,1.62,-2.17],[-.32,.02,-2.98,.35,1.62,-2.17],[-.33,.02,-2.93,.36,1.62,-2.16],[-.33,.02,-3,.37,1.62,-2.16],[-.33,.02,-2.98,.37,1.6,-2.16],[-.33,.02,-2.99,.37,1.59,-2.16],[-.33,.01,-3.01,.37,1.58,-2.16],[-.33,.02,-3.01,.38,1.58,-2.16],[-.33,.01,-3.08,.39,1.58,-2.16],[-.33,.02,-3.04,.41,1.58,-2.16],[-.33,.02,-3.07,.44,1.59,-2.16],[-.33,.01,-3.13,.47,1.6,-2.16],[-.33,.01,-3.02,.5,1.59,-2.16],[-.33,0,-3.13,.51,1.58,-2.16],[-.33,.01,-3.06,.52,1.58,-2.16],[-.33,.01,-3.03,.5,1.56,-2.16],[-.33,.01,-2.99,.46,1.51,-2.16],[-.33,.02,-2.88,.41,1.39,-2.13],[-.34,.01,-2.81,.38,1.24,-2.09],[-.35,.01,-2.8,.36,1.14,-2.06],[-.36,.01,-2.8,.36,1.09,-2.05],[-.34,.01,-2.79,.36,1.09,-2.05],[-.21,.04,-2.81,.36,1.15,-2.05],[-.17,.06,-2.81,.38,1.24,-2.06],[-.16,.03,-3,.39,1.36,-2.1],[-.12,.03,-2.98,.4,1.47,-2.15],[-.09,.03,-3.01,.41,1.55,-2.21],[-.08,.03,-3.07,.41,1.59,-2.26],[-.07,.03,-3.01,.43,1.6,-2.29],[-.05,.03,-3.04,.47,1.6,-2.28],[-.02,.06,-2.98,.51,1.58,-2.26],[.01,.05,-2.96,.52,1.59,-2.29],[.01,.03,-3.03,.49,1.61,-2.36],[-.03,.02,-3.05,.44,1.61,-2.44],[-.07,.02,-3.05,.39,1.62,-2.52],[-.1,.02,-3.07,.37,1.63,-2.56],[-.1,.02,-3.13,.36,1.63,-2.58],[-.1,.01,-3.16,.37,1.63,-2.59],[-.09,.02,-3.09,.37,1.63,-2.58],[-.08,.02,-3.11,.38,1.63,-2.57],[-.07,.01,-3.12,.38,1.63,-2.56],[-.07,.01,-3.1,.39,1.63,-2.56],[-.07,.01,-3.15,.39,1.63,-2.56]]},sshot:{frames:402,grid:[104,168],win:[672,368,6],src:[2048,1536],vid:[624,1008],lo:1.5,f:[978.15,978.4,1019.67,781.96],floor:[.0632,.2071,-1.533],box:[[-.18,.03,-3.07,.36,1.59,-1.93],[-.16,.06,-2.85,.37,1.52,-2.23],[-.12,.06,-2.71,.37,1.39,-2.26],[-.22,.03,-3.07,.35,1.15,-2.13],[-.32,.01,-3.14,.29,.81,-2.11],[-.35,-.02,-3.34,.29,.58,-2.07],[-.4,-.05,-3.46,.27,.94,-2.15],[-.42,-.03,-3.46,.26,.96,-2.17],[-.42,-.03,-3.35,.26,.71,-2.16],[-.4,-.02,-3.42,.27,.45,-2.16],[-.41,-.03,-3.48,.27,.42,-2.16],[-.41,-.02,-3.45,.33,.43,-2.16],[-.4,-.04,-3.41,.39,.45,-2.15],[-.37,-.03,-3.38,.41,.49,-2.14],[-.35,-.04,-3.35,.41,.53,-2.11],[-.31,-.03,-3.33,.41,.55,-2.09],[-.31,-.01,-3.32,.4,.57,-2.07],[-.34,-.03,-3.31,.4,.58,-2.09],[-.35,-.02,-3.31,.4,.57,-2.1],[-.34,-.02,-3.32,.4,.56,-2.1],[-.34,-.03,-3.33,.41,.54,-2.1],[-.34,-.03,-3.35,.4,.53,-2.1],[-.34,-.02,-3.37,.41,.5,-2.1],[-.34,-.02,-3.4,.4,.47,-2.1],[-.36,-.03,-3.44,.41,.41,-2.09],[-.41,-.02,-3.54,.41,.34,-2.12],[-.4,-.03,-3.45,.41,.33,-2.14],[-.4,-.02,-3.44,.41,.32,-2.14],[-.4,-.03,-3.52,.42,.32,-2.13],[-.4,-.04,-3.51,.42,.32,-2.14],[-.39,-.03,-3.49,.42,.32,-2.14],[-.39,-.04,-3.56,.42,.32,-2.14],[-.4,-.05,-3.47,.42,.3,-2.13],[-.4,-.05,-3.47,.42,.29,-2.13],[-.4,-.04,-3.48,.42,.29,-2.14],[-.4,-.04,-3.59,.42,.29,-2.14],[-.4,-.04,-3.59,.42,.31,-2.14],[-.4,-.03,-3.6,.42,.31,-2.14],[-.4,-.04,-3.58,.43,.31,-2.14],[-.4,-.03,-3.58,.42,.31,-2.14],[-.4,-.02,-3.59,.42,.31,-2.14],[-.4,-.04,-3.58,.42,.31,-2.14],[-.4,-.04,-3.57,.42,.31,-2.14],[-.4,-.05,-3.6,.42,.3,-2.14],[-.39,-.04,-3.59,.42,.29,-2.13],[-.4,-.04,-3.44,.42,.28,-2.14],[-.4,-.04,-3.43,.42,.28,-2.14],[-.4,-.05,-3.44,.42,.27,-2.14],[-.4,-.04,-3.43,.42,.27,-2.14],[-.4,-.04,-3.43,.42,.28,-2.14],[-.4,-.05,-3.43,.42,.28,-2.14],[-.4,-.05,-3.43,.44,.27,-2.14],[-.4,-.03,-3.43,.47,.27,-2.15],[-.4,-.03,-3.44,.49,.26,-2.15],[-.39,-.05,-3.45,.51,.26,-2.15],[-.39,-.03,-3.44,.5,.26,-2.15],[-.39,-.02,-3.45,.49,.26,-2.15],[-.38,-.03,-3.59,.48,.28,-2.15],[-.36,-.03,-3.6,.47,.32,-2.15],[-.3,-.05,-3.53,.47,.41,-2.14],[-.26,-.07,-3.46,.46,.46,-2.09],[-.23,-.04,-3.41,.47,.48,-2.08],[-.27,-.02,-3.38,.53,.51,-2.08],[-.27,-.05,-3.39,.57,.47,-2.08],[-.3,-.03,-3.47,.57,.4,-2.06],[-.33,-.05,-3.54,.56,.36,-2.09],[-.24,-.05,-3.57,.54,.36,-2.1],[-.15,-.03,-3.54,.51,.39,-2.1],[-.12,-.03,-3.5,.51,.41,-2.1],[-.11,-.03,-3.5,.51,.4,-2.1],[-.1,-.02,-3.49,.51,.41,-2.1],[-.09,-.05,-3.47,.52,.42,-2.09],[-.09,-.04,-3.48,.51,.42,-2.09],[-.1,-.02,-3.48,.5,.42,-2.1],[-.16,-.04,-3.54,.5,.32,-2.08],[-.32,-.04,-3.42,.5,.28,-2.1],[-.35,-.04,-3.48,.5,.26,-2.1],[-.35,-.03,-3.45,.5,.26,-2.09],[-.36,-.04,-3.53,.51,.24,-2.08],[-.36,-.04,-3.51,.51,.23,-2.08],[-.35,-.04,-3.46,.51,.24,-2.08]]}};var Ks={mhello:{who:"mad",clip:"mhello",early:[0,18.08,"mmad","msad"],next:[17.95,"mdraw"],back:["mhello",13.4]},mdraw:{who:"mad",clip:"mdraw",early:[0,7.97,"mmad","msad"],hit:[7.97,10,"mdies"],die:10},mdies:{who:"mad",clip:"mdies",hit:[.6,20.95,"mfast"],next:[20.95,"sintro"],down:1},mfast:{who:"mad",clip:"mfast",next:[3,"sintro"],down:1},mmad:{who:"mad",clip:"mmad",sign:"CHEAT!",hit:[.6,10.62,"mfast"],next:[10.62,"sintro"],down:1},msad:{who:"mad",clip:"msad",sign:"MISSED!",hit:[.4,3.43,"mmad"],die:3.43},sintro:{who:"sheriff",clip:"sintro",door:"sheriff",early:[0,46.1,"sshot","sdraw"],next:[46.1,"sdraw"],back:["sintro",42.8]},sdraw:{who:"sheriff",clip:"sdraw",hit:[.5,2.783,"sshot"],die:2.783},sshot:{who:"sheriff",clip:"sshot",next:[12.9,"ambush1"],down:1},c1:{who:"c1",clip:"c1",hit:[0,6,"c1d"],die:6,then:[6,"c1x"],say:[[0,"creak"],[1.05,"overhere"],[6.8,"gothim"]]},c1d:{who:"c1",clip:"c1d",say:[[.3,"nevermind"]],next:[7.03,"b1"],gone:1},c2:{who:"c2",clip:"c2",door:"c2",hit:[0,6,"c2d"],die:6,hold:[2.92,6],say:[[0,"creak"],[.4,"overhere"],[7.23,"gothim"]]},c2d:{who:"c2",clip:"c2d",next:[4.03,"b2"],down:1},b1:{who:"b1",clip:"b1",door:"b1",hit:[0,5.02,"b1d"],die:5.02,hold:[1.83,5.02],say:[[0,"creak"],[.2,"overhere"]]},b1d:{who:"b1",clip:"b1d",next:[4.57,"j"],down:1},b2:{who:"b2",clip:"b2",door:"b2",hit:[0,5.52,"b2d"],die:5.52,hold:[2.4,5.52],say:[[0,"creak"]]},b2d:{who:"b2",clip:"b2d",next:[4.53,"j"],down:1},j:{who:"j",clip:"j",door:"j",hit:[0,6.02,"jd"],die:6.02,hold:[2.98,6.02],say:[[0,"creak"],[.4,"aintlookin"],[6.6,"igothim"]]},jd:{who:"j",clip:"jd",next:[4.17,"ambush4"],down:1},l1:{who:"l1",clip:"l1a",hit:[0,6,"l1d"],die:6,then:[6,"l1"],say:[[.72,"gonow"],[6.8,"gothim"]]},l1d:{who:"l1",clip:"l1d",say:[[.3,"nevermind"]],next:[7.03,"v"],down:1},l2:{who:"l2",clip:"l2a",door:"l2",hit:[0,6,"l2d"],die:6,then:[6,"l2"],say:[[0,"creak"],[1.05,"overhere"],[6.8,"gothim"]]},l2d:{who:"l2",clip:"l2d",say:[[.3,"nevermind"]],next:[7.03,"v"],down:1},v:{who:"v",clip:"v",door:"v",hit:[0,8.48,"vd"],die:8.48,then:[8.48,"vx"],say:[[0,"creak"],[.05,"gonow"],[9.32,"gothim"]]},vd:{who:"v",clip:"vd",next:[3.05,"bad"],down:1},dcheat:{who:"bad",clip:"dcheat",door:"bad",next:[56.2,"ddraw"],back:["ddraw",0]},dcalm:{who:"bad",clip:"dcalm",door:"bad",next:[6.3,"dclean"],back:["ddraw",0]},dclean:{who:"bad",clip:"dclean",next:[27.9,"ddraw"],back:["ddraw",0]},ddraw:{who:"bad",clip:"ddraw",early:[0,12.62,"dgood","dshoot"],hit:[12.62,13.94,"dgood"],die:13.94,back:["ddraw",0]},dgood:{who:"bad",clip:"dgood",next:[18.5,"end"],down:1},dshoot:{who:"bad",clip:"dshoot",sign:"MISSED!",hit:[.4,3.43,"dgood"],die:3.43}},wl=[["mhello","mdraw","mmad","msad","mdies","mfast"],["sintro","sdraw","sshot"],["c1","c1x","c1d","c2","c2d"],["b1","b1d","b2","b2d"],["j","jd"],["l1a","l1","l1d","l2a","l2","l2d"],["v","vx","vd"],["dcheat","dcalm","dclean","ddraw","dgood","dshoot"]],bo={mad:[5,4],sheriff:[5.4,-5],c1:[7.9,-129],c2:[4.4,-109.3],b1:[7.9,-146.8],b2:[7.7,153],j:[2.2,145],l1:[9.4,-36.3],l2:[5.6,-56.2],v:[5.8,37],bad:[5.4,53]},Tl={mhello:[[.4,2,"Hey there, Ranger!"],[2.8,5.6,"I hear you come to town looking for Mad Dog McGee."],[6.3,8.2,"Well\u2026"],[9,10.9,"My name\u2019s Mad Dog McGee."],[11.6,13.1,"And your name is dead!"],[13.6,17.4,"Now snag that smoke wagon and let\u2019s dance, hombre!"]],mdraw:[[12.2,14.8,"Too fast for you, hombre."],[16.7,17.6,"Maybe next time."]],mdies:[[1.3,2,"Damn it!"],[4.4,6.3,"No good, dirty, rotten\u2026"],[9.7,11.6,"You may have beat me, Ranger, but\u2026"],[12.4,19.8,"Now you\u2019re gonna have to deal with my kin. And they\u2019re gonna tear you limb from limb."]],mmad:[[2.1,4.4,"You damn dirty cheat!"],[5.3,7.3,"I\u2019ll see you in hell."]],msad:[[2,3.3,"You damn cheat!"],[5.3,8.2,"I thought you rangers were supposed to be honorable."]],dcalm:[[.1,1.2,"Ranger?"],[4.9,6.3,"I\u2019m calling you out, boy."]],dclean:[[.1,6.2,"Name\u2019s Big Dog McGee. You just killed my little brother."],[7.8,9,"And\u2026"],[9.5,11.8,"about a dozen of my kin."],[12.7,14,"But you know what?"],[15.1,16.1,"They was dirt."],[16.9,18.2,"They was worse than dirt."],[18.6,20.9,"They was dogs!"],[21.4,22.2,"But you?"],[22.7,25,"You put them down good."],[25.5,27.9,"You put \u2019em down fair."]],dcheat:[[7.6,9.5,"I\u2019m calling you out, Ranger!"],[12,13.6,"Name\u2019s Big Dog."],[15.1,18.5,"You just killed my little brother."],[19,20,"But you know what?"],[21.1,22,"He was dirt."],[22.4,26,"He was worse than dirt. He was a dog."],[26.5,27.5,"But you\u2026"],[29.2,30.3,"You\u2019re a cheat."],[30.7,36,"You shot him dead like a dog before he even drew on you."],[37,41.2,"That boy wasn\u2019t right in the head, but he was right about one thing!"],[41.9,43.7,"All lawmen is bastards!"],[44.8,47.6,"And I\u2019m gonna put you in the ground, you bastard."],[48.4,53,"Now you best get ready to die, and don\u2019t you dare think about cheating!"],[53.4,56.2,"Or I swear I\u2019ll put a bullet in your brain faster than you can blink."]],ddraw:[[.4,1.6,"Get ready to draw."],[19.2,20.3,"Sorry, Ranger."],[21.1,24.3,"Can\u2019t say it ever feels good to put down a dog, but\u2026"],[25.3,28.4,"But you, one bad dog."]],dgood:[[.3,2.2,"Oh, damn it!"],[5.3,7,"Whoo! You got me, Ranger."],[12.8,16.3,"You\u2019re pretty good."]],dshoot:[[6.6,8.1,"Too fast for you, Ranger!"],[10.1,13.2,"Can\u2019t say it ever feels good to put down a dog, but\u2026"],[13.7,15.2,"He\u2019s one bad dog."]],sintro:[[0,3.4,"Holy hellfire! Ranger!"],[5.7,9,"You just shot my dog McGee!"],[11.2,14.4,"You know, 20 men tried to take him."],[15.1,17.4,"And 20 men made the slip."],[18.3,20.4,"But not you, Ranger!"],[22.4,26.6,"That boy was vicious. He was a killer."],[27.6,32.2,"But god damn it, he was my kin, and he was only 24."],[34,36,"Now I\u2019m sorry, Ranger."],[36.8,40.1,"But my auntie\u2019d never forgive me if I let you walk out this town"],[40.1,42.3,"without answering for what you just done."],[43.4,46.1,"Now get ready to draw."]],sdraw:[[5.3,7.4,"I\u2019m sorry, Ranger."],[8.4,12,"God forgive me for what I\u2019ve done."]],sshot:[[5,7,"Oh, he got me."],[8.3,11,"But you ain\u2019t got us!"],[11,13.4,"Get him, boys!"]],overhere:"Over here, Ranger!",gothim:"Hoo-wee! Looks like I got him!",nevermind:"Oh damn, never mind!",gonow:"Go now, quick, while he ain\u2019t lookin\u2019!",aintlookin:"He ain\u2019t lookin\u2019!",igothim:"Woo-hoo! I got him!"};var Ot=i=>document.querySelector(i),Sn=new Hs,mt=new Ct(60,1,.05,300),si=new Je,Ul=1.6;si.add(mt);Sn.add(si);mt.position.y=Ul;mt.rotation.order="YXZ";var ut=new zs({antialias:!0});ut.setPixelRatio(Math.min(devicePixelRatio,2));ut.shadowMap.enabled=!0;ut.shadowMap.type=ul;ut.xr.enabled=!0;ut.autoClear=!1;document.body.prepend(ut.domElement);navigator.xr?.isSessionSupported("immersive-vr").then(i=>{if(!i)return;let e=ds.createButton(ut);document.body.append(e),setTimeout(()=>{e.style.left="auto",e.style.right="16px"},200)}).catch(()=>{});var{solids:t2,doors:n2,sun:Al}=th(Sn),hh=matchMedia("(pointer: coarse)").matches,sh=matchMedia("(prefers-reduced-motion: reduce)").matches,Po=()=>ut.xr.isPresenting,Lo=(i,e,t)=>Po()?t:hh?e:i,rh=()=>Lo("Empty. Press R to reload","Empty. Tap reload","Empty. Squeeze the grip to reload"),sr=[],Mt={},Nl="media/maddog/",oh={sintro:"sheriff-intro",sdraw:"sheriff-draw",sshot:"sheriff-shot"},Ke,Io=!1,uh=i=>{!Ke||i.wire||(i.wire=Ke.createPanner(),Object.assign(i.wire,{panningModel:"HRTF",refDistance:4,rolloffFactor:.6}),Ke.createMediaElementSource(i).connect(i.wire).connect(Ke.destination))},dh=()=>{let i=document.createElement("video");return i.playsInline=!0,i.preload="auto",Ke&&uh(i),i};for(let i=0;i<9;i++)sr.push(dh());var gs={};for(let[i,e]of Object.entries(Ks))for(let t of[e.clip,e.then?.[1]])t&&(gs[t]=e.who);var fh=i=>i*Math.PI/180;function Ao(i){if(Mt[i])return Mt[i].ready;let e=So[i],[t,n,s,r]=e.f,[a,o]=e.src,[l,c,h]=e.floor,u=oh[i]?"media/"+oh[i]:Nl+i,d=new vo({...e,video:u+".mp4",depth:u+".bin",muted:!Io,lo:e.lo??1,step:.003,cut:.5,cam:[[t/a,0,-s/a,0],[0,n/o,r/o-1,0],[0,0,-1,0]],shift:[0,-h,0],floor:[-l,1,c]},sr.pop()||dh()),[f,_]=bo[gs[i]],g=fh(_),m=new Je;return m.position.set(Math.sin(g)*f,0,-Math.cos(g)*f),m.rotation.y=-g,m.add(d),Sn.add(m),d.home=m,Mt[i]=d,d.video.load(),d.ready=d.load().then(()=>d.ok=!0).catch(p=>{console.error("clip",i,p),d.failed=!0}),d.ready}var Ol=i=>{let e=Mt[i];if(!e)return;let t=e.dispose();t&&(t.muted=!0,sr.push(t)),e.home.removeFromParent(),delete Mt[i]},gt={},_s=[],Fl=i=>wl.findIndex(e=>e.includes(i)),tr=i=>(wl[i]||[]).filter(e=>i===2?e.startsWith(gt.first):i===3?e.startsWith(gt.second):i===5?e.startsWith(gt.fourth):i===7?gt.cheat?e!=="dcalm"&&e!=="dclean":e!=="dcheat":!0);function ph(i){for(let e of Object.keys(Mt)){let t=Fl(e);(t<i||t>i+1)&&!_s.includes(e)&&e!==ne.clip&&Ol(e)}for(let e of tr(i))Ao(e);Promise.all(tr(i).map(e=>Mt[e]?.ready)).then(()=>{if(ne.part===i)for(let e of tr(i+1))Ao(e)})}var _n=(i,e,t,n,s)=>{if(!Ke)return;let r=Ke.createBuffer(1,Ke.sampleRate*i,Ke.sampleRate),a=r.getChannelData(0);for(let h=0;h<a.length;h++)a[h]=(Math.random()*2-1)*Math.exp(-h/a.length*n);let o=Ke.createBufferSource(),l=Ke.createBiquadFilter(),c=Ke.createGain();o.buffer=r,l.type="lowpass",l.frequency.value=e,c.gain.value=t,o.connect(l).connect(c).connect(s||Ke.destination),o.start()},js=(i,e,t,n,s,r="triangle")=>{if(!Ke)return;let a=Ke.createOscillator(),o=Ke.createGain(),l=Ke.currentTime;a.type=r,a.frequency.setValueAtTime(i,l),a.frequency.exponentialRampToValueAtTime(e,l+t),o.gain.setValueAtTime(n,l),o.gain.exponentialRampToValueAtTime(.001,l+t),a.connect(o).connect(s||Ke.destination),a.start(),a.stop(l+t)},xs=i=>{if(!Ke)return;let e=Ke.createPanner();return Object.assign(e,{panningModel:"HRTF",refDistance:4,rolloffFactor:.6}),e.positionX.value=i.x,e.positionY.value=i.y,e.positionZ.value=i.z,e.connect(Ke.destination),e},en={bang(){_n(.5,2600,.6,9),_n(.9,420,.7,6)},boom(i){_n(1.3,900,1.6,6,i),_n(1.4,200,1.6,4,i)},dry(){_n(.04,5e3,.35,8)},shell(){_n(.05,3400,.4,9),js(1900,1300,.07,.08)},cock(){_n(.03,4200,.2,9)},creak(i){for(let e=0;e<9;e++)setTimeout(()=>js(150+e*26+Math.random()*60,120+e*34,.09,.5,i,"sawtooth"),e*62);_n(.2,700,.9,7,i)},glass(i){for(let e=0;e<6;e++)setTimeout(()=>js(2400+Math.random()*3200,1800,.12,.3,i,"sine"),e*22);_n(.18,8e3,.5,6,i)},coin(){js(990,990,.08,.18,null,"square"),setTimeout(()=>js(1320,1320,.35,.18,null,"square"),80)}},fs,Ll=!1,i2=()=>fetch(Nl+"johnny.mp3").then(i=>i.arrayBuffer()).then(i=>Ke.decodeAudioData(i)).then(i=>{let e=Ke.createBufferSource();e.buffer=i,e.loop=!0,e.loopStart=.05,e.loopEnd=38.621,fs=Ke.createGain(),fs.gain.value=0,e.connect(fs).connect(Ke.destination),e.start()}).catch(()=>{}),s2={intro:.55,mhello:.13,dcheat:.1,dcalm:.1,dclean:.1},r2=()=>{fs&&fs.gain.setTargetAtTime(Ll?0:Ze==="title"||Ze==="end"?.5:Ze==="play"&&s2[ne.beat]||0,Ke.currentTime,.35)},wo={},o2=()=>{for(let i of["overhere","gothim","nevermind","gonow","aintlookin","igothim"])fetch(Nl+i+".mp3").then(e=>e.arrayBuffer()).then(e=>Ke.decodeAudioData(e)).then(e=>wo[i]=e).catch(()=>{})},Bl=i=>{let e=i&&gh(i),t=new C(...e?[(e[0]+e[3])/2,(e[1]+e[4])/2+.2,(e[2]+e[5])/2]:[0,1.3,-3]);return(i?i.home:Sn).localToWorld(t)};function a2(i,e){let t=Bl(e);if(i==="creak")return en.creak(xs(t));if(wo[i]){let n=Ke.createBufferSource(),s=Ke.createGain();s.gain.value=1.8,n.buffer=wo[i],n.connect(s).connect(xs(t)),n.start()}Ti=[ne.t,wo[i]?.duration||2,Tl[i]]}var Do=document.createElement("canvas");Do.width=1024;Do.height=320;var Bn=Do.getContext("2d"),zl=new ei(Do);zl.colorSpace=ot;var wi=new He(new Nn(1.6,.5),new wt({map:zl,transparent:!0,depthTest:!1,fog:!1}));wi.renderOrder=9;wi.visible=!1;Sn.add(wi);var vn="",yn="",dn="",Ti=null,ah="",Zt=(i,e="")=>{vn=i,yn=e};function l2(){let i=[vn,yn,dn].join("|");if(i===ah)return;ah=i,Ot("#big").textContent=vn,Ot("#small").textContent=yn,Ot("#line").textContent=dn,Ot("#line").hidden=!dn,Bn.clearRect(0,0,1024,320),Bn.textAlign="center",Bn.lineJoin="round",Bn.strokeStyle="#3a1710",Bn.fillStyle="#fff1cf";let e=(t,n,s,r)=>{Bn.font=s,Bn.lineWidth=r,Bn.strokeText(t,512,n,990),Bn.fillText(t,512,n,990)};if(vn&&e(vn,110,"900 104px Rockwell, Georgia, serif",18),yn&&e(yn,180,"700 44px system-ui, sans-serif",12),dn){let t=dn.split(" "),n="",s="";for(let r of t)(n+r).length<44&&!s?n+=r+" ":s+=r+" ";e(n,240,"600 40px system-ui, sans-serif",11),s&&e(s,292,"600 40px system-ui, sans-serif",11)}zl.needsUpdate=!0}var mh=Ot("#ammo");for(let i=0;i<6;i++)mh.append(document.createElement("i"));var ni=0,Qt=0,Nt=6,Mn=!1,To=0,Eo=0,er=0,ri=0,Ai=1,tn=!1,Il=0,un=new se,ti={},fn=El();fn.root.position.set(.2,-.17,-.6);var Hl=new Hs,kl=new Ct(50,1,.01,5);Hl.add(kl,fn.root,new bi("#fff0d8","#9a5a3c",2.4));{let i=new Ei("#ffe2b8",2.2);i.position.set(-1,2,.6),Hl.add(i)}var Ro=new uo("#ffd08a",0,16);Sn.add(Ro);var Dl=[...Array(60)].map(()=>{let i=new He(new ao(.035),new wt({color:"#fff"}));return i.visible=!1,i.v=new C,Sn.add(i),i}),c2=0,Rl=(i,e,t,n)=>{for(let s=0;s<t;s++){let r=Dl[c2++%Dl.length];r.position.copy(i),r.material.color.set(e),r.v.set(Math.random()-.5,Math.random()*.9+.1,Math.random()-.5).multiplyScalar(n),r.life=.7,r.visible=!0}},ne={beat:"title",t:0,part:0},Ze="title",nr=[],Ri=null,oi=null;window.game=ne;var zn=()=>Mt[ne.clip],gh=i=>{if(!i)return;let e=So[Object.keys(Mt).find(n=>Mt[n]===i)];if(!e)return;let t=Math.min(e.box.length-1,Math.max(0,Math.round(i.frame/5)));return e.box[t]};function Vl(i,e=0,t){let n=ne.clip,s=Mt[i];if(ne.clip=i,oi=s?.ok?null:i,ne.shift=null,s||Ao(i),oi)return Mt[i].ready.then(()=>{ne.clip===i&&oi===i&&Vl(i,e,t)});let r=s.video;if(r.muted=!1,r.wire){let l=bo[gs[i]],c=fh(l[1]);r.wire.positionX.value=Math.sin(c)*(l[0]+2.4),r.wire.positionY.value=1.5,r.wire.positionZ.value=-Math.cos(c)*(l[0]+2.4)}ne.from=e,ne.live=!1;let a=!1,o=()=>{a||(a=!0,ne.clip===i&&(ne.live=!0),n&&n!==i&&Mt[n]&&h2(n))};s.play(e,o),setTimeout(()=>{!a&&ne.clip===i&&r.currentTime>e&&o()},900)}function h2(i){let e=Mt[i];if(!e)return;Object.values(Ks).find(n=>n.clip===i)?.down&&Ze==="play"&&gs[i]!==gs[ne.clip]?(e.video&&sr.push(e.freeze()),_s.push(i)):e.stop()}var u2=i=>i==="ambush1"?gt.first:i==="ambush4"?gt.fourth:i==="bad"?gt.cheat?"dcheat":"dcalm":i;function vs(i,e=0){if(i=u2(i),i==="end")return x2();let t=Ks[i],n=Fl(t.clip);ne.beat=i,ne.t=e,ne.d=t,ne.swapped=!1,ne.paused=!1,nr=(t.say||[]).filter(s=>s[0]>=e).slice(),Ti=null,Ze="play",(n!==ne.part||!tr(n).every(s=>Mt[s]))&&(ne.part=n,ph(n)),(!t.down&&!t.gone&&!t.sign&&t.who!==Ri?.who||t.back)&&(Ri={who:t.who,beat:t.back?.[0]||i,from:t.back?.[1]||0,cheat:Ri?.who===t.who?Ri.cheat:gt.cheat}),Zt(t.sign||""),ne.signed=t.sign?2.6:0,Vl(t.clip,e),t.door&&ys.open(t.door)}var ys=nh(n2,(i,e)=>{(i==="bad"||i==="sheriff")&&en.creak(xs(e.clone().setY(1.2)))},(i,e)=>_n(.09,900,Math.min(.5,e*.09),7,xs(i.clone().setY(1.2)))),d2=new C,f2=()=>{let i=zn(),e=So[ne.clip];if(!i?.visible||!e)return;let t=Math.max(0,i.frame/5),n=e.box[Math.min(e.box.length-1,t|0)],s=e.box[Math.min(e.box.length-1,(t|0)+1)]||n,r=t%1;if(!n)return;let a=(o,l)=>((n[o]+n[l])*(1-r)+(s[o]+s[l])*r)/2;return i.home.localToWorld(d2.set(a(0,3),0,a(2,5))).setY(0)},_h=innerWidth>innerHeight,ps=_h?bl(["MAD DOG 2021"],7.4):bl(["MAD DOG","2021"],2.7),xn=-1;{let i=1.5*Math.PI/180;ps.position.set(Math.sin(i)*5.7,_h?.97:1.05,-Math.cos(i)*5.7),ps.rotation.y=-i,Sn.add(ps)}function p2(){Ze="play",ne.beat="intro",ne.t=0,ne.d={who:"mad"},ne.clip=null,ne.live=!1,ne.part=0,oi=null,nr=[],Ti=null,xn=0,Zt("");for(let i of tr(0))Ao(i)}function m2(){gt={first:Math.random()<.5?"c1":"c2",fourth:Math.random()<.5?"l1":"l2",cheat:!1},gt.second=gt.first==="c1"?"b1":"b2";let i=new URLSearchParams(location.search).get("at");Ai=1,Nt=6,ri=0,Ri=null;for(let e of[..._s])Ol(e);_s=[],ys.shut(),xn=-1,i?.startsWith("c")&&(gt.first=i,gt.second=i==="c1"?"b1":"b2"),i?.startsWith("l")&&(gt.fourth=i),i?.startsWith("b")&&i!=="bad"&&(gt.second=i),Ks[i]||i==="bad"?vs(i):p2()}function g2(){Ze="dead",ne.dead=0,en.boom(xs(Bl(zn()))),Ot("#veil").classList.add("on"),Mn=!1,Zt("YOU\u2019RE DEAD")}function _2(){Ze="play",Ai++,en.coin(),ri=0,Ot("#veil").classList.remove("on"),gt.cheat=Ri.cheat,Nt=6;let i=Ri;vs(i.beat,i.from),i.beat==="ddraw"&&(ne.t=0)}function x2(){Ze="end",ne.beat="end",ne.t=0,dn="",Zt(""),en.coin(),Po()&&(Zt("MAD DOG","Written, performed and built by Julian Rojas"),ne.outro=`${Ai===1?"One quarter":Ai+" quarters"}${gt.cheat?", and you cheated.":", and you never cheated."} Mad Dog McGee will return. Pull the trigger to play again.`),Ot("#credits").hidden=!1,Ot("#score").textContent=`You cleaned up the town with ${Ai===1?"one quarter":Ai+" quarters"}${gt.cheat?", and you cheated":" and never cheated"}.`,document.pointerLockElement&&document.exitPointerLock()}function Gl(){Nt>=6||Mn||Ze!=="play"||(Mn=!0,To=.3)}var ii=new po,Cl=new Un,lh=new C,Pl=new is;function v2(){let i=zn(),e=gh(i);if(!i?.visible||!e)return;let t=i.home.matrixWorld.clone().invert();Pl.copy(ii.ray).applyMatrix4(t);let n=.06+bo[gs[ne.clip]][0]*.009;return Cl.min.set(e[0]-n,e[1]-n,e[2]-n),Cl.max.set(e[3]+n,e[4]+n,e[5]+n),Pl.intersectBox(Cl,lh)?lh.distanceTo(Pl.origin):void 0}function xh(){if(performance.now()<Eo||!window.ready)return;if(Eo=performance.now()+400,Io||vh(),Ze==="title")return en.bang(),fn.fire(),m2();if(Ze==="end"){Po()&&ne.t>3&&(Ot("#credits").hidden=!0,rr());return}if(Ze==="dead"){ne.dead>1.4?_2():Eo=0;return}if(Mn&&(Mn=!1,!Nt)){Eo=0;return}if(!Nt){en.dry(),fn.dry(),Zt(vn,rh());return}Nt--,en.bang(),setTimeout(en.cock,230),fn.fire(),Il=1,Ro.position.copy(ii.ray.origin).addScaledVector(ii.ray.direction,.8),Ro.intensity=30,Nt||setTimeout(()=>{!Nt&&Ze==="play"&&(yn=rh())},350);let i=ii.intersectObjects(t2,!1)[0],e=v2(),t=e!==void 0&&(!i||i.distance>e-.5),n=ne.d,s=ne.t;if(!t&&i){let r=i.object.userData.bottle;r?.visible?(r.visible=!1,Rl(i.point,r.material.color,14,3),en.glass(xs(i.point)),setTimeout(()=>r.visible=!0,25e3)):r||Rl(i.point,i.object.name==="dirt"?"#e7b583":"#c99a66",7,1.6)}if(!(oi||!ne.live)){if(n.early&&s>=n.early[0]&&s<n.early[1]){if(i?.object.userData.bottle&&!t)return;gt.cheat=!0,ne.fast=t,vs(t?n.early[2]:n.early[3]),vn||(Zt(t?"CHEAT!":"MISSED!",t?"You fired before the draw":""),ne.signed=2.6);return}if(t&&n.hit&&s>=n.hit[0]&&s<n.hit[1]){Rl(ii.ray.at(e,new C),"#fff1cf",8,1.8);let r=!n.down&&!n.sign;vs(n.hit[2]),r&&(Zt(["NICE SHOT","GOT HIM","YEEHAW"][Math.random()*3|0],`${Math.max(.01,s-(n.hit[0]||0)).toFixed(2)} seconds`),ne.signed=2)}}}function vh(){Io=!0,Ke=new(window.AudioContext||window.webkitAudioContext);for(let i of[...sr,...Object.values(Mt).map(e=>e.video)])i&&(uh(i),i.muted=!1,i.src?i.play().then(()=>{i!==zn()?.video&&(i.pause(),i.currentTime=0)}).catch(()=>{}):i.play().catch(()=>{}));o2(),i2()}var ir=ut.domElement,yh=(i,e)=>{let t=.0023*(1-er*.6);ni-=i*t,Qt=Math.max(-1.2,Math.min(1.2,Qt-e*t))},ms=()=>document.pointerLockElement===ir,Co=(i,e)=>{mt.updateMatrixWorld(),un.set(i,e),ii.setFromCamera(un,mt),xh()};addEventListener("mousemove",i=>{ms()?yh(i.movementX,i.movementY):tn&&un.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2)});var y2=!1;ir.addEventListener("pointerdown",i=>{if(i.pointerType==="touch"){kt={id:i.pointerId,x:i.clientX,y:i.clientY,d:0,t:performance.now()};return}if(i.button===2){Pi=1;return}if(!i.button){if(!ms()&&!tn&&Ze!=="end"){let e=ir.requestPointerLock?.();if(!e&&!ir.requestPointerLock&&(tn=!0),e?.catch?.(()=>{tn=!0}),Ze!=="title"){y2=!0;return}}tn&&!ms()?Co(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2):Co(0,0)}});document.addEventListener("pointerlockerror",()=>{tn=!0});addEventListener("contextmenu",i=>{i.target===ir&&i.preventDefault()});var kt=null,Pi=0;addEventListener("pointerup",i=>{i.button===2&&(Pi=0),kt?.id===i.pointerId&&(kt.d<12&&performance.now()-kt.t<400&&Co(kt.x/innerWidth*2-1,1-kt.y/innerHeight*2),kt=null)});addEventListener("pointermove",i=>{if(kt?.id!==i.pointerId)return;let e=i.clientX-kt.x,t=i.clientY-kt.y;kt.d+=Math.hypot(e,t),kt.x=i.clientX,kt.y=i.clientY,yh(-e*2.4,-t*2.4)});addEventListener("pointercancel",()=>kt=null);addEventListener("keydown",i=>{i.target?.closest?.("a,button")&&i.key!=="r"||i.ctrlKey||i.metaKey||(ti[i.key]=!0,!i.repeat&&((i.key==="r"||i.key==="R")&&Gl(),(i.key==="m"||i.key==="M")&&(Ll=!Ll),(i.key===" "||i.key==="Enter")&&(i.preventDefault(),Co(0,0)),i.key==="Shift"&&(Pi=1),i.key.startsWith("Arrow")&&i.preventDefault()))});addEventListener("keyup",i=>{ti[i.key]=!1,i.key==="Shift"&&(Pi=0)});Ot("#reload").onclick=Gl;Ot("#zoom").onclick=()=>Pi=Pi?0:1;Ot("#replay").onclick=()=>{Ot("#credits").hidden=!0,rr()};si.guns=[0,1].map(i=>{let e=ut.xr.getController(i),t=El();return t.root.visible=!1,t.root.position.set(0,-.035,.02),e.add(t.root),e.g=t,si.add(e),e.addEventListener("connected",n=>{e.src=n.data,(!si.guns.some(s=>s!==e&&s.g.root.visible)||n.data.handedness==="right")&&ch(e)}),e.addEventListener("disconnected",()=>{t.root.visible=!1,e.src=null}),e.addEventListener("selectstart",()=>{ch(e),e.updateWorldMatrix(!0,!1),ii.ray.origin.setFromMatrixPosition(e.matrixWorld),ii.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld);let n=Nt,s=Ze==="title";xh(),(Nt<n||s)&&t.fire(),e.src?.gamepad?.hapticActuators?.[0]?.pulse?.(.8,80)}),e.addEventListener("squeezestart",Gl),e});function ch(i){for(let e of si.guns)e.g.root.visible=e===i}var Ci=new He(new Fn(.4,12,8),new wt({color:"#a3200f",transparent:!0,opacity:0,side:ft,depthTest:!1,fog:!1}));Ci.renderOrder=8;Ci.visible=!1;mt.add(Ci);ut.xr.setFoveation?.(1);ut.xr.addEventListener("sessionstart",()=>{Io||vh(),document.pointerLockElement&&document.exitPointerLock(),Al.shadow.mapSize.set(1024,1024),Al.shadow.map?.dispose(),Al.shadow.map=null,ni=Qt=0,Ze==="title"&&window.ready&&rr()});ut.xr.addEventListener("sessionend",()=>{mt.position.set(0,Ul,0),Ci.visible=!1,Wl(),Ze==="title"&&window.ready&&rr()});Sn.add(new bi("#fff","#a66",.001));var Wl=()=>{mt.aspect=kl.aspect=innerWidth/innerHeight,ut.setSize(innerWidth,innerHeight),fn.root.position.x=mt.aspect<1?.09:.21};addEventListener("resize",Wl);Wl();function rr(){Ze="title",ne.beat="title",ne.clip=null,dn="";for(let i of Object.keys(Mt))Fl(i)>0&&Ol(i);_s=[],ni=Qt=0,ri=0,ne.part=0,ys.shut(),xn=-1,ph(0),Zt("",Lo("Click to start","Tap to start","Pull the trigger to start"))}var M2=new fo,Qs=new C;function S2(i){if(ne.beat==="intro"&&(ne.t+=i)>=Sl&&vs("mhello"),xn>=0&&xn<Ml+1?(xn+=i,ne.live||(xn=Math.min(xn,Sl+.1)),ps.set(xn)):ps.visible=!1,Ze==="play"||Ze==="dead"){let e=zn(),t=ne.d,n=e?.video;if(ne.live&&!oi&&n){let a=ne.swapped?t.then[0]:0,o=a+(t.hold&&ne.resumed?t.hold[1]-t.hold[0]:0)+n.currentTime;t.hold&&!ne.resumed&&!ne.paused&&n.currentTime>=t.hold[0]&&(n.pause(),ne.paused=!0,ne.t=t.hold[0]),ne.t=ne.paused||n.ended?ne.t+i:Math.max(ne.t,o),ne.paused&&ne.t>=t.hold[1]&&(ne.paused=!1,ne.resumed=!0,n.play().catch(()=>{})),Ze==="play"&&(t.then&&!ne.swapped&&ne.t>=t.then[0]&&(ne.swapped=!0,Vl(t.then[1])),t.die&&ne.t>=t.die?g2():t.next&&ne.t>=t.next[0]&&vs(t.next[1]))}for(;nr.length&&ne.t>=nr[0][0]&&ne.live;)a2(nr.shift()[1],e);ne.signed&&(ne.signed-=i)<=0&&Ze==="play"&&(ne.signed=0,Zt("")),!vn&&ne.d.hit&&!ne.d.down&&ne.d.early&&ne.t>=ne.d.hit[0]&&Ze==="play"&&Zt("DRAW!");let s=Tl[ne.clip],r=s&&n?s.find(a=>n.currentTime>=a[0]&&n.currentTime<a[1])?.[2]:"";dn=Ti&&ne.t<Ti[0]+Ti[1]?Ti[2]:r||(oi?"Loading\u2026":"")}Ze==="end"&&(ne.t+=i,dn=Po()?ne.outro:""),Ze==="dead"&&(ne.dead+=i,ri=Math.min(1,ri+i*1.7),ne.dead>1.4&&(yn=Lo("Shoot to put in another quarter","Tap to put in another quarter","Pull the trigger to put in another quarter")),ne.dead>.4&&Ot("#veil").classList.remove("on")),Mn&&(To-=i,To<=0&&(Nt++,en.shell(),fn.insert(),si.guns.forEach(e=>e.g.insert()),To=.42,yn="",Nt>=6&&(Mn=!1,en.cock())))}ut.setAnimationLoop(()=>{let i=Math.min(M2.getDelta(),.1);S2(i),l2(),r2(),ne.d&&zn()&&zn().home.updateMatrixWorld(),ys.update(i,f2(),ne.live&&(Ze==="play"||Ze==="dead"));let e=i*1.6;if((ti.ArrowLeft||ti.a)&&(ni+=e),(ti.ArrowRight||ti.d)&&(ni-=e),ti.ArrowUp&&(Qt=Math.min(1.2,Qt+e)),ti.ArrowDown&&(Qt=Math.max(-1.2,Qt-e)),tn&&!ms()&&!kt&&Ze==="play"){let s=Math.max(0,Math.abs(un.x)-.45)/.55;ni-=Math.sign(un.x)*s*s*i*3.2;let r=Math.max(0,Math.abs(un.y)-.6)/.4;Qt=Math.max(-1,Math.min(1,Qt+Math.sign(un.y)*r*r*i*1.2))}er+=(Pi-er)*(1-Math.exp(-i*14)),Il*=Math.exp(-i*12);let t=ut.xr.isPresenting,n=ri*ri*(3-2*ri)*(sh?.15:1);if(t?(mt.getWorldDirection(Qs),Qs.y=0,Qs.normalize(),wi.position.copy(mt.getWorldPosition(new C)).addScaledVector(Qs,2.4),wi.position.y+=.35,wi.lookAt(mt.getWorldPosition(new C))):(mt.fov=(mt.aspect<1?72:60)*(1-er*.58),mt.updateProjectionMatrix(),mt.position.set(0,Ul-n*1.25,0),mt.rotation.set(Qt+(sh?0:Il*.02)+n*.25,ni,n*1.1)),wi.visible=t&&!!(vn||yn||dn),Ci.material.opacity=Ze==="dead"?Math.max(0,.75-ne.dead*.5):0,Ci.visible=t&&Ci.material.opacity>0,Ke){let s=Ke.listener,r=mt.getWorldPosition(Qs),a=mt.getWorldDirection(new C);s.positionX?(s.positionX.value=r.x,s.positionY.value=r.y,s.positionZ.value=r.z,s.forwardX.value=a.x,s.forwardY.value=a.y,s.forwardZ.value=a.z):(s.setPosition(r.x,r.y,r.z),s.setOrientation(a.x,a.y,a.z,0,1,0))}Ro.intensity*=Math.exp(-i*22);for(let s of Dl)s.visible&&(s.life-=i,s.v.y-=i*5,s.position.addScaledVector(s.v,i),s.rotation.x+=i*9,s.scale.setScalar(Math.max(.01,s.life*1.6)),s.life<=0&&(s.visible=!1));fn.update(i,Nt,Mn),si.guns.forEach(s=>s.g.update(i,Nt,Mn)),[...mh.children].forEach((s,r)=>s.className=r<Nt?"full":""),document.body.dataset.state=Ze,document.body.classList.toggle("free",tn&&!ms()),Ot("#cross").style.transform=tn&&!ms()&&!hh?`translate(${un.x*innerWidth/2}px,${-un.y*innerHeight/2}px)`:"",t||(fn.root.rotation.set(.04+(tn?un.y*.25:0),.2-(tn?un.x*.3:0),0),fn.root.position.y=-.17-er*.03+Math.sin(performance.now()/900)*.002-n*.3,fn.root.visible=Ze!=="end"&&Ze!=="dead"),ut.clear(),ut.render(Sn,mt),t||(ut.clearDepth(),ut.render(Hl,kl))});Object.assign(window,{cast:Mt,look:(i,e=0)=>{ni=i,Qt=e},renderer:ut,hinge:ys,letters:ps,facts:()=>({titleT:xn,doors:ys.leaves.map(i=>i.key+":"+(i.a*57.3|0)).join(" "),tune:fs?.gain.value,state:Ze,ammo:Nt,loading:Mn,quarters:Ai,run:gt,waiting:oi,free:tn,bodies:_s,chest:zn()&&Bl(zn()).toArray(),clip:ne.clip,t:ne.t,beat:ne.beat,big:vn,small:yn,line:dn})});rr();Zt("MAD DOG 2021","Loading\u2026");Mt.mhello.ready.then(()=>{window.ready=!0,Zt("",Lo("Click to start","Tap to start","Pull the trigger to start"))});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
