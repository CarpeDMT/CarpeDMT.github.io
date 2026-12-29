(()=>{var nu=0,wl=1,iu=2;var nh=1,N0=2,Vn=3,ci=0,mt=1,Yt=2;var ri=0,us=1,Tl=2,Al=3,Rl=4,su=5,Ti=100,ru=101,ou=102,Cl=103,Pl=104,au=200,lu=201,cu=202,hu=203,Xa=204,qa=205,uu=206,du=207,fu=208,pu=209,mu=210,gu=211,_u=212,xu=213,vu=214,yu=0,Mu=1,bu=2,no=3,Su=4,Eu=5,wu=6,Tu=7,ih=0,Au=1,Ru=2,oi=0,Cu=1,Pu=2,Lu=3,Iu=4,Du=5;var sh=300,ps=301,ms=302,Ya=303,Za=304,Oo=306,gs=1e3,bn=1001,Ja=1002,zt=1003,Ll=1004;var ca=1005;var Rt=1006,Uu=1007;var $s=1008;var ai=1009,Nu=1010,Ou=1011,O0=1012,rh=1013,si=1014,Pn=1015,Ks=1016,oh=1017,ah=1018,Ri=1020,Fu=1021,Sn=1023,Bu=1024,zu=1025,Ci=1026,_s=1027,F0=1028,lh=1029,Hu=1030,ch=1031,hh=1033,ha=33776,ua=33777,da=33778,fa=33779,Il=35840,Dl=35841,Ul=35842,Nl=35843,uh=36196,Ol=37492,Fl=37496,Bl=37808,zl=37809,Hl=37810,kl=37811,Vl=37812,Gl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,Jl=37819,$l=37820,Kl=37821,pa=36492,jl=36494,Ql=36495,ku=36283,ec=36284,tc=36285,nc=36286;var io=2300,so=2301,ma=2302,ic=2400,sc=2401,rc=2402;var dh=3e3,Pi=3001,Vu=3200,B0=3201,z0=0,Gu=1,pn="",ut="srgb",Xn="srgb-linear",H0="display-p3",Fo="display-p3-linear",ro="linear",ct="srgb",oo="rec709",ao="p3";var qi=7680;var oc=519,Wu=512,Xu=513,qu=514,fh=515,Yu=516,Zu=517,Ju=518,$u=519,ac=35044;var lc="300 es",$a=1035,Wn=2e3,lo=2001,hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ga=Math.PI/180,Ka=180/Math.PI;function Es(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function Ht(n,e,t){return Math.max(e,Math.min(t,n))}function Ku(n,e){return(n%e+e)%e}function _a(n,e,t){return(1-t)*n+t*e}function cc(n){return(n&n-1)===0&&n!==0}function ja(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],_=i[8],g=s[0],m=s[3],p=s[6],y=s[1],x=s[4],b=s[7],w=s[2],T=s[5],L=s[8];return r[0]=o*g+a*y+l*w,r[3]=o*m+a*x+l*T,r[6]=o*p+a*b+l*L,r[1]=c*g+h*y+u*w,r[4]=c*m+h*x+u*T,r[7]=c*p+h*b+u*L,r[2]=d*g+f*y+_*w,r[5]=d*m+f*x+_*T,r[8]=d*p+f*b+_*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,_=t*u+i*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=u*g,e[1]=(s*c-h*i)*g,e[2]=(a*i-s*o)*g,e[3]=d*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=f*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(xa.makeScale(e,t)),this}rotate(e){return this.premultiply(xa.makeRotation(-e)),this}translate(e,t){return this.premultiply(xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xa=new Xe;function ph(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ju(){let n=co("canvas");return n.style.display="block",n}var hc={};function qs(n){n in hc||(hc[n]=!0,console.warn(n))}var uc=new Xe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),dc=new Xe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Pr={[Xn]:{transfer:ro,primaries:oo,toReference:n=>n,fromReference:n=>n},[ut]:{transfer:ct,primaries:oo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Fo]:{transfer:ro,primaries:ao,toReference:n=>n.applyMatrix3(dc),fromReference:n=>n.applyMatrix3(uc)},[H0]:{transfer:ct,primaries:ao,toReference:n=>n.convertSRGBToLinear().applyMatrix3(dc),fromReference:n=>n.applyMatrix3(uc).convertLinearToSRGB()}},Qu=new Set([Xn,Fo]),nt={enabled:!0,_workingColorSpace:Xn,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(n){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!n},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Qu.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Pr[e].toReference,s=Pr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Pr[n].primaries},getTransfer:function(n){return n===pn?ro:Pr[n].transfer}};function ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function va(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Yi,ho=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Yi===void 0&&(Yi=co("canvas")),Yi.width=e.width,Yi.height=e.height;let i=Yi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=co("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ds(t[i]/255)*255):t[i]=ds(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ed=0,uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Es(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ya(s[o].image)):r.push(ya(s[o]))}else r=ya(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ya(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ho.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var td=0,nn=class n extends hi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=bn,s=bn,r=Rt,o=$s,a=Sn,l=ai,c=n.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Es(),this.name="",this.source=new uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Pi?ut:pn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gs:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gs:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ut?Pi:dh}set encoding(e){qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Pi?ut:pn}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=sh;nn.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,b=(f+1)/2,w=(p+1)/2,T=(h+d)/4,L=(u+g)/4,O=(_+m)/4;return x>b&&x>w?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=T/i,r=L/i):b>w?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=O/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=L/r,s=O/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends hi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(qs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Pi?ut:pn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new uo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Qa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},fo=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var e0=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],_=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=g;return}if(u!==g||l!==d||c!==f||h!==_){let m=1-a,p=l*d+c*f+h*_+u*g,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let w=Math.sqrt(x),T=Math.atan2(w,p*y);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let b=a*y;if(l=l*m+d*b,c=c*m+f*b,h=h*m+_*b,u=u*m+g*b,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+h*u+l*f-c*d,e[t+1]=l*_+h*d+c*u-a*f,e[t+2]=c*_+h*f+a*d-l*u,e[t+3]=h*_-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this._onChangeCallback(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ma.copy(this).projectOnVector(e),this.sub(Ma)}reflect(e){return this.sub(Ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ma=new R,fc=new mn,Yn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lr.copy(i.boundingBox)),Lr.applyMatrix4(e.matrixWorld),this.union(Lr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),Ir.subVectors(this.max,Hs),Zi.subVectors(e.a,Hs),Ji.subVectors(e.b,Hs),$i.subVectors(e.c,Hs),Qn.subVectors(Ji,Zi),ei.subVectors($i,Ji),Mi.subVectors(Zi,$i);let t=[0,-Qn.z,Qn.y,0,-ei.z,ei.y,0,-Mi.z,Mi.y,Qn.z,0,-Qn.x,ei.z,0,-ei.x,Mi.z,0,-Mi.x,-Qn.y,Qn.x,0,-ei.y,ei.x,0,-Mi.y,Mi.x,0];return!ba(t,Zi,Ji,$i,Ir)||(t=[1,0,0,0,1,0,0,0,1],!ba(t,Zi,Ji,$i,Ir))?!1:(Dr.crossVectors(Qn,ei),t=[Dr.x,Dr.y,Dr.z],ba(t,Zi,Ji,$i,Ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Fn=[new R,new R,new R,new R,new R,new R,new R,new R],vn=new R,Lr=new Yn,Zi=new R,Ji=new R,$i=new R,Qn=new R,ei=new R,Mi=new R,Hs=new R,Ir=new R,Dr=new R,bi=new R;function ba(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){bi.fromArray(n,r);let a=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),l=e.dot(bi),c=t.dot(bi),h=i.dot(bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nd=new Yn,ks=new R,Sa=new R,js=class{constructor(e=new R,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):nd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);let t=ks.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ks,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(Sa)),this.expandByPoint(ks.copy(e.center).sub(Sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new R,Ea=new R,Ur=new R,ti=new R,wa=new R,Nr=new R,Ta=new R,xs=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ea.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),ti.copy(this.origin).sub(Ea);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ur),a=ti.dot(this.direction),l=-ti.dot(Ur),c=ti.lengthSq(),h=Math.abs(1-o*o),u,d,f,_;if(h>0)if(u=o*l-a,d=o*a-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ea).addScaledVector(Ur,d),f}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);let i=Bn.dot(this.direction),s=Bn.dot(Bn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,i,s,r){wa.subVectors(t,e),Nr.subVectors(i,e),Ta.crossVectors(wa,Nr);let o=this.direction.dot(Ta),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,e);let l=a*this.direction.dot(Nr.crossVectors(ti,Nr));if(l<0)return null;let c=a*this.direction.dot(wa.cross(ti));if(c<0||l+c>o)return null;let h=-a*ti.dot(Ta);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,_,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,_,g,m)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,_,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),o=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,_=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+_*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,_=c*h,g=c*u;t[0]=d+g*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-_,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,_=c*h,g=c*u;t[0]=d-g*a,t[4]=-o*u,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,_=a*h,g=a*u;t[0]=l*h,t[4]=_*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*h,t[4]=g-d*u,t[8]=_*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+_,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=o*h,t[9]=f*u-_,t[2]=_*u-f,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(id,e,sd)}lookAt(e,t,i){let s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),ni.crossVectors(i,an),ni.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ni.crossVectors(i,an)),ni.normalize(),Or.crossVectors(an,ni),s[0]=ni.x,s[4]=Or.x,s[8]=an.x,s[1]=ni.y,s[5]=Or.y,s[9]=an.y,s[2]=ni.z,s[6]=Or.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],_=i[2],g=i[6],m=i[10],p=i[14],y=i[3],x=i[7],b=i[11],w=i[15],T=s[0],L=s[4],O=s[8],v=s[12],E=s[1],F=s[5],H=s[9],K=s[13],P=s[2],V=s[6],C=s[10],D=s[14],B=s[3],N=s[7],k=s[11],W=s[15];return r[0]=o*T+a*E+l*P+c*B,r[4]=o*L+a*F+l*V+c*N,r[8]=o*O+a*H+l*C+c*k,r[12]=o*v+a*K+l*D+c*W,r[1]=h*T+u*E+d*P+f*B,r[5]=h*L+u*F+d*V+f*N,r[9]=h*O+u*H+d*C+f*k,r[13]=h*v+u*K+d*D+f*W,r[2]=_*T+g*E+m*P+p*B,r[6]=_*L+g*F+m*V+p*N,r[10]=_*O+g*H+m*C+p*k,r[14]=_*v+g*K+m*D+p*W,r[3]=y*T+x*E+b*P+w*B,r[7]=y*L+x*F+b*V+w*N,r[11]=y*O+x*H+b*C+w*k,r[15]=y*v+x*K+b*D+w*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+g*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],_=e[12],g=e[13],m=e[14],p=e[15],y=u*m*c-g*d*c+g*l*f-a*m*f-u*l*p+a*d*p,x=_*d*c-h*m*c-_*l*f+o*m*f+h*l*p-o*d*p,b=h*g*c-_*u*c+_*a*f-o*g*f-h*a*p+o*u*p,w=_*u*l-h*g*l-_*a*d+o*g*d+h*a*m-o*u*m,T=t*y+i*x+s*b+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/T;return e[0]=y*L,e[1]=(g*d*r-u*m*r-g*s*f+i*m*f+u*s*p-i*d*p)*L,e[2]=(a*m*r-g*l*r+g*s*c-i*m*c-a*s*p+i*l*p)*L,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*L,e[4]=x*L,e[5]=(h*m*r-_*d*r+_*s*f-t*m*f-h*s*p+t*d*p)*L,e[6]=(_*l*r-o*m*r-_*s*c+t*m*c+o*s*p-t*l*p)*L,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*L,e[8]=b*L,e[9]=(_*u*r-h*g*r-_*i*f+t*g*f+h*i*p-t*u*p)*L,e[10]=(o*g*r-_*a*r+_*i*c-t*g*c-o*i*p+t*a*p)*L,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*L,e[12]=w*L,e[13]=(h*g*s-_*u*s+_*i*d-t*g*d-h*i*m+t*u*m)*L,e[14]=(_*a*s-o*g*s-_*i*l+t*g*l+o*i*m-t*a*m)*L,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,_=r*u,g=o*h,m=o*u,p=a*u,y=l*c,x=l*h,b=l*u,w=i.x,T=i.y,L=i.z;return s[0]=(1-(g+p))*w,s[1]=(f+b)*w,s[2]=(_-x)*w,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(d+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(_+x)*L,s[9]=(m-y)*L,s[10]=(1-(d+g))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ki.set(s[0],s[1],s[2]).length(),o=Ki.set(s[4],s[5],s[6]).length(),a=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yn.copy(this);let c=1/r,h=1/o,u=1/a;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,t.setFromRotationMatrix(yn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Wn){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,_;if(a===Wn)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===lo)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Wn){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*c,f=(i+s)*h,_,g;if(a===Wn)_=(o+r)*u,g=-2*u;else if(a===lo)_=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ki=new R,yn=new St,id=new R(0,0,0),sd=new R(1,1,1),ni=new R,Or=new R,an=new R,pc=new St,mc=new mn,vs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mc.setFromEuler(this),this.setFromQuaternion(mc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vs.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rd=0,gc=new R,ji=new mn,zn=new St,Fr=new R,Vs=new R,od=new R,ad=new mn,_c=new R(1,0,0),xc=new R(0,1,0),vc=new R(0,0,1),ld={type:"added"},cd={type:"removed"},Gt=class n extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new R,t=new vs,i=new mn,s=new R(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new Xe}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(_c,e)}rotateY(e){return this.rotateOnAxis(xc,e)}rotateZ(e){return this.rotateOnAxis(vc,e)}translateOnAxis(e,t){return gc.copy(e).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_c,e)}translateY(e){return this.translateOnAxis(xc,e)}translateZ(e){return this.translateOnAxis(vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fr.copy(e):Fr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Vs,Fr,this.up):zn.lookAt(Fr,Vs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(zn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ld)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,od),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Gt.DEFAULT_UP=new R(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new R,Hn=new R,Aa=new R,kn=new R,Qi=new R,es=new R,yc=new R,Ra=new R,Ca=new R,Pa=new R,Br=!1,ls=class n{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Mn.subVectors(e,t),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Mn.subVectors(s,t),Hn.subVectors(i,t),Aa.subVectors(e,t);let o=Mn.dot(Mn),a=Mn.dot(Hn),l=Mn.dot(Aa),c=Hn.dot(Hn),h=Hn.dot(Aa),u=o*c-a*a;if(u===0)return r.set(-2,-1,-1);let d=1/u,f=(c*l-a*h)*d,_=(o*h-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,kn),kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getUV(e,t,i,s,r,o,a,l){return Br===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Br=!0),this.getInterpolation(e,t,i,s,r,o,a,l)}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,kn),l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(o,kn.y),l.addScaledVector(a,kn.z),l}static isFrontFacing(e,t,i,s){return Mn.subVectors(i,t),Hn.subVectors(e,t),Mn.cross(Hn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Mn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Br===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Br=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Qi.subVectors(s,i),es.subVectors(r,i),Ra.subVectors(e,i);let l=Qi.dot(Ra),c=es.dot(Ra);if(l<=0&&c<=0)return t.copy(i);Ca.subVectors(e,s);let h=Qi.dot(Ca),u=es.dot(Ca);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Qi,o);Pa.subVectors(e,r);let f=Qi.dot(Pa),_=es.dot(Pa);if(_>=0&&f<=_)return t.copy(r);let g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(es,a);let m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return yc.subVectors(r,s),a=(u-h)/(u-h+(f-_)),t.copy(s).addScaledVector(yc,a);let p=1/(m+g+d);return o=g*p,a=d*p,t.copy(i).addScaledVector(Qi,o).addScaledVector(es,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},zr={h:0,s:0,l:0};function La(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=Ku(e,1),t=Ht(t,0,1),i=Ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=La(o,r,e+1/3),this.g=La(o,r,e),this.b=La(o,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=ut){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let i=mh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return nt.fromWorkingColorSpace(qt.copy(this),e),Math.round(Ht(qt.r*255,0,255))*65536+Math.round(Ht(qt.g*255,0,255))*256+Math.round(Ht(qt.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(qt.copy(this),t);let i=qt.r,s=qt.g,r=qt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=ut){nt.fromWorkingColorSpace(qt.copy(this),e);let t=qt.r,i=qt.g,s=qt.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(zr);let i=_a(ii.h,zr.h,t),s=_a(ii.s,zr.s,t),r=_a(ii.l,zr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Ze;Ze.NAMES=mh;var hd=0,ui=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=us,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=qa,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(i.blending=this.blending),this.side!==ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xa&&(i.blendSrc=this.blendSrc),this.blendDst!==qa&&(i.blendDst=this.blendDst),this.blendEquation!==Ti&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==no&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Et=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bt=new R,Hr=new se,Vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ac,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn('THREE.BufferAttribute: "updateRange" is deprecated and removed in r169. Use "addUpdateRange()" instead.'),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=zs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zs(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zs(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zs(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ac&&(e.usage=this.usage),e}};var po=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var mo=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var ud=0,fn=new St,Ia=new Gt,ts=new R,ln=new Yn,Gs=new Yn,Ut=new R,xt=class n extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ph(e)?mo:po)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,i){return fn.makeTranslation(e,t,i),this.applyMatrix4(fn),this}scale(e,t,i){return fn.makeScale(e,t,i),this.applyMatrix4(fn),this}lookAt(e){return Ia.lookAt(e),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $e(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(e){let i=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(ln.min,Gs.min),ln.expandByPoint(Ut),Ut.addVectors(ln.max,Gs.max),ln.expandByPoint(Ut)):(ln.expandByPoint(Gs.min),ln.expandByPoint(Gs.max))}ln.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ut));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ut.fromBufferAttribute(a,c),l&&(ts.fromBufferAttribute(e,c),Ut.add(ts)),s=Math.max(s,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<a;E++)c[E]=new R,h[E]=new R;let u=new R,d=new R,f=new R,_=new se,g=new se,m=new se,p=new R,y=new R;function x(E,F,H){u.fromArray(s,E*3),d.fromArray(s,F*3),f.fromArray(s,H*3),_.fromArray(o,E*2),g.fromArray(o,F*2),m.fromArray(o,H*2),d.sub(u),f.sub(u),g.sub(_),m.sub(_);let K=1/(g.x*m.y-m.x*g.y);isFinite(K)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-g.y).multiplyScalar(K),y.copy(f).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(K),c[E].add(p),c[F].add(p),c[H].add(p),h[E].add(y),h[F].add(y),h[H].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let E=0,F=b.length;E<F;++E){let H=b[E],K=H.start,P=H.count;for(let V=K,C=K+P;V<C;V+=3)x(i[V+0],i[V+1],i[V+2])}let w=new R,T=new R,L=new R,O=new R;function v(E){L.fromArray(r,E*3),O.copy(L);let F=c[E];w.copy(F),w.sub(L.multiplyScalar(L.dot(F))).normalize(),T.crossVectors(O,F);let K=T.dot(h[E])<0?-1:1;l[E*4]=w.x,l[E*4+1]=w.y,l[E*4+2]=w.z,l[E*4+3]=K}for(let E=0,F=b.length;E<F;++E){let H=b[E],K=H.start,P=H.count;for(let V=K,C=K+P;V<C;V+=3)v(i[V+0]),v(i[V+1]),v(i[V+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[_++]=c[f++]}return new Vt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mc=new St,Si=new xs,kr=new js,bc=new R,ns=new R,is=new R,ss=new R,Da=new R,Vr=new R,Gr=new se,Wr=new se,Xr=new se,Sc=new R,Ec=new R,wc=new R,qr=new R,Yr=new R,Be=class extends Gt{constructor(e=new xt,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Da.fromBufferAttribute(u,e),o?Vr.addScaledVector(Da,h):Vr.addScaledVector(Da.sub(t),h))}t.add(Vr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(kr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(kr,bc)===null||Si.origin.distanceToSquared(bc)>(e.far-e.near)**2))&&(Mc.copy(r).invert(),Si.copy(e.ray).applyMatrix4(Mc),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,w=x;b<w;b+=3){let T=a.getX(b),L=a.getX(b+1),O=a.getX(b+2);s=Zr(this,p,e,i,c,h,u,T,L,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let y=a.getX(m),x=a.getX(m+1),b=a.getX(m+2);s=Zr(this,o,e,i,c,h,u,y,x,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,w=x;b<w;b+=3){let T=b,L=b+1,O=b+2;s=Zr(this,p,e,i,c,h,u,T,L,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let y=m,x=m+1,b=m+2;s=Zr(this,o,e,i,c,h,u,y,x,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function dd(n,e,t,i,s,r,o,a){let l;if(e.side===mt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ci,a),l===null)return null;Yr.copy(a),Yr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Yr);return c<t.near||c>t.far?null:{distance:c,point:Yr.clone(),object:n}}function Zr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ns),n.getVertexPosition(l,is),n.getVertexPosition(c,ss);let h=dd(n,e,t,i,ns,is,ss,qr);if(h){s&&(Gr.fromBufferAttribute(s,a),Wr.fromBufferAttribute(s,l),Xr.fromBufferAttribute(s,c),h.uv=ls.getInterpolation(qr,ns,is,ss,Gr,Wr,Xr,new se)),r&&(Gr.fromBufferAttribute(r,a),Wr.fromBufferAttribute(r,l),Xr.fromBufferAttribute(r,c),h.uv1=ls.getInterpolation(qr,ns,is,ss,Gr,Wr,Xr,new se),h.uv2=h.uv1),o&&(Sc.fromBufferAttribute(o,a),Ec.fromBufferAttribute(o,l),wc.fromBufferAttribute(o,c),h.normal=ls.getInterpolation(qr,ns,is,ss,Sc,Ec,wc,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new R,materialIndex:0};ls.getNormal(ns,is,ss,u.normal),h.face=u}return h}var Nt=class n extends xt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function _(g,m,p,y,x,b,w,T,L,O,v){let E=b/L,F=w/O,H=b/2,K=w/2,P=T/2,V=L+1,C=O+1,D=0,B=0,N=new R;for(let k=0;k<C;k++){let W=k*F-K;for(let ne=0;ne<V;ne++){let G=ne*E-H;N[g]=G*y,N[m]=W*x,N[p]=P,c.push(N.x,N.y,N.z),N[g]=0,N[m]=0,N[p]=T>0?1:-1,h.push(N.x,N.y,N.z),u.push(ne/L),u.push(1-k/O),D+=1}}for(let k=0;k<O;k++)for(let W=0;W<L;W++){let ne=d+W+V*k,G=d+W+V*(k+1),J=d+(W+1)+V*(k+1),te=d+(W+1)+V*k;l.push(ne,G,te),l.push(G,J,te),B+=6}a.addGroup(f,B,v),f+=B,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qt(n){let e={};for(let t=0;t<n.length;t++){let i=ys(n[t]);for(let s in i)e[s]=i[s]}return e}function fd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gh(n){return n.getRenderTarget()===null?n.outputColorSpace:nt.workingColorSpace}var pd={clone:ys,merge:Qt},md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=fd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},go=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Wn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},kt=class extends go{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rs=-90,os=1,t0=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(rs,os,e,t);s.layers=this.layers,this.add(s);let r=new kt(rs,os,e,t);r.layers=this.layers,this.add(r);let o=new kt(rs,os,e,t);o.layers=this.layers,this.add(o);let a=new kt(rs,os,e,t);a.layers=this.layers,this.add(a);let l=new kt(rs,os,e,t);l.layers=this.layers,this.add(l);let c=new kt(rs,os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},_o=class extends nn{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ps,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},n0=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(qs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Pi?ut:pn),this.texture=new _o(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nt(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mt,blending:ri});r.uniforms.tEquirect.value=t;let o=new Be(s,r),a=t.minFilter;return t.minFilter===$s&&(t.minFilter=Rt),new t0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ua=new R,_d=new R,xd=new Xe,Gn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ua.subVectors(i,t).cross(_d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ua),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xd.getNormalMatrix(e),s=this.coplanarPoint(Ua).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new js,Jr=new R,er=class{constructor(e=new Gn,t=new Gn,i=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wn){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],_=s[9],g=s[10],m=s[11],p=s[12],y=s[13],x=s[14],b=s[15];if(i[0].setComponents(l-r,d-c,m-f,b-p).normalize(),i[1].setComponents(l+r,d+c,m+f,b+p).normalize(),i[2].setComponents(l+o,d+h,m+_,b+y).normalize(),i[3].setComponents(l-o,d-h,m-_,b-y).normalize(),i[4].setComponents(l-a,d-u,m-g,b-x).normalize(),t===Wn)i[5].setComponents(l+a,d+u,m+g,b+x).normalize();else if(t===lo)i[5].setComponents(a,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){return Ei.center.set(0,0,0),Ei.radius=.7071067811865476,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Jr.x=s.normal.x>0?e.max.x:e.min.x,Jr.y=s.normal.y>0?e.max.y:e.min.y,Jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _h(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function vd(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,_=n.createBuffer();n.bindBuffer(h,_),n.bufferData(h,u,d),c.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,_=h.updateRanges;if(n.bindBuffer(u,c),f.count===-1&&_.length===0&&n.bufferSubData(u,0,d),_.length!==0){for(let g=0,m=_.length;g<m;g++){let p=_[g];t?n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Zn=class n extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],_=[],g=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let x=0;x<c;x++){let b=x*u-r;_.push(b,-y,0),g.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let x=y+c*p,b=y+c*(p+1),w=y+1+c*(p+1),T=y+1+c*p;f.push(x,b,T),f.push(b,w,T)}this.setIndex(f),this.setAttribute("position",new $e(_,3)),this.setAttribute("normal",new $e(g,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Md=`#ifdef USE_ALPHAHASH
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
#endif`,bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ed=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Td=`#ifdef USE_AOMAP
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
#endif`,Ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rd=`#ifdef USE_BATCHING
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
#endif`,Cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ld=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ud=`#ifdef USE_BUMPMAP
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Gd=`#define PI 3.141592653589793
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
} // validated`,Wd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xd=`vec3 transformedNormal = objectNormal;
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
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kd=`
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
}`,jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lf=`#ifdef USE_GRADIENTMAP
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
}`,cf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ff=`uniform bool receiveShadow;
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
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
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
#endif`,yf=`struct PhysicalMaterial {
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
}`,Mf=`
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ef=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Af=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lf=`#if defined( USE_POINTS_UV )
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
#endif`,If=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Df=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nf=`#ifdef USE_MORPHNORMALS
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
#endif`,Of=`#ifdef USE_MORPHTARGETS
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
#endif`,Ff=`#ifdef USE_MORPHTARGETS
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
#endif`,Bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gf=`#ifdef USE_NORMALMAP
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
#endif`,Wf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$f=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rp=`float getShadowMask() {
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
}`,op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#ifdef USE_TRANSMISSION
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mp=`uniform sampler2D t2D;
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`#include <common>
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
}`,Ap=`#if DEPTH_PACKING == 3200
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
}`,Rp=`#define DISTANCE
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
}`,Cp=`#define DISTANCE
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`uniform float scale;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Np=`uniform vec3 diffuse;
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
}`,Op=`#define LAMBERT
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
}`,Fp=`#define LAMBERT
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
}`,Bp=`#define MATCAP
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
}`,zp=`#define MATCAP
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
}`,Hp=`#define NORMAL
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
}`,kp=`#define NORMAL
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
}`,Vp=`#define PHONG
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
}`,Gp=`#define PHONG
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
}`,Wp=`#define STANDARD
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
}`,Xp=`#define STANDARD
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
}`,qp=`#define TOON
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
}`,Yp=`#define TOON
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
}`,Zp=`uniform float size;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,$p=`#include <common>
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
}`,Kp=`uniform vec3 color;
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
}`,jp=`uniform float rotation;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:yd,alphahash_pars_fragment:Md,alphamap_fragment:bd,alphamap_pars_fragment:Sd,alphatest_fragment:Ed,alphatest_pars_fragment:wd,aomap_fragment:Td,aomap_pars_fragment:Ad,batching_pars_vertex:Rd,batching_vertex:Cd,begin_vertex:Pd,beginnormal_vertex:Ld,bsdfs:Id,iridescence_fragment:Dd,bumpmap_pars_fragment:Ud,clipping_planes_fragment:Nd,clipping_planes_pars_fragment:Od,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:Bd,color_fragment:zd,color_pars_fragment:Hd,color_pars_vertex:kd,color_vertex:Vd,common:Gd,cube_uv_reflection_fragment:Wd,defaultnormal_vertex:Xd,displacementmap_pars_vertex:qd,displacementmap_vertex:Yd,emissivemap_fragment:Zd,emissivemap_pars_fragment:Jd,colorspace_fragment:$d,colorspace_pars_fragment:Kd,envmap_fragment:jd,envmap_common_pars_fragment:Qd,envmap_pars_fragment:ef,envmap_pars_vertex:tf,envmap_physical_pars_fragment:pf,envmap_vertex:nf,fog_vertex:sf,fog_pars_vertex:rf,fog_fragment:of,fog_pars_fragment:af,gradientmap_pars_fragment:lf,lightmap_fragment:cf,lightmap_pars_fragment:hf,lights_lambert_fragment:uf,lights_lambert_pars_fragment:df,lights_pars_begin:ff,lights_toon_fragment:mf,lights_toon_pars_fragment:gf,lights_phong_fragment:_f,lights_phong_pars_fragment:xf,lights_physical_fragment:vf,lights_physical_pars_fragment:yf,lights_fragment_begin:Mf,lights_fragment_maps:bf,lights_fragment_end:Sf,logdepthbuf_fragment:Ef,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:Tf,logdepthbuf_vertex:Af,map_fragment:Rf,map_pars_fragment:Cf,map_particle_fragment:Pf,map_particle_pars_fragment:Lf,metalnessmap_fragment:If,metalnessmap_pars_fragment:Df,morphcolor_vertex:Uf,morphnormal_vertex:Nf,morphtarget_pars_vertex:Of,morphtarget_vertex:Ff,normal_fragment_begin:Bf,normal_fragment_maps:zf,normal_pars_fragment:Hf,normal_pars_vertex:kf,normal_vertex:Vf,normalmap_pars_fragment:Gf,clearcoat_normal_fragment_begin:Wf,clearcoat_normal_fragment_maps:Xf,clearcoat_pars_fragment:qf,iridescence_pars_fragment:Yf,opaque_fragment:Zf,packing:Jf,premultiplied_alpha_fragment:$f,project_vertex:Kf,dithering_fragment:jf,dithering_pars_fragment:Qf,roughnessmap_fragment:ep,roughnessmap_pars_fragment:tp,shadowmap_pars_fragment:np,shadowmap_pars_vertex:ip,shadowmap_vertex:sp,shadowmask_pars_fragment:rp,skinbase_vertex:op,skinning_pars_vertex:ap,skinning_vertex:lp,skinnormal_vertex:cp,specularmap_fragment:hp,specularmap_pars_fragment:up,tonemapping_fragment:dp,tonemapping_pars_fragment:fp,transmission_fragment:pp,transmission_pars_fragment:mp,uv_pars_fragment:gp,uv_pars_vertex:_p,uv_vertex:xp,worldpos_vertex:vp,background_vert:yp,background_frag:Mp,backgroundCube_vert:bp,backgroundCube_frag:Sp,cube_vert:Ep,cube_frag:wp,depth_vert:Tp,depth_frag:Ap,distanceRGBA_vert:Rp,distanceRGBA_frag:Cp,equirect_vert:Pp,equirect_frag:Lp,linedashed_vert:Ip,linedashed_frag:Dp,meshbasic_vert:Up,meshbasic_frag:Np,meshlambert_vert:Op,meshlambert_frag:Fp,meshmatcap_vert:Bp,meshmatcap_frag:zp,meshnormal_vert:Hp,meshnormal_frag:kp,meshphong_vert:Vp,meshphong_frag:Gp,meshphysical_vert:Wp,meshphysical_frag:Xp,meshtoon_vert:qp,meshtoon_frag:Yp,points_vert:Zp,points_frag:Jp,shadow_vert:$p,shadow_frag:Kp,sprite_vert:jp,sprite_frag:Qp},me={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Cn={basic:{uniforms:Qt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Qt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ze(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Qt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Qt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Qt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ze(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Qt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Qt([me.points,me.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Qt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Qt([me.common,me.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Qt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Qt([me.sprite,me.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Qt([me.common,me.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Qt([me.lights,me.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Cn.physical={uniforms:Qt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var $r={r:0,b:0,g:0};function e1(n,e,t,i,s,r,o){let a=new Ze(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function _(m,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?g(a,l):x&&x.isColor&&(g(x,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Oo)?(h===void 0&&(h=new Be(new Nt(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:ys(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:mt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=nt.getTransfer(x.colorSpace)!==ct,(u!==x||d!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Be(new Zn(2,2),new En({name:"BackgroundMaterial",uniforms:ys(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=nt.getTransfer(x.colorSpace)!==ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function g(m,p){m.getRGB($r,gh(n)),i.buffers.color.setClear($r.r,$r.g,$r.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,g(a,l)},render:_}}function t1(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(P,V,C,D,B){let N=!1;if(o){let k=g(D,C,V);c!==k&&(c=k,f(c.object)),N=p(P,D,C,B),N&&y(P,D,C,B)}else{let k=V.wireframe===!0;(c.geometry!==D.id||c.program!==C.id||c.wireframe!==k)&&(c.geometry=D.id,c.program=C.id,c.wireframe=k,N=!0)}B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(N||h)&&(h=!1,O(P,V,C,D),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function _(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function g(P,V,C){let D=C.wireframe===!0,B=a[P.id];B===void 0&&(B={},a[P.id]=B);let N=B[V.id];N===void 0&&(N={},B[V.id]=N);let k=N[D];return k===void 0&&(k=m(d()),N[D]=k),k}function m(P){let V=[],C=[],D=[];for(let B=0;B<s;B++)V[B]=0,C[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:C,attributeDivisors:D,object:P,attributes:{},index:null}}function p(P,V,C,D){let B=c.attributes,N=V.attributes,k=0,W=C.getAttributes();for(let ne in W)if(W[ne].location>=0){let J=B[ne],te=N[ne];if(te===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),J===void 0||J.attribute!==te||te&&J.data!==te.data)return!0;k++}return c.attributesNum!==k||c.index!==D}function y(P,V,C,D){let B={},N=V.attributes,k=0,W=C.getAttributes();for(let ne in W)if(W[ne].location>=0){let J=N[ne];J===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let te={};te.attribute=J,J&&J.data&&(te.data=J.data),B[ne]=te,k++}c.attributes=B,c.attributesNum=k,c.index=D}function x(){let P=c.newAttributes;for(let V=0,C=P.length;V<C;V++)P[V]=0}function b(P){w(P,0)}function w(P,V){let C=c.newAttributes,D=c.enabledAttributes,B=c.attributeDivisors;C[P]=1,D[P]===0&&(n.enableVertexAttribArray(P),D[P]=1),B[P]!==V&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,V),B[P]=V)}function T(){let P=c.newAttributes,V=c.enabledAttributes;for(let C=0,D=V.length;C<D;C++)V[C]!==P[C]&&(n.disableVertexAttribArray(C),V[C]=0)}function L(P,V,C,D,B,N,k){k===!0?n.vertexAttribIPointer(P,V,C,B,N):n.vertexAttribPointer(P,V,C,D,B,N)}function O(P,V,C,D){if(i.isWebGL2===!1&&(P.isInstancedMesh||D.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let B=D.attributes,N=C.getAttributes(),k=V.defaultAttributeValues;for(let W in N){let ne=N[W];if(ne.location>=0){let G=B[W];if(G===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let J=G.normalized,te=G.itemSize,be=t.get(G);if(be===void 0)continue;let _e=be.buffer,Le=be.type,ve=be.bytesPerElement,Te=i.isWebGL2===!0&&(Le===n.INT||Le===n.UNSIGNED_INT||G.gpuType===rh);if(G.isInterleavedBufferAttribute){let Se=G.data,I=Se.stride,oe=G.offset;if(Se.isInstancedInterleavedBuffer){for(let $=0;$<ne.locationSize;$++)w(ne.location+$,Se.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let $=0;$<ne.locationSize;$++)b(ne.location+$);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let $=0;$<ne.locationSize;$++)L(ne.location+$,te/ne.locationSize,Le,J,I*ve,(oe+te/ne.locationSize*$)*ve,Te)}else{if(G.isInstancedBufferAttribute){for(let Se=0;Se<ne.locationSize;Se++)w(ne.location+Se,G.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Se=0;Se<ne.locationSize;Se++)b(ne.location+Se);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let Se=0;Se<ne.locationSize;Se++)L(ne.location+Se,te/ne.locationSize,Le,J,te*ve,te/ne.locationSize*Se*ve,Te)}}else if(k!==void 0){let J=k[W];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(ne.location,J);break;case 3:n.vertexAttrib3fv(ne.location,J);break;case 4:n.vertexAttrib4fv(ne.location,J);break;default:n.vertexAttrib1fv(ne.location,J)}}}}T()}function v(){H();for(let P in a){let V=a[P];for(let C in V){let D=V[C];for(let B in D)_(D[B].object),delete D[B];delete V[C]}delete a[P]}}function E(P){if(a[P.id]===void 0)return;let V=a[P.id];for(let C in V){let D=V[C];for(let B in D)_(D[B].object),delete D[B];delete V[C]}delete a[P.id]}function F(P){for(let V in a){let C=a[V];if(C[P.id]===void 0)continue;let D=C[P.id];for(let B in D)_(D[B].object),delete D[B];delete C[P.id]}}function H(){K(),h=!0,c!==l&&(c=l,f(c.object))}function K(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:H,resetDefaultState:K,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:b,disableUnusedAttributes:T}}function n1(n,e,t,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,_;if(s)f=n,_="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[_](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<d;_++)this.render(h[_],u[_]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];t.update(_,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function i1(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,b=o||e.has("OES_texture_float"),w=x&&b,T=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:b,floatVertexTextures:w,maxSamples:T}}function s1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Gn,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,x=y*4,b=p.clippingState||null;l.value=b,b=h(_,d,x,f);for(let w=0;w!==x;++w)b[w]=t[w];p.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,_){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let p=f+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=f;x!==g;++x,b+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function r1(n){let e=new WeakMap;function t(o,a){return a===Ya?o.mapping=ps:a===Za&&(o.mapping=ms),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ya||a===Za)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new n0(l.height/2);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var xo=class extends go{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cs=4,Tc=[.125,.215,.35,.446,.526,.582],Ai=20,Na=new xo,Ac=new Ze,Oa=null,Fa=0,Ba=0,wi=(1+Math.sqrt(5))/2,as=1/wi,Rc=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,wi,as),new R(0,wi,-as),new R(as,0,wi),new R(-as,0,wi),new R(wi,as,0),new R(-wi,as,0)],vo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Oa=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Oa,Fa,Ba),e.scissorTest=!1,Kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oa=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:Ks,format:Sn,colorSpace:Xn,depthBuffer:!1},s=Cc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cc(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o1(r)),this._blurMaterial=a1(r,e,t)}return s}_compileMaterial(e){let t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,Na)}_sceneToCubeUV(e,t,i,s){let a=new kt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ac),h.toneMapping=oi,h.autoClear=!1;let f=new Et({name:"PMREM.Background",side:mt,depthWrite:!1,depthTest:!1}),_=new Be(new Nt,f),g=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(Ac),g=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Kr(s,y*x,p>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(_,a),h.render(e,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ps||e.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Kr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Na)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Rc[(s-1)%Rc.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Be(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ai-1),g=r/_,m=isFinite(r)?1+Math.floor(h*g):Ai;m>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);let p=[],y=0;for(let L=0;L<Ai;++L){let O=L/g,v=Math.exp(-O*O/2);p.push(v),L===0?y+=v:L<m&&(y+=2*v)}for(let L=0;L<p.length;L++)p[L]=p[L]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-i;let b=this._sizeLods[s],w=3*b*(s>x-cs?s-x+cs:0),T=4*(this._cubeSize-b);Kr(t,w,T,3*b,2*b),l.setRenderTarget(t),l.render(u,Na)}};function o1(n){let e=[],t=[],i=[],s=n,r=n-cs+1+Tc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-cs?l=Tc[o-n+cs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,g=3,m=2,p=1,y=new Float32Array(g*_*f),x=new Float32Array(m*_*f),b=new Float32Array(p*_*f);for(let T=0;T<f;T++){let L=T%3*2/3-1,O=T>2?0:-1,v=[L,O,0,L+2/3,O,0,L+2/3,O+1,0,L,O,0,L+2/3,O+1,0,L,O+1,0];y.set(v,g*_*T),x.set(d,m*_*T);let E=[T,T,T,T,T,T];b.set(E,p*_*T)}let w=new xt;w.setAttribute("position",new Vt(y,g)),w.setAttribute("uv",new Vt(x,m)),w.setAttribute("faceIndex",new Vt(b,p)),e.push(w),s>cs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Cc(n,e,t){let i=new qn(n,e,t);return i.texture.mapping=Oo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function a1(n,e,t){let i=new Float32Array(Ai),s=new R(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:k0(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Pc(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:k0(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Lc(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:k0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function k0(){return`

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
	`}function l1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ya||l===Za,h=l===ps||l===ms;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new vo(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new vo(n));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function c1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function h1(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);for(let _ in d.morphAttributes){let g=d.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let _ in d)e.update(d[_],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let _ in f){let g=f[_];for(let m=0,p=g.length;m<p;m++)e.update(g[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,_=u.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let x=0,b=y.length;x<b;x+=3){let w=y[x+0],T=y[x+1],L=y[x+2];d.push(w,T,T,L,L,w)}}else if(_!==void 0){let y=_.array;g=_.version;for(let x=0,b=y.length/3-1;x<b;x+=3){let w=x+0,T=x+1,L=x+2;d.push(w,T,T,L,L,w)}}else return;let m=new(ph(d)?mo:po)(d,1);m.version=g;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function u1(n,e,t,i){let s=i.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,_){n.drawElements(r,_,a,f*l),t.update(_,r,1)}function u(f,_,g){if(g===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,_,a,f*l,g),t.update(_,r,g)}function d(f,_,g){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<g;p++)this.render(f[p]/l,_[p]);else{m.multiDrawElementsWEBGL(r,_,0,a,f,0,g);let p=0;for(let y=0;y<g;y++)p+=_[y];t.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function d1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function f1(n,e){return n[0]-e[0]}function p1(n,e){return Math.abs(e[1])-Math.abs(n[1])}function m1(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new lt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=f!==void 0?f.length:0,g=r.get(h);if(g===void 0||g.count!==_){let P=function(){H.dispose(),r.delete(h),h.removeEventListener("dispose",P)};g!==void 0&&g.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,w=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],O=0;y===!0&&(O=1),x===!0&&(O=2),b===!0&&(O=3);let v=h.attributes.position.count*O,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let F=new Float32Array(v*E*4*_),H=new fo(F,v,E,_);H.type=Pn,H.needsUpdate=!0;let K=O*4;for(let V=0;V<_;V++){let C=w[V],D=T[V],B=L[V],N=v*E*4*V;for(let k=0;k<C.count;k++){let W=k*K;y===!0&&(o.fromBufferAttribute(C,k),F[N+W+0]=o.x,F[N+W+1]=o.y,F[N+W+2]=o.z,F[N+W+3]=0),x===!0&&(o.fromBufferAttribute(D,k),F[N+W+4]=o.x,F[N+W+5]=o.y,F[N+W+6]=o.z,F[N+W+7]=0),b===!0&&(o.fromBufferAttribute(B,k),F[N+W+8]=o.x,F[N+W+9]=o.y,F[N+W+10]=o.z,F[N+W+11]=B.itemSize===4?o.w:1)}}g={count:_,texture:H,size:new se(v,E)},r.set(h,g),h.addEventListener("dispose",P)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let f=d===void 0?0:d.length,_=i[h.id];if(_===void 0||_.length!==f){_=[];for(let x=0;x<f;x++)_[x]=[x,0];i[h.id]=_}for(let x=0;x<f;x++){let b=_[x];b[0]=x,b[1]=d[x]}_.sort(p1);for(let x=0;x<8;x++)x<f&&_[x][1]?(a[x][0]=_[x][0],a[x][1]=_[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(f1);let g=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let b=a[x],w=b[0],T=b[1];w!==Number.MAX_SAFE_INTEGER&&T?(g&&h.getAttribute("morphTarget"+x)!==g[w]&&h.setAttribute("morphTarget"+x,g[w]),m&&h.getAttribute("morphNormal"+x)!==m[w]&&h.setAttribute("morphNormal"+x,m[w]),s[x]=T,p+=T):(g&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function g1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var yo=class extends nn{constructor(e,t,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Ci,h!==Ci&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ci&&(i=si),i===void 0&&h===_s&&(i=Ri),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:zt,this.minFilter=l!==void 0?l:zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xh=new nn,vh=new yo(1,1);vh.compareFunction=fh;var yh=new fo,Mh=new e0,bh=new _o,Ic=[],Dc=[],Uc=new Float32Array(16),Nc=new Float32Array(9),Oc=new Float32Array(4);function ws(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ic[s];if(r===void 0&&(r=new Float32Array(s),Ic[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ct(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bo(n,e){let t=Dc[e];t===void 0&&(t=new Int32Array(e),Dc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function x1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2fv(this.addr,e),Pt(t,e)}}function v1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;n.uniform3fv(this.addr,e),Pt(t,e)}}function y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4fv(this.addr,e),Pt(t,e)}}function M1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Oc.set(i),n.uniformMatrix2fv(this.addr,!1,Oc),Pt(t,i)}}function b1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Nc.set(i),n.uniformMatrix3fv(this.addr,!1,Nc),Pt(t,i)}}function S1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Uc.set(i),n.uniformMatrix4fv(this.addr,!1,Uc),Pt(t,i)}}function E1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function w1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2iv(this.addr,e),Pt(t,e)}}function T1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3iv(this.addr,e),Pt(t,e)}}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4iv(this.addr,e),Pt(t,e)}}function R1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function C1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2uiv(this.addr,e),Pt(t,e)}}function P1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3uiv(this.addr,e),Pt(t,e)}}function L1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4uiv(this.addr,e),Pt(t,e)}}function I1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?vh:xh;t.setTexture2D(e||r,s)}function D1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Mh,s)}function U1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||bh,s)}function N1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||yh,s)}function O1(n){switch(n){case 5126:return _1;case 35664:return x1;case 35665:return v1;case 35666:return y1;case 35674:return M1;case 35675:return b1;case 35676:return S1;case 5124:case 35670:return E1;case 35667:case 35671:return w1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return R1;case 36294:return C1;case 36295:return P1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return N1}}function F1(n,e){n.uniform1fv(this.addr,e)}function B1(n,e){let t=ws(e,this.size,2);n.uniform2fv(this.addr,t)}function z1(n,e){let t=ws(e,this.size,3);n.uniform3fv(this.addr,t)}function H1(n,e){let t=ws(e,this.size,4);n.uniform4fv(this.addr,t)}function k1(n,e){let t=ws(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function V1(n,e){let t=ws(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function G1(n,e){let t=ws(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function W1(n,e){n.uniform1iv(this.addr,e)}function X1(n,e){n.uniform2iv(this.addr,e)}function q1(n,e){n.uniform3iv(this.addr,e)}function Y1(n,e){n.uniform4iv(this.addr,e)}function Z1(n,e){n.uniform1uiv(this.addr,e)}function J1(n,e){n.uniform2uiv(this.addr,e)}function $1(n,e){n.uniform3uiv(this.addr,e)}function K1(n,e){n.uniform4uiv(this.addr,e)}function j1(n,e,t){let i=this.cache,s=e.length,r=Bo(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||xh,r[o])}function Q1(n,e,t){let i=this.cache,s=e.length,r=Bo(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mh,r[o])}function em(n,e,t){let i=this.cache,s=e.length,r=Bo(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||bh,r[o])}function tm(n,e,t){let i=this.cache,s=e.length,r=Bo(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||yh,r[o])}function nm(n){switch(n){case 5126:return F1;case 35664:return B1;case 35665:return z1;case 35666:return H1;case 35674:return k1;case 35675:return V1;case 35676:return G1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return Z1;case 36294:return J1;case 36295:return $1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return em;case 36289:case 36303:case 36311:case 36292:return tm}}var i0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=O1(t.type)}},s0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nm(t.type)}},r0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},za=/(\w+)(\])?(\[|\.)?/g;function Fc(n,e){n.seq.push(e),n.map[e.id]=e}function im(n,e,t){let i=n.name,s=i.length;for(za.lastIndex=0;;){let r=za.exec(i),o=za.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fc(t,c===void 0?new i0(a,n,e):new s0(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new r0(a),Fc(t,u)),t=u}}}var fs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);im(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Bc(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var sm=37297,rm=0;function om(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function am(n){let e=nt.getPrimaries(nt.workingColorSpace),t=nt.getPrimaries(n),i;switch(e===t?i="":e===ao&&t===oo?i="LinearDisplayP3ToLinearSRGB":e===oo&&t===ao&&(i="LinearSRGBToLinearDisplayP3"),n){case Xn:case Fo:return[i,"LinearTransferOETF"];case ut:case H0:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function zc(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+om(n.getShaderSource(e),o)}else return s}function lm(n,e){let t=am(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function cm(n,e){let t;switch(e){case Cu:t="Linear";break;case Pu:t="Reinhard";break;case Lu:t="OptimizedCineon";break;case Iu:t="ACESFilmic";break;case Du:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function hm(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Xs).join(`
`)}function um(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dm(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Xs(n){return n!==""}function Hc(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function o0(n){return n.replace(fm,mm)}var pm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function mm(n,e){let t=We[e];if(t===void 0){let i=pm.get(e);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return o0(t)}var gm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vc(n){return n.replace(gm,_m)}function _m(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gc(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function xm(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===N0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function vm(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ps:case ms:e="ENVMAP_TYPE_CUBE";break;case Oo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ym(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ms&&(e="ENVMAP_MODE_REFRACTION"),e}function Mm(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ih:e="ENVMAP_BLENDING_MULTIPLY";break;case Au:e="ENVMAP_BLENDING_MIX";break;case Ru:e="ENVMAP_BLENDING_ADD";break}return e}function bm(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Sm(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=xm(t),c=vm(t),h=ym(t),u=Mm(t),d=bm(t),f=t.isWebGL2?"":hm(t),_=um(r),g=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Xs).join(`
`),m.length>0&&(m+=`
`),p=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Xs).join(`
`),p.length>0&&(p+=`
`)):(m=[Gc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),p=[f,Gc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?We.tonemapping_pars_fragment:"",t.toneMapping!==oi?cm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,lm("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xs).join(`
`)),o=o0(o),o=Hc(o,t),o=kc(o,t),a=o0(a),a=Hc(a,t),a=kc(a,t),o=Vc(o),a=Vc(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=y+m+o,b=y+p+a,w=Bc(s,s.VERTEX_SHADER,x),T=Bc(s,s.FRAGMENT_SHADER,b);s.attachShader(g,w),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function L(F){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(g).trim(),K=s.getShaderInfoLog(w).trim(),P=s.getShaderInfoLog(T).trim(),V=!0,C=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,T);else{let D=zc(s,w,"vertex"),B=zc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+D+`
`+B)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(K===""||P==="")&&(C=!1);C&&(F.diagnostics={runnable:V,programLog:H,vertexShader:{log:K,prefix:m},fragmentShader:{log:P,prefix:p}})}s.deleteShader(w),s.deleteShader(T),O=new fs(s,g),v=dm(s,g)}let O;this.getUniforms=function(){return O===void 0&&L(this),O};let v;this.getAttributes=function(){return v===void 0&&L(this),v};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,sm)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}var Em=0,a0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new l0(e),t.set(e,i)),i}},l0=class{constructor(e){this.id=Em++,this.code=e,this.usedTimes=0}};function wm(n,e,t,i,s,r,o){let a=new Qs,l=new a0,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return v===0?"uv":`uv${v}`}function m(v,E,F,H,K){let P=H.fog,V=K.geometry,C=v.isMeshStandardMaterial?H.environment:null,D=(v.isMeshStandardMaterial?t:e).get(v.envMap||C),B=D&&D.mapping===Oo?D.image.height:null,N=_[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let k=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,W=k!==void 0?k.length:0,ne=0;V.morphAttributes.position!==void 0&&(ne=1),V.morphAttributes.normal!==void 0&&(ne=2),V.morphAttributes.color!==void 0&&(ne=3);let G,J,te,be;if(N){let Kt=Cn[N];G=Kt.vertexShader,J=Kt.fragmentShader}else G=v.vertexShader,J=v.fragmentShader,l.update(v),te=l.getVertexShaderID(v),be=l.getFragmentShaderID(v);let _e=n.getRenderTarget(),Le=K.isInstancedMesh===!0,ve=K.isBatchedMesh===!0,Te=!!v.map,Se=!!v.matcap,I=!!D,oe=!!v.aoMap,$=!!v.lightMap,le=!!v.bumpMap,ee=!!v.normalMap,we=!!v.displacementMap,ge=!!v.emissiveMap,ce=!!v.metalnessMap,Ae=!!v.roughnessMap,Ve=v.anisotropy>0,ot=v.clearcoat>0,A=v.iridescence>0,M=v.sheen>0,X=v.transmission>0,ae=Ve&&!!v.anisotropyMap,ie=ot&&!!v.clearcoatMap,he=ot&&!!v.clearcoatNormalMap,Re=ot&&!!v.clearcoatRoughnessMap,fe=A&&!!v.iridescenceMap,xe=A&&!!v.iridescenceThicknessMap,Ue=M&&!!v.sheenColorMap,et=M&&!!v.sheenRoughnessMap,de=!!v.specularMap,tt=!!v.specularColorMap,He=!!v.specularIntensityMap,Ne=X&&!!v.transmissionMap,Pe=X&&!!v.thicknessMap,Ee=!!v.gradientMap,Je=!!v.alphaMap,U=v.alphaTest>0,ye=!!v.alphaHash,ue=!!v.extensions,Q=!!V.attributes.uv1,pe=!!V.attributes.uv2,De=!!V.attributes.uv3,je=oi;return v.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(je=n.toneMapping),{isWebGL2:h,shaderID:N,shaderType:v.type,shaderName:v.name,vertexShader:G,fragmentShader:J,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:ve,instancing:Le,instancingColor:Le&&K.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Xn,map:Te,matcap:Se,envMap:I,envMapMode:I&&D.mapping,envMapCubeUVHeight:B,aoMap:oe,lightMap:$,bumpMap:le,normalMap:ee,displacementMap:d&&we,emissiveMap:ge,normalMapObjectSpace:ee&&v.normalMapType===Gu,normalMapTangentSpace:ee&&v.normalMapType===z0,metalnessMap:ce,roughnessMap:Ae,anisotropy:Ve,anisotropyMap:ae,clearcoat:ot,clearcoatMap:ie,clearcoatNormalMap:he,clearcoatRoughnessMap:Re,iridescence:A,iridescenceMap:fe,iridescenceThicknessMap:xe,sheen:M,sheenColorMap:Ue,sheenRoughnessMap:et,specularMap:de,specularColorMap:tt,specularIntensityMap:He,transmission:X,transmissionMap:Ne,thicknessMap:Pe,gradientMap:Ee,opaque:v.transparent===!1&&v.blending===us,alphaMap:Je,alphaTest:U,alphaHash:ye,combine:v.combine,mapUv:Te&&g(v.map.channel),aoMapUv:oe&&g(v.aoMap.channel),lightMapUv:$&&g(v.lightMap.channel),bumpMapUv:le&&g(v.bumpMap.channel),normalMapUv:ee&&g(v.normalMap.channel),displacementMapUv:we&&g(v.displacementMap.channel),emissiveMapUv:ge&&g(v.emissiveMap.channel),metalnessMapUv:ce&&g(v.metalnessMap.channel),roughnessMapUv:Ae&&g(v.roughnessMap.channel),anisotropyMapUv:ae&&g(v.anisotropyMap.channel),clearcoatMapUv:ie&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&g(v.sheenRoughnessMap.channel),specularMapUv:de&&g(v.specularMap.channel),specularColorMapUv:tt&&g(v.specularColorMap.channel),specularIntensityMapUv:He&&g(v.specularIntensityMap.channel),transmissionMapUv:Ne&&g(v.transmissionMap.channel),thicknessMapUv:Pe&&g(v.thicknessMap.channel),alphaMapUv:Je&&g(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ee||Ve),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUv1s:Q,vertexUv2s:pe,vertexUv3s:De,pointsUvs:K.isPoints===!0&&!!V.attributes.uv&&(Te||Je),fog:!!P,useFog:v.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:K.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ne,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Te&&v.map.isVideoTexture===!0&&nt.getTransfer(v.map.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Yt,flipSided:v.side===mt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:ue&&v.extensions.derivatives===!0,extensionFragDepth:ue&&v.extensions.fragDepth===!0,extensionDrawBuffers:ue&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:ue&&v.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function p(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let F in v.defines)E.push(F),E.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(y(E,v),x(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function y(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function x(v,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function b(v){let E=_[v.type],F;if(E){let H=Cn[E];F=pd.clone(H.uniforms)}else F=v.uniforms;return F}function w(v,E){let F;for(let H=0,K=c.length;H<K;H++){let P=c[H];if(P.cacheKey===E){F=P,++F.usedTimes;break}}return F===void 0&&(F=new Sm(n,E,v,r),c.push(F)),F}function T(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),v.destroy()}}function L(v){l.remove(v)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:w,releaseProgram:T,releaseShaderCache:L,programs:c,dispose:O}}function Tm(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function Am(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Wc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xc(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,_,g,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function a(u,d,f,_,g,m){let p=o(u,d,f,_,g,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,_,g,m){let p=o(u,d,f,_,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Am),i.length>1&&i.sort(d||Wc),s.length>1&&s.sort(d||Wc)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Rm(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Xc,n.set(i,[o])):s>=r.length?(o=new Xc,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Cm(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ze};break;case"SpotLight":t={position:new R,direction:new R,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function Pm(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Lm=0;function Im(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Dm(n,e){let t=new Cm,i=Pm(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new R);let r=new R,o=new St,a=new St;function l(h,u){let d=0,f=0,_=0;for(let H=0;H<9;H++)s.probe[H].set(0,0,0);let g=0,m=0,p=0,y=0,x=0,b=0,w=0,T=0,L=0,O=0,v=0;h.sort(Im);let E=u===!0?Math.PI:1;for(let H=0,K=h.length;H<K;H++){let P=h[H],V=P.color,C=P.intensity,D=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=V.r*C*E,f+=V.g*C*E,_+=V.b*C*E;else if(P.isLightProbe){for(let N=0;N<9;N++)s.probe[N].addScaledVector(P.sh.coefficients[N],C);v++}else if(P.isDirectionalLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity*E),P.castShadow){let k=P.shadow,W=i.get(P);W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,s.directionalShadow[g]=W,s.directionalShadowMap[g]=B,s.directionalShadowMatrix[g]=P.shadow.matrix,b++}s.directional[g]=N,g++}else if(P.isSpotLight){let N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(V).multiplyScalar(C*E),N.distance=D,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,s.spot[p]=N;let k=P.shadow;if(P.map&&(s.spotLightMap[L]=P.map,L++,k.updateMatrices(P),P.castShadow&&O++),s.spotLightMatrix[p]=k.matrix,P.castShadow){let W=i.get(P);W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,s.spotShadow[p]=W,s.spotShadowMap[p]=B,T++}p++}else if(P.isRectAreaLight){let N=t.get(P);N.color.copy(V).multiplyScalar(C),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),s.rectArea[y]=N,y++}else if(P.isPointLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity*E),N.distance=P.distance,N.decay=P.decay,P.castShadow){let k=P.shadow,W=i.get(P);W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,W.shadowCameraNear=k.camera.near,W.shadowCameraFar=k.camera.far,s.pointShadow[m]=W,s.pointShadowMap[m]=B,s.pointShadowMatrix[m]=P.shadow.matrix,w++}s.point[m]=N,m++}else if(P.isHemisphereLight){let N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(C*E),N.groundColor.copy(P.groundColor).multiplyScalar(C*E),s.hemi[x]=N,x++}}y>0&&(e.isWebGL2||n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=me.LTC_FLOAT_1,s.rectAreaLTC2=me.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=me.LTC_HALF_1,s.rectAreaLTC2=me.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=_;let F=s.hash;(F.directionalLength!==g||F.pointLength!==m||F.spotLength!==p||F.rectAreaLength!==y||F.hemiLength!==x||F.numDirectionalShadows!==b||F.numPointShadows!==w||F.numSpotShadows!==T||F.numSpotMaps!==L||F.numLightProbes!==v)&&(s.directional.length=g,s.spot.length=p,s.rectArea.length=y,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=T+L-O,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=v,F.directionalLength=g,F.pointLength=m,F.spotLength=p,F.rectAreaLength=y,F.hemiLength=x,F.numDirectionalShadows=b,F.numPointShadows=w,F.numSpotShadows=T,F.numSpotMaps=L,F.numLightProbes=v,s.version=Lm++)}function c(h,u){let d=0,f=0,_=0,g=0,m=0,p=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let b=h[y];if(b.isDirectionalLight){let w=s.directional[d];w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),d++}else if(b.isSpotLight){let w=s.spot[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),_++}else if(b.isRectAreaLight){let w=s.rectArea[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),a.identity(),o.copy(b.matrixWorld),o.premultiply(p),a.extractRotation(o),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let w=s.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let w=s.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function qc(n,e){let t=new Dm(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){t.setup(i,u)}function c(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Um(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),l;return a===void 0?(l=new qc(n,e),t.set(r,[l])):o>=a.length?(l=new qc(n,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var tr=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},c0=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Nm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Om=`uniform sampler2D shadow_pass;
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
}`;function Fm(n,e,t){let i=new er,s=new se,r=new se,o=new lt,a=new tr({depthPacking:B0}),l=new c0,c={},h=t.maxTextureSize,u={[ci]:mt,[mt]:ci,[Yt]:Yt},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Nm,fragmentShader:Om}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new xt;_.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Be(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nh;let p=this.type;this.render=function(w,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let O=n.getRenderTarget(),v=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ri),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=p!==Vn&&this.type===Vn,K=p===Vn&&this.type!==Vn;for(let P=0,V=w.length;P<V;P++){let C=w[P],D=C.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let B=D.getFrameExtents();if(s.multiply(B),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,D.mapSize.y=r.y)),D.map===null||H===!0||K===!0){let k=this.type!==Vn?{minFilter:zt,magFilter:zt}:{};D.map!==null&&D.map.dispose(),D.map=new qn(s.x,s.y,k),D.map.texture.name=C.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let N=D.getViewportCount();for(let k=0;k<N;k++){let W=D.getViewport(k);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(o),D.updateMatrices(C,k),i=D.getFrustum(),b(T,L,D.camera,C,this.type)}D.isPointLightShadow!==!0&&this.type===Vn&&y(D,L),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(O,v,E)};function y(w,T){let L=e.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new qn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,L,d,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,L,f,g,null)}function x(w,T,L,O){let v=null,E=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)v=E;else if(v=L.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let F=v.uuid,H=T.uuid,K=c[F];K===void 0&&(K={},c[F]=K);let P=K[H];P===void 0&&(P=v.clone(),K[H]=P),v=P}if(v.visible=T.visible,v.wireframe=T.wireframe,O===Vn?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=n.properties.get(v);F.light=L}return v}function b(w,T,L,O,v){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Vn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let H=e.update(w),K=w.material;if(Array.isArray(K)){let P=H.groups;for(let V=0,C=P.length;V<C;V++){let D=P[V],B=K[D.materialIndex];if(B&&B.visible){let N=x(w,B,O,v);w.onBeforeShadow(n,w,T,L,H,N,D),n.renderBufferDirect(L,null,H,N,w,D),w.onAfterShadow(n,w,T,L,H,N,D)}}}else if(K.visible){let P=x(w,K,O,v);w.onBeforeShadow(n,w,T,L,H,P,null),n.renderBufferDirect(L,null,H,P,w,null),w.onAfterShadow(n,w,T,L,H,P,null)}}let F=w.children;for(let H=0,K=F.length;H<K;H++)b(F[H],T,L,O,v)}}function Bm(n,e,t){let i=t.isWebGL2;function s(){let U=!1,ye=new lt,ue=null,Q=new lt(0,0,0,0);return{setMask:function(pe){ue!==pe&&!U&&(n.colorMask(pe,pe,pe,pe),ue=pe)},setLocked:function(pe){U=pe},setClear:function(pe,De,je,It,Kt){Kt===!0&&(pe*=It,De*=It,je*=It),ye.set(pe,De,je,It),Q.equals(ye)===!1&&(n.clearColor(pe,De,je,It),Q.copy(ye))},reset:function(){U=!1,ue=null,Q.set(-1,0,0,0)}}}function r(){let U=!1,ye=null,ue=null,Q=null;return{setTest:function(pe){pe?ve(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(pe){ye!==pe&&!U&&(n.depthMask(pe),ye=pe)},setFunc:function(pe){if(ue!==pe){switch(pe){case yu:n.depthFunc(n.NEVER);break;case Mu:n.depthFunc(n.ALWAYS);break;case bu:n.depthFunc(n.LESS);break;case no:n.depthFunc(n.LEQUAL);break;case Su:n.depthFunc(n.EQUAL);break;case Eu:n.depthFunc(n.GEQUAL);break;case wu:n.depthFunc(n.GREATER);break;case Tu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=pe}},setLocked:function(pe){U=pe},setClear:function(pe){Q!==pe&&(n.clearDepth(pe),Q=pe)},reset:function(){U=!1,ye=null,ue=null,Q=null}}}function o(){let U=!1,ye=null,ue=null,Q=null,pe=null,De=null,je=null,It=null,Kt=null;return{setTest:function(at){U||(at?ve(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(at){ye!==at&&!U&&(n.stencilMask(at),ye=at)},setFunc:function(at,jt,Rn){(ue!==at||Q!==jt||pe!==Rn)&&(n.stencilFunc(at,jt,Rn),ue=at,Q=jt,pe=Rn)},setOp:function(at,jt,Rn){(De!==at||je!==jt||It!==Rn)&&(n.stencilOp(at,jt,Rn),De=at,je=jt,It=Rn)},setLocked:function(at){U=at},setClear:function(at){Kt!==at&&(n.clearStencil(at),Kt=at)},reset:function(){U=!1,ye=null,ue=null,Q=null,pe=null,De=null,je=null,It=null,Kt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},_=new WeakMap,g=[],m=null,p=!1,y=null,x=null,b=null,w=null,T=null,L=null,O=null,v=new Ze(0,0,0),E=0,F=!1,H=null,K=null,P=null,V=null,C=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,N=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=N>=1):k.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=N>=2);let W=null,ne={},G=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),te=new lt().fromArray(G),be=new lt().fromArray(J);function _e(U,ye,ue,Q){let pe=new Uint8Array(4),De=n.createTexture();n.bindTexture(U,De),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<ue;je++)i&&(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)?n.texImage3D(ye,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(ye+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return De}let Le={};Le[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Le[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ve(n.DEPTH_TEST),l.setFunc(no),ge(!1),ce(wl),ve(n.CULL_FACE),ee(ri);function ve(U){d[U]!==!0&&(n.enable(U),d[U]=!0)}function Te(U){d[U]!==!1&&(n.disable(U),d[U]=!1)}function Se(U,ye){return f[U]!==ye?(n.bindFramebuffer(U,ye),f[U]=ye,i&&(U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ye),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ye)),!0):!1}function I(U,ye){let ue=g,Q=!1;if(U)if(ue=_.get(ye),ue===void 0&&(ue=[],_.set(ye,ue)),U.isWebGLMultipleRenderTargets){let pe=U.texture;if(ue.length!==pe.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let De=0,je=pe.length;De<je;De++)ue[De]=n.COLOR_ATTACHMENT0+De;ue.length=pe.length,Q=!0}}else ue[0]!==n.COLOR_ATTACHMENT0&&(ue[0]=n.COLOR_ATTACHMENT0,Q=!0);else ue[0]!==n.BACK&&(ue[0]=n.BACK,Q=!0);Q&&(t.isWebGL2?n.drawBuffers(ue):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ue))}function oe(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let $={[Ti]:n.FUNC_ADD,[ru]:n.FUNC_SUBTRACT,[ou]:n.FUNC_REVERSE_SUBTRACT};if(i)$[Cl]=n.MIN,$[Pl]=n.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&($[Cl]=U.MIN_EXT,$[Pl]=U.MAX_EXT)}let le={[au]:n.ZERO,[lu]:n.ONE,[cu]:n.SRC_COLOR,[Xa]:n.SRC_ALPHA,[mu]:n.SRC_ALPHA_SATURATE,[fu]:n.DST_COLOR,[uu]:n.DST_ALPHA,[hu]:n.ONE_MINUS_SRC_COLOR,[qa]:n.ONE_MINUS_SRC_ALPHA,[pu]:n.ONE_MINUS_DST_COLOR,[du]:n.ONE_MINUS_DST_ALPHA,[gu]:n.CONSTANT_COLOR,[_u]:n.ONE_MINUS_CONSTANT_COLOR,[xu]:n.CONSTANT_ALPHA,[vu]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(U,ye,ue,Q,pe,De,je,It,Kt,at){if(U===ri){p===!0&&(Te(n.BLEND),p=!1);return}if(p===!1&&(ve(n.BLEND),p=!0),U!==su){if(U!==y||at!==F){if((x!==Ti||T!==Ti)&&(n.blendEquation(n.FUNC_ADD),x=Ti,T=Ti),at)switch(U){case us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tl:n.blendFunc(n.ONE,n.ONE);break;case Al:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Al:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,w=null,L=null,O=null,v.set(0,0,0),E=0,y=U,F=at}return}pe=pe||ye,De=De||ue,je=je||Q,(ye!==x||pe!==T)&&(n.blendEquationSeparate($[ye],$[pe]),x=ye,T=pe),(ue!==b||Q!==w||De!==L||je!==O)&&(n.blendFuncSeparate(le[ue],le[Q],le[De],le[je]),b=ue,w=Q,L=De,O=je),(It.equals(v)===!1||Kt!==E)&&(n.blendColor(It.r,It.g,It.b,Kt),v.copy(It),E=Kt),y=U,F=!1}function we(U,ye){U.side===Yt?Te(n.CULL_FACE):ve(n.CULL_FACE);let ue=U.side===mt;ye&&(ue=!ue),ge(ue),U.blending===us&&U.transparent===!1?ee(ri):ee(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);let Q=U.stencilWrite;c.setTest(Q),Q&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(U){H!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),H=U)}function ce(U){U!==nu?(ve(n.CULL_FACE),U!==K&&(U===wl?n.cullFace(n.BACK):U===iu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),K=U}function Ae(U){U!==P&&(B&&n.lineWidth(U),P=U)}function Ve(U,ye,ue){U?(ve(n.POLYGON_OFFSET_FILL),(V!==ye||C!==ue)&&(n.polygonOffset(ye,ue),V=ye,C=ue)):Te(n.POLYGON_OFFSET_FILL)}function ot(U){U?ve(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function A(U){U===void 0&&(U=n.TEXTURE0+D-1),W!==U&&(n.activeTexture(U),W=U)}function M(U,ye,ue){ue===void 0&&(W===null?ue=n.TEXTURE0+D-1:ue=W);let Q=ne[ue];Q===void 0&&(Q={type:void 0,texture:void 0},ne[ue]=Q),(Q.type!==U||Q.texture!==ye)&&(W!==ue&&(n.activeTexture(ue),W=ue),n.bindTexture(U,ye||Le[U]),Q.type=U,Q.texture=ye)}function X(){let U=ne[W];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ae(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function He(U){te.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),te.copy(U))}function Ne(U){be.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),be.copy(U))}function Pe(U,ye){let ue=u.get(ye);ue===void 0&&(ue=new WeakMap,u.set(ye,ue));let Q=ue.get(U);Q===void 0&&(Q=n.getUniformBlockIndex(ye,U.name),ue.set(U,Q))}function Ee(U,ye){let Q=u.get(ye).get(U);h.get(ye)!==Q&&(n.uniformBlockBinding(ye,Q,U.__bindingPointIndex),h.set(ye,Q))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},W=null,ne={},f={},_=new WeakMap,g=[],m=null,p=!1,y=null,x=null,b=null,w=null,T=null,L=null,O=null,v=new Ze(0,0,0),E=0,F=!1,H=null,K=null,P=null,V=null,C=null,te.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ve,disable:Te,bindFramebuffer:Se,drawBuffers:I,useProgram:oe,setBlending:ee,setMaterial:we,setFlipSided:ge,setCullFace:ce,setLineWidth:Ae,setPolygonOffset:Ve,setScissorTest:ot,activeTexture:A,bindTexture:M,unbindTexture:X,compressedTexImage2D:ae,compressedTexImage3D:ie,texImage2D:de,texImage3D:tt,updateUBOMapping:Pe,uniformBlockBinding:Ee,texStorage2D:Ue,texStorage3D:et,texSubImage2D:he,texSubImage3D:Re,compressedTexSubImage2D:fe,compressedTexSubImage3D:xe,scissor:He,viewport:Ne,reset:Je}}function zm(n,e,t,i,s,r,o){let a=s.isWebGL2,l=s.maxTextures,c=s.maxCubemapSize,h=s.maxTextureSize,u=s.maxSamples,d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new WeakMap,g,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(A,M){return p?new OffscreenCanvas(A,M):co("canvas")}function x(A,M,X,ae){let ie=1;if((A.width>ae||A.height>ae)&&(ie=ae/Math.max(A.width,A.height)),ie<1||M===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let he=M?ja:Math.floor,Re=he(ie*A.width),fe=he(ie*A.height);g===void 0&&(g=y(Re,fe));let xe=X?y(Re,fe):g;return xe.width=Re,xe.height=fe,xe.getContext("2d").drawImage(A,0,0,Re,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Re+"x"+fe+")."),xe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function b(A){return cc(A.width)&&cc(A.height)}function w(A){return a?!1:A.wrapS!==bn||A.wrapT!==bn||A.minFilter!==zt&&A.minFilter!==Rt}function T(A,M){return A.generateMipmaps&&M&&A.minFilter!==zt&&A.minFilter!==Rt}function L(A){n.generateMipmap(A)}function O(A,M,X,ae,ie=!1){if(a===!1)return M;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let he=M;if(M===n.RED&&(X===n.FLOAT&&(he=n.R32F),X===n.HALF_FLOAT&&(he=n.R16F),X===n.UNSIGNED_BYTE&&(he=n.R8)),M===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(he=n.R8UI),X===n.UNSIGNED_SHORT&&(he=n.R16UI),X===n.UNSIGNED_INT&&(he=n.R32UI),X===n.BYTE&&(he=n.R8I),X===n.SHORT&&(he=n.R16I),X===n.INT&&(he=n.R32I)),M===n.RG&&(X===n.FLOAT&&(he=n.RG32F),X===n.HALF_FLOAT&&(he=n.RG16F),X===n.UNSIGNED_BYTE&&(he=n.RG8)),M===n.RGBA){let Re=ie?ro:nt.getTransfer(ae);X===n.FLOAT&&(he=n.RGBA32F),X===n.HALF_FLOAT&&(he=n.RGBA16F),X===n.UNSIGNED_BYTE&&(he=Re===ct?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function v(A,M,X){return T(A,X)===!0||A.isFramebufferTexture&&A.minFilter!==zt&&A.minFilter!==Rt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function E(A){return A===zt||A===Ll||A===ca?n.NEAREST:n.LINEAR}function F(A){let M=A.target;M.removeEventListener("dispose",F),K(M),M.isVideoTexture&&_.delete(M)}function H(A){let M=A.target;M.removeEventListener("dispose",H),V(M)}function K(A){let M=i.get(A);if(M.__webglInit===void 0)return;let X=A.source,ae=m.get(X);if(ae){let ie=ae[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&P(A),Object.keys(ae).length===0&&m.delete(X)}i.remove(A)}function P(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let X=A.source,ae=m.get(X);delete ae[M.__cacheKey],o.memory.textures--}function V(A){let M=A.texture,X=i.get(A),ae=i.get(M);if(ae.__webglTexture!==void 0&&(n.deleteTexture(ae.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(X.__webglFramebuffer[ie]))for(let he=0;he<X.__webglFramebuffer[ie].length;he++)n.deleteFramebuffer(X.__webglFramebuffer[ie][he]);else n.deleteFramebuffer(X.__webglFramebuffer[ie]);X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer[ie])}else{if(Array.isArray(X.__webglFramebuffer))for(let ie=0;ie<X.__webglFramebuffer.length;ie++)n.deleteFramebuffer(X.__webglFramebuffer[ie]);else n.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&n.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let ie=0;ie<X.__webglColorRenderbuffer.length;ie++)X.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(X.__webglColorRenderbuffer[ie]);X.__webglDepthRenderbuffer&&n.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let ie=0,he=M.length;ie<he;ie++){let Re=i.get(M[ie]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),o.memory.textures--),i.remove(M[ie])}i.remove(M),i.remove(A)}let C=0;function D(){C=0}function B(){let A=C;return A>=l&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+l),C+=1,A}function N(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function k(A,M){let X=i.get(A);if(A.isVideoTexture&&Ve(A),A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){let ae=A.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ve(X,A,M);return}}t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+M)}function W(A,M){let X=i.get(A);if(A.version>0&&X.__version!==A.version){ve(X,A,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+M)}function ne(A,M){let X=i.get(A);if(A.version>0&&X.__version!==A.version){ve(X,A,M);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+M)}function G(A,M){let X=i.get(A);if(A.version>0&&X.__version!==A.version){Te(X,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+M)}let J={[gs]:n.REPEAT,[bn]:n.CLAMP_TO_EDGE,[Ja]:n.MIRRORED_REPEAT},te={[zt]:n.NEAREST,[Ll]:n.NEAREST_MIPMAP_NEAREST,[ca]:n.NEAREST_MIPMAP_LINEAR,[Rt]:n.LINEAR,[Uu]:n.LINEAR_MIPMAP_NEAREST,[$s]:n.LINEAR_MIPMAP_LINEAR},be={[Wu]:n.NEVER,[$u]:n.ALWAYS,[Xu]:n.LESS,[fh]:n.LEQUAL,[qu]:n.EQUAL,[Ju]:n.GEQUAL,[Yu]:n.GREATER,[Zu]:n.NOTEQUAL};function _e(A,M,X){if(X?(n.texParameteri(A,n.TEXTURE_WRAP_S,J[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,J[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,J[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,te[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,te[M.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(M.wrapS!==bn||M.wrapT!==bn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,E(M.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,E(M.minFilter)),M.minFilter!==zt&&M.minFilter!==Rt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,be[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===zt||M.minFilter!==ca&&M.minFilter!==$s||M.type===Pn&&e.has("OES_texture_float_linear")===!1||a===!1&&M.type===Ks&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||i.get(M).__currentAnisotropy)&&(n.texParameterf(A,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy)}}function Le(A,M){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",F));let ae=M.source,ie=m.get(ae);ie===void 0&&(ie={},m.set(ae,ie));let he=N(M);if(he!==A.__cacheKey){ie[he]===void 0&&(ie[he]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ie[he].usedTimes++;let Re=ie[A.__cacheKey];Re!==void 0&&(ie[A.__cacheKey].usedTimes--,Re.usedTimes===0&&P(M)),A.__cacheKey=he,A.__webglTexture=ie[he].texture}return X}function ve(A,M,X){let ae=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ae=n.TEXTURE_3D);let ie=Le(A,M),he=M.source;t.bindTexture(ae,A.__webglTexture,n.TEXTURE0+X);let Re=i.get(he);if(he.version!==Re.__version||ie===!0){t.activeTexture(n.TEXTURE0+X);let fe=nt.getPrimaries(nt.workingColorSpace),xe=M.colorSpace===pn?null:nt.getPrimaries(M.colorSpace),Ue=M.colorSpace===pn||fe===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let et=w(M)&&b(M.image)===!1,de=x(M.image,et,!1,h);de=ot(M,de);let tt=b(de)||a,He=r.convert(M.format,M.colorSpace),Ne=r.convert(M.type),Pe=O(M.internalFormat,He,Ne,M.colorSpace,M.isVideoTexture);_e(ae,M,tt);let Ee,Je=M.mipmaps,U=a&&M.isVideoTexture!==!0&&Pe!==uh,ye=Re.__version===void 0||ie===!0,ue=v(M,de,tt);if(M.isDepthTexture)Pe=n.DEPTH_COMPONENT,a?M.type===Pn?Pe=n.DEPTH_COMPONENT32F:M.type===si?Pe=n.DEPTH_COMPONENT24:M.type===Ri?Pe=n.DEPTH24_STENCIL8:Pe=n.DEPTH_COMPONENT16:M.type===Pn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Ci&&Pe===n.DEPTH_COMPONENT&&M.type!==O0&&M.type!==si&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=si,Ne=r.convert(M.type)),M.format===_s&&Pe===n.DEPTH_COMPONENT&&(Pe=n.DEPTH_STENCIL,M.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Ri,Ne=r.convert(M.type))),ye&&(U?t.texStorage2D(n.TEXTURE_2D,1,Pe,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Pe,de.width,de.height,0,He,Ne,null));else if(M.isDataTexture)if(Je.length>0&&tt){U&&ye&&t.texStorage2D(n.TEXTURE_2D,ue,Pe,Je[0].width,Je[0].height);for(let Q=0,pe=Je.length;Q<pe;Q++)Ee=Je[Q],U?t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ee.width,Ee.height,He,Ne,Ee.data):t.texImage2D(n.TEXTURE_2D,Q,Pe,Ee.width,Ee.height,0,He,Ne,Ee.data);M.generateMipmaps=!1}else U?(ye&&t.texStorage2D(n.TEXTURE_2D,ue,Pe,de.width,de.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,He,Ne,de.data)):t.texImage2D(n.TEXTURE_2D,0,Pe,de.width,de.height,0,He,Ne,de.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Pe,Je[0].width,Je[0].height,de.depth);for(let Q=0,pe=Je.length;Q<pe;Q++)Ee=Je[Q],M.format!==Sn?He!==null?U?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Ee.width,Ee.height,de.depth,He,Ee.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,Pe,Ee.width,Ee.height,de.depth,0,Ee.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Ee.width,Ee.height,de.depth,He,Ne,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,Pe,Ee.width,Ee.height,de.depth,0,He,Ne,Ee.data)}else{U&&ye&&t.texStorage2D(n.TEXTURE_2D,ue,Pe,Je[0].width,Je[0].height);for(let Q=0,pe=Je.length;Q<pe;Q++)Ee=Je[Q],M.format!==Sn?He!==null?U?t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,Ee.width,Ee.height,He,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,Pe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ee.width,Ee.height,He,Ne,Ee.data):t.texImage2D(n.TEXTURE_2D,Q,Pe,Ee.width,Ee.height,0,He,Ne,Ee.data)}else if(M.isDataArrayTexture)U?(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Pe,de.width,de.height,de.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,He,Ne,de.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,de.width,de.height,de.depth,0,He,Ne,de.data);else if(M.isData3DTexture)U?(ye&&t.texStorage3D(n.TEXTURE_3D,ue,Pe,de.width,de.height,de.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,He,Ne,de.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,de.width,de.height,de.depth,0,He,Ne,de.data);else if(M.isFramebufferTexture){if(ye)if(U)t.texStorage2D(n.TEXTURE_2D,ue,Pe,de.width,de.height);else{let Q=de.width,pe=de.height;for(let De=0;De<ue;De++)t.texImage2D(n.TEXTURE_2D,De,Pe,Q,pe,0,He,Ne,null),Q>>=1,pe>>=1}}else if(Je.length>0&&tt){U&&ye&&t.texStorage2D(n.TEXTURE_2D,ue,Pe,Je[0].width,Je[0].height);for(let Q=0,pe=Je.length;Q<pe;Q++)Ee=Je[Q],U?t.texSubImage2D(n.TEXTURE_2D,Q,0,0,He,Ne,Ee):t.texImage2D(n.TEXTURE_2D,Q,Pe,He,Ne,Ee);M.generateMipmaps=!1}else U?(ye&&t.texStorage2D(n.TEXTURE_2D,ue,Pe,de.width,de.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,He,Ne,de)):t.texImage2D(n.TEXTURE_2D,0,Pe,He,Ne,de);T(M,tt)&&L(ae),Re.__version=he.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Te(A,M,X){if(M.image.length!==6)return;let ae=Le(A,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+X);let he=i.get(ie);if(ie.version!==he.__version||ae===!0){t.activeTexture(n.TEXTURE0+X);let Re=nt.getPrimaries(nt.workingColorSpace),fe=M.colorSpace===pn?null:nt.getPrimaries(M.colorSpace),xe=M.colorSpace===pn||Re===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ue=M.isCompressedTexture||M.image[0].isCompressedTexture,et=M.image[0]&&M.image[0].isDataTexture,de=[];for(let Q=0;Q<6;Q++)!Ue&&!et?de[Q]=x(M.image[Q],!1,!0,c):de[Q]=et?M.image[Q].image:M.image[Q],de[Q]=ot(M,de[Q]);let tt=de[0],He=b(tt)||a,Ne=r.convert(M.format,M.colorSpace),Pe=r.convert(M.type),Ee=O(M.internalFormat,Ne,Pe,M.colorSpace),Je=a&&M.isVideoTexture!==!0,U=he.__version===void 0||ae===!0,ye=v(M,tt,He);_e(n.TEXTURE_CUBE_MAP,M,He);let ue;if(Ue){Je&&U&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Ee,tt.width,tt.height);for(let Q=0;Q<6;Q++){ue=de[Q].mipmaps;for(let pe=0;pe<ue.length;pe++){let De=ue[pe];M.format!==Sn?Ne!==null?Je?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,0,0,De.width,De.height,Ne,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,Ee,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,0,0,De.width,De.height,Ne,Pe,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,Ee,De.width,De.height,0,Ne,Pe,De.data)}}}else{ue=M.mipmaps,Je&&U&&(ue.length>0&&ye++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Ee,de[0].width,de[0].height));for(let Q=0;Q<6;Q++)if(et){Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,de[Q].width,de[Q].height,Ne,Pe,de[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ee,de[Q].width,de[Q].height,0,Ne,Pe,de[Q].data);for(let pe=0;pe<ue.length;pe++){let je=ue[pe].image[Q].image;Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,0,0,je.width,je.height,Ne,Pe,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,Ee,je.width,je.height,0,Ne,Pe,je.data)}}else{Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ne,Pe,de[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ee,Ne,Pe,de[Q]);for(let pe=0;pe<ue.length;pe++){let De=ue[pe];Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,0,0,Ne,Pe,De.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,Ee,Ne,Pe,De.image[Q])}}}T(M,He)&&L(n.TEXTURE_CUBE_MAP),he.__version=ie.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Se(A,M,X,ae,ie,he){let Re=r.convert(X.format,X.colorSpace),fe=r.convert(X.type),xe=O(X.internalFormat,Re,fe,X.colorSpace);if(!i.get(M).__hasExternalTextures){let et=Math.max(1,M.width>>he),de=Math.max(1,M.height>>he);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,xe,et,de,M.depth,0,Re,fe,null):t.texImage2D(ie,he,xe,et,de,0,Re,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Ae(M)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ie,i.get(X).__webglTexture,0,ce(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ie,i.get(X).__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function I(A,M,X){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer&&!M.stencilBuffer){let ae=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(X||Ae(M)){let ie=M.depthTexture;ie&&ie.isDepthTexture&&(ie.type===Pn?ae=n.DEPTH_COMPONENT32F:ie.type===si&&(ae=n.DEPTH_COMPONENT24));let he=ce(M);Ae(M)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,ae,M.width,M.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,he,ae,M.width,M.height)}else n.renderbufferStorage(n.RENDERBUFFER,ae,M.width,M.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(M.depthBuffer&&M.stencilBuffer){let ae=ce(M);X&&Ae(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,n.DEPTH24_STENCIL8,M.width,M.height):Ae(M)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,n.DEPTH24_STENCIL8,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{let ae=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let ie=0;ie<ae.length;ie++){let he=ae[ie],Re=r.convert(he.format,he.colorSpace),fe=r.convert(he.type),xe=O(he.internalFormat,Re,fe,he.colorSpace),Ue=ce(M);X&&Ae(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,xe,M.width,M.height):Ae(M)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,xe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,xe,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);let ae=i.get(M.depthTexture).__webglTexture,ie=ce(M);if(M.depthTexture.format===Ci)Ae(M)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(M.depthTexture.format===_s)Ae(M)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function $(A){let M=i.get(A),X=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");oe(M.__webglFramebuffer,A)}else if(X){M.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ae]),M.__webglDepthbuffer[ae]=n.createRenderbuffer(),I(M.__webglDepthbuffer[ae],A,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=n.createRenderbuffer(),I(M.__webglDepthbuffer,A,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(A,M,X){let ae=i.get(A);M!==void 0&&Se(ae.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&$(A)}function ee(A){let M=A.texture,X=i.get(A),ae=i.get(M);A.addEventListener("dispose",H),A.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=M.version,o.memory.textures++);let ie=A.isWebGLCubeRenderTarget===!0,he=A.isWebGLMultipleRenderTargets===!0,Re=b(A)||a;if(ie){X.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(a&&M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[fe]=[];for(let xe=0;xe<M.mipmaps.length;xe++)X.__webglFramebuffer[fe][xe]=n.createFramebuffer()}else X.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)X.__webglFramebuffer[fe]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(he)if(s.drawBuffers){let fe=A.texture;for(let xe=0,Ue=fe.length;xe<Ue;xe++){let et=i.get(fe[xe]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&Ae(A)===!1){let fe=he?M:[M];X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let xe=0;xe<fe.length;xe++){let Ue=fe[xe];X.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[xe]);let et=r.convert(Ue.format,Ue.colorSpace),de=r.convert(Ue.type),tt=O(Ue.internalFormat,et,de,Ue.colorSpace,A.isXRRenderTarget===!0),He=ce(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,tt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,X.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),I(X.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),_e(n.TEXTURE_CUBE_MAP,M,Re);for(let fe=0;fe<6;fe++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)Se(X.__webglFramebuffer[fe][xe],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,xe);else Se(X.__webglFramebuffer[fe],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);T(M,Re)&&L(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){let fe=A.texture;for(let xe=0,Ue=fe.length;xe<Ue;xe++){let et=fe[xe],de=i.get(et);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),_e(n.TEXTURE_2D,et,Re),Se(X.__webglFramebuffer,A,et,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,0),T(et,Re)&&L(n.TEXTURE_2D)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?fe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(fe,ae.__webglTexture),_e(fe,M,Re),a&&M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)Se(X.__webglFramebuffer[xe],A,M,n.COLOR_ATTACHMENT0,fe,xe);else Se(X.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,fe,0);T(M,Re)&&L(fe),t.unbindTexture()}A.depthBuffer&&$(A)}function we(A){let M=b(A)||a,X=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ae=0,ie=X.length;ae<ie;ae++){let he=X[ae];if(T(he,M)){let Re=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,fe=i.get(he).__webglTexture;t.bindTexture(Re,fe),L(Re),t.unbindTexture()}}}function ge(A){if(a&&A.samples>0&&Ae(A)===!1){let M=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],X=A.width,ae=A.height,ie=n.COLOR_BUFFER_BIT,he=[],Re=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(A),xe=A.isWebGLMultipleRenderTargets===!0;if(xe)for(let Ue=0;Ue<M.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Ue=0;Ue<M.length;Ue++){he.push(n.COLOR_ATTACHMENT0+Ue),A.depthBuffer&&he.push(Re);let et=fe.__ignoreDepthValues!==void 0?fe.__ignoreDepthValues:!1;if(et===!1&&(A.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),xe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Ue]),et===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Re]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Re])),xe){let de=i.get(M[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,X,ae,0,0,X,ae,ie,n.NEAREST),f&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let Ue=0;Ue<M.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Ue]);let et=i.get(M[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,et,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}}function ce(A){return Math.min(u,A.samples)}function Ae(A){let M=i.get(A);return a&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ve(A){let M=o.render.frame;_.get(A)!==M&&(_.set(A,M),A.update())}function ot(A,M){let X=A.colorSpace,ae=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===$a||X!==Xn&&X!==pn&&(nt.getTransfer(X)===ct?a===!1?e.has("EXT_sRGB")===!0&&ae===Sn?(A.format=$a,A.minFilter=Rt,A.generateMipmaps=!1):M=ho.sRGBToLinear(M):(ae!==Sn||ie!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=W,this.setTexture3D=ne,this.setTextureCube=G,this.rebindTextures=le,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Ae}function Hm(n,e,t){let i=t.isWebGL2;function s(r,o=pn){let a,l=nt.getTransfer(o);if(r===ai)return n.UNSIGNED_BYTE;if(r===oh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===ah)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Nu)return n.BYTE;if(r===Ou)return n.SHORT;if(r===O0)return n.UNSIGNED_SHORT;if(r===rh)return n.INT;if(r===si)return n.UNSIGNED_INT;if(r===Pn)return n.FLOAT;if(r===Ks)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Fu)return n.ALPHA;if(r===Sn)return n.RGBA;if(r===Bu)return n.LUMINANCE;if(r===zu)return n.LUMINANCE_ALPHA;if(r===Ci)return n.DEPTH_COMPONENT;if(r===_s)return n.DEPTH_STENCIL;if(r===$a)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===F0)return n.RED;if(r===lh)return n.RED_INTEGER;if(r===Hu)return n.RG;if(r===ch)return n.RG_INTEGER;if(r===hh)return n.RGBA_INTEGER;if(r===ha||r===ua||r===da||r===fa)if(l===ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ha)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ha)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ua)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===da)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===fa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Il||r===Dl||r===Ul||r===Nl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Il)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Dl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ul)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Nl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===uh)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ol||r===Fl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ol)return l===ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Fl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Bl||r===zl||r===Hl||r===kl||r===Vl||r===Gl||r===Wl||r===Xl||r===ql||r===Yl||r===Zl||r===Jl||r===$l||r===Kl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Bl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===zl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Hl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===kl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Vl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Gl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Wl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ql)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Yl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Zl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Jl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$l)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Kl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===pa||r===jl||r===Ql)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===pa)return l===ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===jl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ql)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ku||r===ec||r===tc||r===nc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===pa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===ec)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===tc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===nc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ri?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var h0=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Fe=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(km)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Fe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},u0=class extends hi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null,g=t.getContextAttributes(),m=null,p=null,y=[],x=[],b=new se,w=null,T=new kt;T.layers.enable(1),T.viewport=new lt;let L=new kt;L.layers.enable(2),L.viewport=new lt;let O=[T,L],v=new h0;v.layers.enable(1),v.layers.enable(2);let E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=y[G];return J===void 0&&(J=new Ys,y[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=y[G];return J===void 0&&(J=new Ys,y[G]=J),J.getGripSpace()},this.getHand=function(G){let J=y[G];return J===void 0&&(J=new Ys,y[G]=J),J.getHandSpace()};function H(G){let J=x.indexOf(G.inputSource);if(J===-1)return;let te=y[J];te!==void 0&&(te.update(G.inputSource,G.frame,c||o),te.dispatchEvent({type:G.type,data:G.inputSource}))}function K(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",P);for(let G=0;G<y.length;G++){let J=x[G];J!==null&&(x[G]=null,y[G].disconnect(J))}E=null,F=null,e.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",K),s.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let J={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new qn(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,te=null,be=null;g.depth&&(be=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=g.stencil?_s:Ci,te=g.stencil?Ri:si);let _e={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new qn(d.textureWidth,d.textureHeight,{format:Sn,type:ai,depthTexture:new yo(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let Le=e.properties.get(p);Le.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(G){for(let J=0;J<G.removed.length;J++){let te=G.removed[J],be=x.indexOf(te);be>=0&&(x[be]=null,y[be].disconnect(te))}for(let J=0;J<G.added.length;J++){let te=G.added[J],be=x.indexOf(te);if(be===-1){for(let Le=0;Le<y.length;Le++)if(Le>=x.length){x.push(te),be=Le;break}else if(x[Le]===null){x[Le]=te,be=Le;break}if(be===-1)break}let _e=y[be];_e&&_e.connect(te)}}let V=new R,C=new R;function D(G,J,te){V.setFromMatrixPosition(J.matrixWorld),C.setFromMatrixPosition(te.matrixWorld);let be=V.distanceTo(C),_e=J.projectionMatrix.elements,Le=te.projectionMatrix.elements,ve=_e[14]/(_e[10]-1),Te=_e[14]/(_e[10]+1),Se=(_e[9]+1)/_e[5],I=(_e[9]-1)/_e[5],oe=(_e[8]-1)/_e[0],$=(Le[8]+1)/Le[0],le=ve*oe,ee=ve*$,we=be/(-oe+$),ge=we*-oe;J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ge),G.translateZ(we),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let ce=ve+we,Ae=Te+we,Ve=le-ge,ot=ee+(be-ge),A=Se*Te/Ae*ce,M=I*Te/Ae*ce;G.projectionMatrix.makePerspective(Ve,ot,A,M,ce,Ae),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function B(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;v.near=L.near=T.near=G.near,v.far=L.far=T.far=G.far,(E!==v.near||F!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,F=v.far);let J=G.parent,te=v.cameras;B(v,J);for(let be=0;be<te.length;be++)B(te[be],J);te.length===2?D(v,T,L):v.projectionMatrix.copy(T.projectionMatrix),N(G,v,J)};function N(G,J,te){te===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(te.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ka*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)};let k=null;function W(G,J){if(h=J.getViewerPose(c||o),_=J,h!==null){let te=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let be=!1;te.length!==v.cameras.length&&(v.cameras.length=0,be=!0);for(let _e=0;_e<te.length;_e++){let Le=te[_e],ve=null;if(f!==null)ve=f.getViewport(Le);else{let Se=u.getViewSubImage(d,Le);ve=Se.viewport,_e===0&&(e.setRenderTargetTextures(p,Se.colorTexture,d.ignoreDepthValues?void 0:Se.depthStencilTexture),e.setRenderTarget(p))}let Te=O[_e];Te===void 0&&(Te=new kt,Te.layers.enable(_e),Te.viewport=new lt,O[_e]=Te),Te.matrix.fromArray(Le.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Le.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(ve.x,ve.y,ve.width,ve.height),_e===0&&(v.matrix.copy(Te.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),be===!0&&v.cameras.push(Te)}}for(let te=0;te<y.length;te++){let be=x[te],_e=y[te];be!==null&&_e!==void 0&&_e.update(be,J,c||o)}k&&k(G,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),_=null}let ne=new _h;ne.setAnimationLoop(W),this.setAnimationLoop=function(G){k=G},this.dispose=function(){}}};function Vm(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,gh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===mt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===mt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gm(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let b=x.program;i.uniformBlockBinding(y,b)}function c(y,x){let b=s[y.id];b===void 0&&(_(y),b=h(y),s[y.id]=b,y.addEventListener("dispose",m));let w=x.program;i.updateUBOMapping(y,w);let T=e.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function h(y){let x=u();y.__bindingPointIndex=x;let b=n.createBuffer(),w=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,b),b}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=s[y.id],b=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let T=0,L=b.length;T<L;T++){let O=b[T];if(f(O,T,w)===!0){let v=O.__offset,E=Array.isArray(O.value)?O.value:[O.value],F=0;for(let H=0;H<E.length;H++){let K=E[H],P=g(K);typeof K=="number"?(O.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,v+F,O.__data)):K.isMatrix3?(O.__data[0]=K.elements[0],O.__data[1]=K.elements[1],O.__data[2]=K.elements[2],O.__data[3]=K.elements[0],O.__data[4]=K.elements[3],O.__data[5]=K.elements[4],O.__data[6]=K.elements[5],O.__data[7]=K.elements[0],O.__data[8]=K.elements[6],O.__data[9]=K.elements[7],O.__data[10]=K.elements[8],O.__data[11]=K.elements[0]):(K.toArray(O.__data,F),F+=P.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,v,O.__data)}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,x,b){let w=y.value;if(b[x]===void 0){if(typeof w=="number")b[x]=w;else{let T=Array.isArray(w)?w:[w],L=[];for(let O=0;O<T.length;O++)L.push(T[O].clone());b[x]=L}return!0}else if(typeof w=="number"){if(b[x]!==w)return b[x]=w,!0}else{let T=Array.isArray(b[x])?b[x]:[b[x]],L=Array.isArray(w)?w:[w];for(let O=0;O<T.length;O++){let v=T[O];if(v.equals(L[O])===!1)return v.copy(L[O]),!0}}return!1}function _(y){let x=y.uniforms,b=0,w=16,T=0;for(let L=0,O=x.length;L<O;L++){let v=x[L],E={boundary:0,storage:0},F=Array.isArray(v.value)?v.value:[v.value];for(let H=0,K=F.length;H<K;H++){let P=F[H],V=g(P);E.boundary+=V.boundary,E.storage+=V.storage}if(v.__data=new Float32Array(E.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=b,L>0){T=b%w;let H=w-T;T!==0&&H-E.boundary<0&&(b+=w-T,v.__offset=b)}b+=E.storage}return T=b%w,T>0&&(b+=w-T),y.__size=b,y.__cache={},this}function g(y){let x={boundary:0,storage:0};return typeof y=="number"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var nr=class{constructor(e={}){let{canvas:t=ju(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this._useLegacyLights=!1,this.toneMapping=oi,this.toneMappingExposure=1;let x=this,b=!1,w=0,T=0,L=null,O=-1,v=null,E=new lt,F=new lt,H=null,K=new Ze(0),P=0,V=t.width,C=t.height,D=1,B=null,N=null,k=new lt(0,0,V,C),W=new lt(0,0,V,C),ne=!1,G=new er,J=!1,te=!1,be=null,_e=new St,Le=new se,ve=new R,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Se(){return L===null?D:1}let I=i;function oe(S,z){for(let Y=0;Y<S.length;Y++){let Z=S[Y],q=t.getContext(Z,z);if(q!==null)return q}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r159"),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",ye,!1),I===null){let z=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&z.shift(),I=oe(z,S),I===null)throw oe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let $,le,ee,we,ge,ce,Ae,Ve,ot,A,M,X,ae,ie,he,Re,fe,xe,Ue,et,de,tt,He,Ne;function Pe(){$=new c1(I),le=new i1(I,$,e),$.init(le),tt=new Hm(I,$,le),ee=new Bm(I,$,le),we=new d1(I),ge=new Tm,ce=new zm(I,$,ee,ge,le,tt,we),Ae=new r1(x),Ve=new l1(x),ot=new vd(I,le),He=new t1(I,$,ot,le),A=new h1(I,ot,we,He),M=new g1(I,A,ot,we),Ue=new m1(I,le,ce),Re=new s1(ge),X=new wm(x,Ae,Ve,$,le,He,Re),ae=new Vm(x,ge),ie=new Rm,he=new Um($,le),xe=new e1(x,Ae,Ve,ee,M,d,l),fe=new Fm(x,M,le),Ne=new Gm(I,we,le,ee),et=new n1(I,$,we,le),de=new u1(I,$,we,le),we.programs=X.programs,x.capabilities=le,x.extensions=$,x.properties=ge,x.renderLists=ie,x.shadowMap=fe,x.state=ee,x.info=we}Pe();let Ee=new u0(x,I);this.xr=Ee,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=$.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=$.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(S){S!==void 0&&(D=S,this.setSize(V,C,!1))},this.getSize=function(S){return S.set(V,C)},this.setSize=function(S,z,Y=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,C=z,t.width=Math.floor(S*D),t.height=Math.floor(z*D),Y===!0&&(t.style.width=S+"px",t.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(V*D,C*D).floor()},this.setDrawingBufferSize=function(S,z,Y){V=S,C=z,D=Y,t.width=Math.floor(S*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(E)},this.getViewport=function(S){return S.copy(k)},this.setViewport=function(S,z,Y,Z){S.isVector4?k.set(S.x,S.y,S.z,S.w):k.set(S,z,Y,Z),ee.viewport(E.copy(k).multiplyScalar(D).floor())},this.getScissor=function(S){return S.copy(W)},this.setScissor=function(S,z,Y,Z){S.isVector4?W.set(S.x,S.y,S.z,S.w):W.set(S,z,Y,Z),ee.scissor(F.copy(W).multiplyScalar(D).floor())},this.getScissorTest=function(){return ne},this.setScissorTest=function(S){ee.setScissorTest(ne=S)},this.setOpaqueSort=function(S){B=S},this.setTransparentSort=function(S){N=S},this.getClearColor=function(S){return S.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(S=!0,z=!0,Y=!0){let Z=0;if(S){let q=!1;if(L!==null){let Me=L.texture.format;q=Me===hh||Me===ch||Me===lh}if(q){let Me=L.texture.type,Ce=Me===ai||Me===si||Me===O0||Me===Ri||Me===oh||Me===ah,Ie=xe.getClearColor(),Oe=xe.getClearAlpha(),qe=Ie.r,ke=Ie.g,Ge=Ie.b;Ce?(f[0]=qe,f[1]=ke,f[2]=Ge,f[3]=Oe,I.clearBufferuiv(I.COLOR,0,f)):(_[0]=qe,_[1]=ke,_[2]=Ge,_[3]=Oe,I.clearBufferiv(I.COLOR,0,_))}else Z|=I.COLOR_BUFFER_BIT}z&&(Z|=I.DEPTH_BUFFER_BIT),Y&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ie.dispose(),he.dispose(),ge.dispose(),Ae.dispose(),Ve.dispose(),M.dispose(),He.dispose(),Ne.dispose(),X.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Kt),Ee.removeEventListener("sessionend",at),be&&(be.dispose(),be=null),jt.stop()};function Je(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let S=we.autoReset,z=fe.enabled,Y=fe.autoUpdate,Z=fe.needsUpdate,q=fe.type;Pe(),we.autoReset=S,fe.enabled=z,fe.autoUpdate=Y,fe.needsUpdate=Z,fe.type=q}function ye(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ue(S){let z=S.target;z.removeEventListener("dispose",ue),Q(z)}function Q(S){pe(S),ge.remove(S)}function pe(S){let z=ge.get(S).programs;z!==void 0&&(z.forEach(function(Y){X.releaseProgram(Y)}),S.isShaderMaterial&&X.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,Y,Z,q,Me){z===null&&(z=Te);let Ce=q.isMesh&&q.matrixWorld.determinant()<0,Ie=jh(S,z,Y,Z,q);ee.setMaterial(Z,Ce);let Oe=Y.index,qe=1;if(Z.wireframe===!0){if(Oe=A.getWireframeAttribute(Y),Oe===void 0)return;qe=2}let ke=Y.drawRange,Ge=Y.attributes.position,_t=ke.start*qe,on=(ke.start+ke.count)*qe;Me!==null&&(_t=Math.max(_t,Me.start*qe),on=Math.min(on,(Me.start+Me.count)*qe)),Oe!==null?(_t=Math.max(_t,0),on=Math.min(on,Oe.count)):Ge!=null&&(_t=Math.max(_t,0),on=Math.min(on,Ge.count));let Dt=on-_t;if(Dt<0||Dt===1/0)return;He.setup(q,Z,Ie,Y,Oe);let On,dt=et;if(Oe!==null&&(On=ot.get(Oe),dt=de,dt.setIndex(On)),q.isMesh)Z.wireframe===!0?(ee.setLineWidth(Z.wireframeLinewidth*Se()),dt.setMode(I.LINES)):dt.setMode(I.TRIANGLES);else if(q.isLine){let Ye=Z.linewidth;Ye===void 0&&(Ye=1),ee.setLineWidth(Ye*Se()),q.isLineSegments?dt.setMode(I.LINES):q.isLineLoop?dt.setMode(I.LINE_LOOP):dt.setMode(I.LINE_STRIP)}else q.isPoints?dt.setMode(I.POINTS):q.isSprite&&dt.setMode(I.TRIANGLES);if(q.isBatchedMesh)dt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)dt.renderInstances(_t,Dt,q.count);else if(Y.isInstancedBufferGeometry){let Ye=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ra=Math.min(Y.instanceCount,Ye);dt.renderInstances(_t,Dt,ra)}else dt.render(_t,Dt)};function De(S,z,Y){S.transparent===!0&&S.side===Yt&&S.forceSinglePass===!1?(S.side=mt,S.needsUpdate=!0,Cr(S,z,Y),S.side=ci,S.needsUpdate=!0,Cr(S,z,Y),S.side=Yt):Cr(S,z,Y)}this.compile=function(S,z,Y=null){Y===null&&(Y=S),m=he.get(Y),m.init(),y.push(m),Y.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),S!==Y&&S.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(x._useLegacyLights);let Z=new Set;return S.traverse(function(q){let Me=q.material;if(Me)if(Array.isArray(Me))for(let Ce=0;Ce<Me.length;Ce++){let Ie=Me[Ce];De(Ie,Y,q),Z.add(Ie)}else De(Me,Y,q),Z.add(Me)}),y.pop(),m=null,Z},this.compileAsync=function(S,z,Y=null){let Z=this.compile(S,z,Y);return new Promise(q=>{function Me(){if(Z.forEach(function(Ce){ge.get(Ce).currentProgram.isReady()&&Z.delete(Ce)}),Z.size===0){q(S);return}setTimeout(Me,10)}$.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let je=null;function It(S){je&&je(S)}function Kt(){jt.stop()}function at(){jt.start()}let jt=new _h;jt.setAnimationLoop(It),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(S){je=S,Ee.setAnimationLoop(S),S===null?jt.stop():jt.start()},Ee.addEventListener("sessionstart",Kt),Ee.addEventListener("sessionend",at),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(z),z=Ee.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,z,L),m=he.get(S,y.length),m.init(),y.push(m),_e.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),G.setFromProjectionMatrix(_e),te=this.localClippingEnabled,J=Re.init(this.clippingPlanes,te),g=ie.get(S,p.length),g.init(),p.push(g),Rn(S,z,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(B,N),this.info.render.frame++,J===!0&&Re.beginShadows();let Y=m.state.shadowsArray;if(fe.render(Y,S,z),J===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset(),xe.render(g,S),m.setupLights(x._useLegacyLights),z.isArrayCamera){let Z=z.cameras;for(let q=0,Me=Z.length;q<Me;q++){let Ce=Z[q];vl(g,S,Ce,Ce.viewport)}}else vl(g,S,z);L!==null&&(ce.updateMultisampleRenderTarget(L),ce.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(x,S,z),He.resetDefaultState(),O=-1,v=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function Rn(S,z,Y,Z){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||G.intersectsSprite(S)){Z&&ve.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_e);let Ce=M.update(S),Ie=S.material;Ie.visible&&g.push(S,Ce,Ie,Y,ve.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||G.intersectsObject(S))){let Ce=M.update(S),Ie=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ve.copy(S.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ve.copy(Ce.boundingSphere.center)),ve.applyMatrix4(S.matrixWorld).applyMatrix4(_e)),Array.isArray(Ie)){let Oe=Ce.groups;for(let qe=0,ke=Oe.length;qe<ke;qe++){let Ge=Oe[qe],_t=Ie[Ge.materialIndex];_t&&_t.visible&&g.push(S,Ce,_t,Y,ve.z,Ge)}}else Ie.visible&&g.push(S,Ce,Ie,Y,ve.z,null)}}let Me=S.children;for(let Ce=0,Ie=Me.length;Ce<Ie;Ce++)Rn(Me[Ce],z,Y,Z)}function vl(S,z,Y,Z){let q=S.opaque,Me=S.transmissive,Ce=S.transparent;m.setupLightsView(Y),J===!0&&Re.setGlobalState(x.clippingPlanes,Y),Me.length>0&&Kh(q,Me,z,Y),Z&&ee.viewport(E.copy(Z)),q.length>0&&Rr(q,z,Y),Me.length>0&&Rr(Me,z,Y),Ce.length>0&&Rr(Ce,z,Y),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Kh(S,z,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;let Me=le.isWebGL2;be===null&&(be=new qn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")?Ks:ai,minFilter:$s,samples:Me?4:0})),x.getDrawingBufferSize(Le),Me?be.setSize(Le.x,Le.y):be.setSize(ja(Le.x),ja(Le.y));let Ce=x.getRenderTarget();x.setRenderTarget(be),x.getClearColor(K),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();let Ie=x.toneMapping;x.toneMapping=oi,Rr(S,Y,Z),ce.updateMultisampleRenderTarget(be),ce.updateRenderTargetMipmap(be);let Oe=!1;for(let qe=0,ke=z.length;qe<ke;qe++){let Ge=z[qe],_t=Ge.object,on=Ge.geometry,Dt=Ge.material,On=Ge.group;if(Dt.side===Yt&&_t.layers.test(Z.layers)){let dt=Dt.side;Dt.side=mt,Dt.needsUpdate=!0,yl(_t,Y,Z,on,Dt,On),Dt.side=dt,Dt.needsUpdate=!0,Oe=!0}}Oe===!0&&(ce.updateMultisampleRenderTarget(be),ce.updateRenderTargetMipmap(be)),x.setRenderTarget(Ce),x.setClearColor(K,P),x.toneMapping=Ie}function Rr(S,z,Y){let Z=z.isScene===!0?z.overrideMaterial:null;for(let q=0,Me=S.length;q<Me;q++){let Ce=S[q],Ie=Ce.object,Oe=Ce.geometry,qe=Z===null?Ce.material:Z,ke=Ce.group;Ie.layers.test(Y.layers)&&yl(Ie,z,Y,Oe,qe,ke)}}function yl(S,z,Y,Z,q,Me){S.onBeforeRender(x,z,Y,Z,q,Me),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(x,z,Y,Z,S,Me),q.transparent===!0&&q.side===Yt&&q.forceSinglePass===!1?(q.side=mt,q.needsUpdate=!0,x.renderBufferDirect(Y,z,Z,q,S,Me),q.side=ci,q.needsUpdate=!0,x.renderBufferDirect(Y,z,Z,q,S,Me),q.side=Yt):x.renderBufferDirect(Y,z,Z,q,S,Me),S.onAfterRender(x,z,Y,Z,q,Me)}function Cr(S,z,Y){z.isScene!==!0&&(z=Te);let Z=ge.get(S),q=m.state.lights,Me=m.state.shadowsArray,Ce=q.state.version,Ie=X.getParameters(S,q.state,Me,z,Y),Oe=X.getProgramCacheKey(Ie),qe=Z.programs;Z.environment=S.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(S.isMeshStandardMaterial?Ve:Ae).get(S.envMap||Z.environment),qe===void 0&&(S.addEventListener("dispose",ue),qe=new Map,Z.programs=qe);let ke=qe.get(Oe);if(ke!==void 0){if(Z.currentProgram===ke&&Z.lightsStateVersion===Ce)return bl(S,Ie),ke}else Ie.uniforms=X.getUniforms(S),S.onBuild(Y,Ie,x),S.onBeforeCompile(Ie,x),ke=X.acquireProgram(Ie,Oe),qe.set(Oe,ke),Z.uniforms=Ie.uniforms;let Ge=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ge.clippingPlanes=Re.uniform),bl(S,Ie),Z.needsLights=eu(S),Z.lightsStateVersion=Ce,Z.needsLights&&(Ge.ambientLightColor.value=q.state.ambient,Ge.lightProbe.value=q.state.probe,Ge.directionalLights.value=q.state.directional,Ge.directionalLightShadows.value=q.state.directionalShadow,Ge.spotLights.value=q.state.spot,Ge.spotLightShadows.value=q.state.spotShadow,Ge.rectAreaLights.value=q.state.rectArea,Ge.ltc_1.value=q.state.rectAreaLTC1,Ge.ltc_2.value=q.state.rectAreaLTC2,Ge.pointLights.value=q.state.point,Ge.pointLightShadows.value=q.state.pointShadow,Ge.hemisphereLights.value=q.state.hemi,Ge.directionalShadowMap.value=q.state.directionalShadowMap,Ge.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ge.spotShadowMap.value=q.state.spotShadowMap,Ge.spotLightMatrix.value=q.state.spotLightMatrix,Ge.spotLightMap.value=q.state.spotLightMap,Ge.pointShadowMap.value=q.state.pointShadowMap,Ge.pointShadowMatrix.value=q.state.pointShadowMatrix),Z.currentProgram=ke,Z.uniformsList=null,ke}function Ml(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=fs.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function bl(S,z){let Y=ge.get(S);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function jh(S,z,Y,Z,q){z.isScene!==!0&&(z=Te),ce.resetTextureUnits();let Me=z.fog,Ce=Z.isMeshStandardMaterial?z.environment:null,Ie=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Xn,Oe=(Z.isMeshStandardMaterial?Ve:Ae).get(Z.envMap||Ce),qe=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ke=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ge=!!Y.morphAttributes.position,_t=!!Y.morphAttributes.normal,on=!!Y.morphAttributes.color,Dt=oi;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Dt=x.toneMapping);let On=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,dt=On!==void 0?On.length:0,Ye=ge.get(Z),ra=m.state.lights;if(J===!0&&(te===!0||S!==v)){let dn=S===v&&Z.id===O;Re.setState(Z,S,dn)}let pt=!1;Z.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==ra.state.version||Ye.outputColorSpace!==Ie||q.isBatchedMesh&&Ye.batching===!1||!q.isBatchedMesh&&Ye.batching===!0||q.isInstancedMesh&&Ye.instancing===!1||!q.isInstancedMesh&&Ye.instancing===!0||q.isSkinnedMesh&&Ye.skinning===!1||!q.isSkinnedMesh&&Ye.skinning===!0||q.isInstancedMesh&&Ye.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ye.instancingColor===!1&&q.instanceColor!==null||Ye.envMap!==Oe||Z.fog===!0&&Ye.fog!==Me||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Re.numPlanes||Ye.numIntersection!==Re.numIntersection)||Ye.vertexAlphas!==qe||Ye.vertexTangents!==ke||Ye.morphTargets!==Ge||Ye.morphNormals!==_t||Ye.morphColors!==on||Ye.toneMapping!==Dt||le.isWebGL2===!0&&Ye.morphTargetsCount!==dt)&&(pt=!0):(pt=!0,Ye.__version=Z.version);let vi=Ye.currentProgram;pt===!0&&(vi=Cr(Z,z,q));let Sl=!1,Bs=!1,oa=!1,Wt=vi.getUniforms(),yi=Ye.uniforms;if(ee.useProgram(vi.program)&&(Sl=!0,Bs=!0,oa=!0),Z.id!==O&&(O=Z.id,Bs=!0),Sl||v!==S){Wt.setValue(I,"projectionMatrix",S.projectionMatrix),Wt.setValue(I,"viewMatrix",S.matrixWorldInverse);let dn=Wt.map.cameraPosition;dn!==void 0&&dn.setValue(I,ve.setFromMatrixPosition(S.matrixWorld)),le.logarithmicDepthBuffer&&Wt.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Wt.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Bs=!0,oa=!0)}if(q.isSkinnedMesh){Wt.setOptional(I,q,"bindMatrix"),Wt.setOptional(I,q,"bindMatrixInverse");let dn=q.skeleton;dn&&(le.floatVertexTextures?(dn.boneTexture===null&&dn.computeBoneTexture(),Wt.setValue(I,"boneTexture",dn.boneTexture,ce)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Wt.setOptional(I,q,"batchingTexture"),Wt.setValue(I,"batchingTexture",q._matricesTexture,ce));let aa=Y.morphAttributes;if((aa.position!==void 0||aa.normal!==void 0||aa.color!==void 0&&le.isWebGL2===!0)&&Ue.update(q,Y,vi),(Bs||Ye.receiveShadow!==q.receiveShadow)&&(Ye.receiveShadow=q.receiveShadow,Wt.setValue(I,"receiveShadow",q.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(yi.envMap.value=Oe,yi.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),Bs&&(Wt.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&Qh(yi,oa),Me&&Z.fog===!0&&ae.refreshFogUniforms(yi,Me),ae.refreshMaterialUniforms(yi,Z,D,C,be),fs.upload(I,Ml(Ye),yi,ce)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(fs.upload(I,Ml(Ye),yi,ce),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Wt.setValue(I,"center",q.center),Wt.setValue(I,"modelViewMatrix",q.modelViewMatrix),Wt.setValue(I,"normalMatrix",q.normalMatrix),Wt.setValue(I,"modelMatrix",q.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let dn=Z.uniformsGroups;for(let la=0,tu=dn.length;la<tu;la++)if(le.isWebGL2){let El=dn[la];Ne.update(El,vi),Ne.bind(El,vi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return vi}function Qh(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function eu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,z,Y){ge.get(S.texture).__webglTexture=z,ge.get(S.depthTexture).__webglTexture=Y;let Z=ge.get(S);Z.__hasExternalTextures=!0,Z.__hasExternalTextures&&(Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,z){let Y=ge.get(S);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,Y=0){L=S,w=z,T=Y;let Z=!0,q=null,Me=!1,Ce=!1;if(S){let Oe=ge.get(S);Oe.__useDefaultFramebuffer!==void 0?(ee.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1):Oe.__webglFramebuffer===void 0?ce.setupRenderTarget(S):Oe.__hasExternalTextures&&ce.rebindTextures(S,ge.get(S.texture).__webglTexture,ge.get(S.depthTexture).__webglTexture);let qe=S.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ce=!0);let ke=ge.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ke[z])?q=ke[z][Y]:q=ke[z],Me=!0):le.isWebGL2&&S.samples>0&&ce.useMultisampledRTT(S)===!1?q=ge.get(S).__webglMultisampledFramebuffer:Array.isArray(ke)?q=ke[Y]:q=ke,E.copy(S.viewport),F.copy(S.scissor),H=S.scissorTest}else E.copy(k).multiplyScalar(D).floor(),F.copy(W).multiplyScalar(D).floor(),H=ne;if(ee.bindFramebuffer(I.FRAMEBUFFER,q)&&le.drawBuffers&&Z&&ee.drawBuffers(S,q),ee.viewport(E),ee.scissor(F),ee.setScissorTest(H),Me){let Oe=ge.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Oe.__webglTexture,Y)}else if(Ce){let Oe=ge.get(S.texture),qe=z||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.__webglTexture,Y||0,qe)}O=-1},this.readRenderTargetPixels=function(S,z,Y,Z,q,Me,Ce){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ge.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ie=Ie[Ce]),Ie){ee.bindFramebuffer(I.FRAMEBUFFER,Ie);try{let Oe=S.texture,qe=Oe.format,ke=Oe.type;if(qe!==Sn&&tt.convert(qe)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ge=ke===Ks&&($.has("EXT_color_buffer_half_float")||le.isWebGL2&&$.has("EXT_color_buffer_float"));if(ke!==ai&&tt.convert(ke)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ke===Pn&&(le.isWebGL2||$.has("OES_texture_float")||$.has("WEBGL_color_buffer_float")))&&!Ge){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-Z&&Y>=0&&Y<=S.height-q&&I.readPixels(z,Y,Z,q,tt.convert(qe),tt.convert(ke),Me)}finally{let Oe=L!==null?ge.get(L).__webglFramebuffer:null;ee.bindFramebuffer(I.FRAMEBUFFER,Oe)}}},this.copyFramebufferToTexture=function(S,z,Y=0){let Z=Math.pow(2,-Y),q=Math.floor(z.image.width*Z),Me=Math.floor(z.image.height*Z);ce.setTexture2D(z,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,S.x,S.y,q,Me),ee.unbindTexture()},this.copyTextureToTexture=function(S,z,Y,Z=0){let q=z.image.width,Me=z.image.height,Ce=tt.convert(Y.format),Ie=tt.convert(Y.type);ce.setTexture2D(Y,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Y.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Y.unpackAlignment),z.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Z,S.x,S.y,q,Me,Ce,Ie,z.image.data):z.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Z,S.x,S.y,z.mipmaps[0].width,z.mipmaps[0].height,Ce,z.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,Z,S.x,S.y,Ce,Ie,z.image),Z===0&&Y.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),ee.unbindTexture()},this.copyTextureToTexture3D=function(S,z,Y,Z,q=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Me=S.max.x-S.min.x+1,Ce=S.max.y-S.min.y+1,Ie=S.max.z-S.min.z+1,Oe=tt.convert(Z.format),qe=tt.convert(Z.type),ke;if(Z.isData3DTexture)ce.setTexture3D(Z,0),ke=I.TEXTURE_3D;else if(Z.isDataArrayTexture)ce.setTexture2DArray(Z,0),ke=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Z.unpackAlignment);let Ge=I.getParameter(I.UNPACK_ROW_LENGTH),_t=I.getParameter(I.UNPACK_IMAGE_HEIGHT),on=I.getParameter(I.UNPACK_SKIP_PIXELS),Dt=I.getParameter(I.UNPACK_SKIP_ROWS),On=I.getParameter(I.UNPACK_SKIP_IMAGES),dt=Y.isCompressedTexture?Y.mipmaps[0]:Y.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,dt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,S.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,S.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,S.min.z),Y.isDataTexture||Y.isData3DTexture?I.texSubImage3D(ke,q,z.x,z.y,z.z,Me,Ce,Ie,Oe,qe,dt.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(ke,q,z.x,z.y,z.z,Me,Ce,Ie,Oe,dt.data)):I.texSubImage3D(ke,q,z.x,z.y,z.z,Me,Ce,Ie,Oe,qe,dt),I.pixelStorei(I.UNPACK_ROW_LENGTH,Ge),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_t),I.pixelStorei(I.UNPACK_SKIP_PIXELS,on),I.pixelStorei(I.UNPACK_SKIP_ROWS,Dt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,On),q===0&&Z.generateMipmaps&&I.generateMipmap(ke),ee.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?ce.setTextureCube(S,0):S.isData3DTexture?ce.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ce.setTexture2DArray(S,0):ce.setTexture2D(S,0),ee.unbindTexture()},this.resetState=function(){w=0,T=0,L=null,ee.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===H0?"display-p3":"srgb",t.unpackColorSpace=nt.workingColorSpace===Fo?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ut?Pi:dh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Pi?ut:Xn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},d0=class extends nr{};d0.prototype.isWebGL1Renderer=!0;var Mo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ir=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Ms=class extends nn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=zt,h=zt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bo=class extends nn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:Rt,this.magFilter=r!==void 0?r:Rt,this.generateMipmaps=!1;let h=this;function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var di=class extends nn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new R,s=[],r=[],o=[],a=new R,l=new St;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sr=class extends gn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let i=t||new se,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},f0=class extends sr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function V0(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var jr=new R,Ha=new V0,ka=new V0,Va=new V0,rr=class extends gn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new R){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jr.subVectors(s[0],s[1]).add(s[0]),c=jr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),Ha.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,g,m),ka.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,g,m),Va.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,g,m)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ka.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Va.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ha.calc(l),ka.calc(l),Va.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yc(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Wm(n,e){let t=1-n;return t*t*e}function Xm(n,e){return 2*(1-n)*n*e}function qm(n,e){return n*n*e}function Zs(n,e,t,i){return Wm(n,e)+Xm(n,t)+qm(n,i)}function Ym(n,e){let t=1-n;return t*t*t*e}function Zm(n,e){let t=1-n;return 3*t*t*n*e}function Jm(n,e){return 3*(1-n)*n*n*e}function $m(n,e){return n*n*n*e}function Js(n,e,t,i,s){return Ym(n,e)+Zm(n,t)+Jm(n,i)+$m(n,s)}var So=class extends gn{constructor(e=new se,t=new se,i=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Js(e,s.x,r.x,o.x,a.x),Js(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},p0=class extends gn{constructor(e=new R,t=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new R){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Js(e,s.x,r.x,o.x,a.x),Js(e,s.y,r.y,o.y,a.y),Js(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eo=class extends gn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},m0=class extends gn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends gn{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Zs(e,s.x,r.x,o.x),Zs(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},g0=class extends gn{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Zs(e,s.x,r.x,o.x),Zs(e,s.y,r.y,o.y),Zs(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Yc(a,l.x,c.x,h.x,u.x),Yc(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},_0=Object.freeze({__proto__:null,ArcCurve:f0,CatmullRomCurve3:rr,CubicBezierCurve:So,CubicBezierCurve3:p0,EllipseCurve:sr,LineCurve:Eo,LineCurve3:m0,QuadraticBezierCurve:wo,QuadraticBezierCurve3:g0,SplineCurve:To}),x0=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _0[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new _0[s.type]().fromJSON(s))}return this}},or=class extends x0{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Eo(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new wo(this.currentPoint.clone(),new se(e,t),new se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new So(this.currentPoint.clone(),new se(e,t),new se(i,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new To(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new sr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ar=class n extends xt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ht(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,d=new se,f=new R,_=new R,g=new R,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(_)}for(let y=0;y<=t;y++){let x=i+y*h*s,b=Math.sin(x),w=Math.cos(x);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*b,u.y=e[T].y,u.z=e[T].x*w,o.push(u.x,u.y,u.z),d.x=y/t,d.y=T/(e.length-1),a.push(d.x,d.y);let L=l[3*T+0]*b,O=l[3*T+1],v=l[3*T+0]*w;c.push(L,O,v)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let b=x+y*e.length,w=b,T=b+e.length,L=b+e.length+1,O=b+1;r.push(w,T,O),r.push(L,O,T)}this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("uv",new $e(a,2)),this.setAttribute("normal",new $e(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},fi=class n extends ar{constructor(e=1,t=1,i=4,s=8){let r=new or;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},lr=class n extends xt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new R,h=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class n extends xt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,g=[],m=i/2,p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(f,2));function y(){let b=new R,w=new R,T=0,L=(t-e)/i;for(let O=0;O<=r;O++){let v=[],E=O/r,F=E*(t-e)+e;for(let H=0;H<=s;H++){let K=H/s,P=K*l+a,V=Math.sin(P),C=Math.cos(P);w.x=F*V,w.y=-E*i+m,w.z=F*C,u.push(w.x,w.y,w.z),b.set(V,L,C).normalize(),d.push(b.x,b.y,b.z),f.push(K,1-E),v.push(_++)}g.push(v)}for(let O=0;O<s;O++)for(let v=0;v<r;v++){let E=g[v][O],F=g[v+1][O],H=g[v+1][O+1],K=g[v][O+1];h.push(E,F,K),h.push(F,H,K),T+=6}c.addGroup(p,T,0),p+=T}function x(b){let w=_,T=new se,L=new R,O=0,v=b===!0?e:t,E=b===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),_++;let F=_;for(let H=0;H<=s;H++){let P=H/s*l+a,V=Math.cos(P),C=Math.sin(P);L.x=v*C,L.y=m*E,L.z=v*V,u.push(L.x,L.y,L.z),d.push(0,E,0),T.x=V*.5+.5,T.y=C*.5*E+.5,f.push(T.x,T.y),_++}for(let H=0;H<s;H++){let K=w+H,P=F+H;b===!0?h.push(P,P+1,K):h.push(P+1,P,K),O+=3}c.addGroup(p,O,b===!0?1:2),p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ao=class n extends Ot{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},v0=class n extends xt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new R,b=new R,w=new R;for(let T=0;T<t.length;T+=3)f(t[T+0],x),f(t[T+1],b),f(t[T+2],w),l(x,b,w,y)}function l(y,x,b,w){let T=w+1,L=[];for(let O=0;O<=T;O++){L[O]=[];let v=y.clone().lerp(b,O/T),E=x.clone().lerp(b,O/T),F=T-O;for(let H=0;H<=F;H++)H===0&&O===T?L[O][H]=v:L[O][H]=v.clone().lerp(E,H/F)}for(let O=0;O<T;O++)for(let v=0;v<2*(T-O)-1;v++){let E=Math.floor(v/2);v%2===0?(d(L[O][E+1]),d(L[O+1][E]),d(L[O][E])):(d(L[O][E+1]),d(L[O+1][E+1]),d(L[O+1][E]))}}function c(y){let x=new R;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(y),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function h(){let y=new R;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let b=m(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;o.push(b,1-w)}_(),u()}function u(){for(let y=0;y<o.length;y+=6){let x=o[y+0],b=o[y+2],w=o[y+4],T=Math.max(x,b,w),L=Math.min(x,b,w);T>.9&&L<.1&&(x<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){let b=y*3;x.x=e[b+0],x.y=e[b+1],x.z=e[b+2]}function _(){let y=new R,x=new R,b=new R,w=new R,T=new se,L=new se,O=new se;for(let v=0,E=0;v<r.length;v+=9,E+=6){y.set(r[v+0],r[v+1],r[v+2]),x.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),T.set(o[E+0],o[E+1]),L.set(o[E+2],o[E+3]),O.set(o[E+4],o[E+5]),w.copy(y).add(x).add(b).divideScalar(3);let F=m(w);g(T,E+0,y,F),g(L,E+2,x,F),g(O,E+4,b,F)}}function g(y,x,b,w){w<0&&y.x===1&&(o[x]=y.x-1),b.x===0&&b.z===0&&(o[x]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Jn=class extends or{constructor(e){super(e),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new or().fromJSON(s))}return this}},Km={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Sh(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=n2(n,e,r,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let _=t;_<s;_+=t)u=n[_],d=n[_+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return cr(r,o,t,a,l,f,0),o}};function Sh(n,e,t,i,s){let r,o;if(s===f2(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Zc(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Zc(r,n[r],n[r+1],o);return o&&zo(o,o.next)&&(ur(o),o=o.next),o}function Li(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(zo(t,t.next)||ft(t.prev,t,t.next)===0)){if(ur(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function cr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&a2(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Qm(n,i,s,r):jm(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),ur(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=e2(Li(n),e,t),cr(n,e,t,i,s,r,2)):o===2&&t2(n,e,t,i,s,r):cr(Li(n),e,t,i,s,r,1);break}}}function jm(n){let e=n.prev,t=n,i=n.next;if(ft(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,_=i.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&hs(s,a,r,l,o,c,_.x,_.y)&&ft(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Qm(n,e,t,i){let s=n.prev,r=n,o=n.next;if(ft(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,_=h<u?h<d?h:d:u<d?u:d,g=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=y0(f,_,e,t,i),y=y0(g,m,e,t,i),x=n.prevZ,b=n.nextZ;for(;x&&x.z>=p&&b&&b.z<=y;){if(x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&hs(a,h,l,u,c,d,x.x,x.y)&&ft(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=f&&b.x<=g&&b.y>=_&&b.y<=m&&b!==s&&b!==o&&hs(a,h,l,u,c,d,b.x,b.y)&&ft(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&hs(a,h,l,u,c,d,x.x,x.y)&&ft(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=g&&b.y>=_&&b.y<=m&&b!==s&&b!==o&&hs(a,h,l,u,c,d,b.x,b.y)&&ft(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function e2(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!zo(s,r)&&Eh(s,i,i.next,r)&&hr(s,r)&&hr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),ur(i),ur(i.next),i=n=r),i=i.next}while(i!==n);return Li(i)}function t2(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&h2(o,a)){let l=wh(o,a);o=Li(o,o.next),l=Li(l,l.next),cr(o,e,t,i,s,r,0),cr(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function n2(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Sh(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(c2(c));for(s.sort(i2),r=0;r<s.length;r++)t=s2(s[r],t);return t}function i2(n,e){return n.x-e.x}function s2(n,e){let t=r2(n,e);if(!t)return e;let i=wh(t,n);return Li(i,i.next),Li(t,t.next)}function r2(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&hs(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),hr(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&o2(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function o2(n,e){return ft(n.prev,n,e.prev)<0&&ft(e.next,n,n.next)<0}function a2(n,e,t,i){let s=n;do s.z===0&&(s.z=y0(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,l2(s)}function l2(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function y0(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function c2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function hs(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function h2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!u2(n,e)&&(hr(n,e)&&hr(e,n)&&d2(n,e)&&(ft(n.prev,n,e.prev)||ft(n,e.prev,e))||zo(n,e)&&ft(n.prev,n,n.next)>0&&ft(e.prev,e,e.next)>0)}function ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function zo(n,e){return n.x===e.x&&n.y===e.y}function Eh(n,e,t,i){let s=eo(ft(n,e,t)),r=eo(ft(n,e,i)),o=eo(ft(t,i,n)),a=eo(ft(t,i,e));return!!(s!==r&&o!==a||s===0&&Qr(n,t,e)||r===0&&Qr(n,i,e)||o===0&&Qr(t,n,i)||a===0&&Qr(t,e,i))}function Qr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function eo(n){return n>0?1:n<0?-1:0}function u2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Eh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function hr(n,e){return ft(n.prev,n,n.next)<0?ft(n,e,n.next)>=0&&ft(n,n.prev,e)>=0:ft(n,e,n.prev)<0||ft(n,n.next,e)<0}function d2(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function wh(n,e){let t=new M0(n.i,n.x,n.y),i=new M0(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Zc(n,e,t,i){let s=new M0(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ur(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function M0(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function f2(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var li=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Jc(e),$c(i,e);let o=e.length;t.forEach(Jc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,$c(i,t[l]);let a=Km.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Jc(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function $c(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var bs=class n extends xt{constructor(e=new Jn([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:p2,x,b=!1,w,T,L,O;p&&(x=p.getSpacedPoints(h),b=!0,d=!1,w=p.computeFrenetFrames(h,!1),T=new R,L=new R,O=new R),d||(m=0,f=0,_=0,g=0);let v=a.extractPoints(c),E=v.shape,F=v.holes;if(!li.isClockWise(E)){E=E.reverse();for(let I=0,oe=F.length;I<oe;I++){let $=F[I];li.isClockWise($)&&(F[I]=$.reverse())}}let K=li.triangulateShape(E,F),P=E;for(let I=0,oe=F.length;I<oe;I++){let $=F[I];E=E.concat($)}function V(I,oe,$){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(oe,$)}let C=E.length,D=K.length;function B(I,oe,$){let le,ee,we,ge=I.x-oe.x,ce=I.y-oe.y,Ae=$.x-I.x,Ve=$.y-I.y,ot=ge*ge+ce*ce,A=ge*Ve-ce*Ae;if(Math.abs(A)>Number.EPSILON){let M=Math.sqrt(ot),X=Math.sqrt(Ae*Ae+Ve*Ve),ae=oe.x-ce/M,ie=oe.y+ge/M,he=$.x-Ve/X,Re=$.y+Ae/X,fe=((he-ae)*Ve-(Re-ie)*Ae)/(ge*Ve-ce*Ae);le=ae+ge*fe-I.x,ee=ie+ce*fe-I.y;let xe=le*le+ee*ee;if(xe<=2)return new se(le,ee);we=Math.sqrt(xe/2)}else{let M=!1;ge>Number.EPSILON?Ae>Number.EPSILON&&(M=!0):ge<-Number.EPSILON?Ae<-Number.EPSILON&&(M=!0):Math.sign(ce)===Math.sign(Ve)&&(M=!0),M?(le=-ce,ee=ge,we=Math.sqrt(ot)):(le=ge,ee=ce,we=Math.sqrt(ot/2))}return new se(le/we,ee/we)}let N=[];for(let I=0,oe=P.length,$=oe-1,le=I+1;I<oe;I++,$++,le++)$===oe&&($=0),le===oe&&(le=0),N[I]=B(P[I],P[$],P[le]);let k=[],W,ne=N.concat();for(let I=0,oe=F.length;I<oe;I++){let $=F[I];W=[];for(let le=0,ee=$.length,we=ee-1,ge=le+1;le<ee;le++,we++,ge++)we===ee&&(we=0),ge===ee&&(ge=0),W[le]=B($[le],$[we],$[ge]);k.push(W),ne=ne.concat(W)}for(let I=0;I<m;I++){let oe=I/m,$=f*Math.cos(oe*Math.PI/2),le=_*Math.sin(oe*Math.PI/2)+g;for(let ee=0,we=P.length;ee<we;ee++){let ge=V(P[ee],N[ee],le);_e(ge.x,ge.y,-$)}for(let ee=0,we=F.length;ee<we;ee++){let ge=F[ee];W=k[ee];for(let ce=0,Ae=ge.length;ce<Ae;ce++){let Ve=V(ge[ce],W[ce],le);_e(Ve.x,Ve.y,-$)}}}let G=_+g;for(let I=0;I<C;I++){let oe=d?V(E[I],ne[I],G):E[I];b?(L.copy(w.normals[0]).multiplyScalar(oe.x),T.copy(w.binormals[0]).multiplyScalar(oe.y),O.copy(x[0]).add(L).add(T),_e(O.x,O.y,O.z)):_e(oe.x,oe.y,0)}for(let I=1;I<=h;I++)for(let oe=0;oe<C;oe++){let $=d?V(E[oe],ne[oe],G):E[oe];b?(L.copy(w.normals[I]).multiplyScalar($.x),T.copy(w.binormals[I]).multiplyScalar($.y),O.copy(x[I]).add(L).add(T),_e(O.x,O.y,O.z)):_e($.x,$.y,u/h*I)}for(let I=m-1;I>=0;I--){let oe=I/m,$=f*Math.cos(oe*Math.PI/2),le=_*Math.sin(oe*Math.PI/2)+g;for(let ee=0,we=P.length;ee<we;ee++){let ge=V(P[ee],N[ee],le);_e(ge.x,ge.y,u+$)}for(let ee=0,we=F.length;ee<we;ee++){let ge=F[ee];W=k[ee];for(let ce=0,Ae=ge.length;ce<Ae;ce++){let Ve=V(ge[ce],W[ce],le);b?_e(Ve.x,Ve.y+x[h-1].y,x[h-1].x+$):_e(Ve.x,Ve.y,u+$)}}}J(),te();function J(){let I=s.length/3;if(d){let oe=0,$=C*oe;for(let le=0;le<D;le++){let ee=K[le];Le(ee[2]+$,ee[1]+$,ee[0]+$)}oe=h+m*2,$=C*oe;for(let le=0;le<D;le++){let ee=K[le];Le(ee[0]+$,ee[1]+$,ee[2]+$)}}else{for(let oe=0;oe<D;oe++){let $=K[oe];Le($[2],$[1],$[0])}for(let oe=0;oe<D;oe++){let $=K[oe];Le($[0]+C*h,$[1]+C*h,$[2]+C*h)}}i.addGroup(I,s.length/3-I,0)}function te(){let I=s.length/3,oe=0;be(P,oe),oe+=P.length;for(let $=0,le=F.length;$<le;$++){let ee=F[$];be(ee,oe),oe+=ee.length}i.addGroup(I,s.length/3-I,1)}function be(I,oe){let $=I.length;for(;--$>=0;){let le=$,ee=$-1;ee<0&&(ee=I.length-1);for(let we=0,ge=h+m*2;we<ge;we++){let ce=C*we,Ae=C*(we+1),Ve=oe+le+ce,ot=oe+ee+ce,A=oe+ee+Ae,M=oe+le+Ae;ve(Ve,ot,A,M)}}}function _e(I,oe,$){l.push(I),l.push(oe),l.push($)}function Le(I,oe,$){Te(I),Te(oe),Te($);let le=s.length/3,ee=y.generateTopUV(i,s,le-3,le-2,le-1);Se(ee[0]),Se(ee[1]),Se(ee[2])}function ve(I,oe,$,le){Te(I),Te(oe),Te(le),Te(oe),Te($),Te(le);let ee=s.length/3,we=y.generateSideWallUV(i,s,ee-6,ee-3,ee-2,ee-1);Se(we[0]),Se(we[1]),Se(we[3]),Se(we[1]),Se(we[2]),Se(we[3])}function Te(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function Se(I){r.push(I.x),r.push(I.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return m2(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _0[s.type]().fromJSON(s)),new n(i,e.options)}},p2={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],_=e[s*3+2],g=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-u),new se(d,1-_),new se(g,1-p)]:[new se(a,1-l),new se(h,1-u),new se(f,1-_),new se(m,1-p)]}};function m2(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ro=class n extends xt{constructor(e=new Jn([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,_=d.holes;li.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=_.length;m<p;m++){let y=_[m];li.isClockWise(y)===!0&&(_[m]=y.reverse())}let g=li.triangulateShape(f,_);for(let m=0,p=_.length;m<p;m++){let y=_[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=g.length;m<p;m++){let y=g[m],x=y[0]+u,b=y[1]+u,w=y[2]+u;i.push(x,b,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return g2(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function g2(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var wn=class n extends xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,d=new R,f=[],_=[],g=[],m=[];for(let p=0;p<=i;p++){let y=[],x=p/i,b=0;p===0&&o===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){let T=w/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+x*a),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(T+b,1-x),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let x=h[p][y+1],b=h[p][y],w=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&f.push(x,b,T),(p!==i-1||l<Math.PI)&&f.push(b,w,T)}this.setIndex(f),this.setAttribute("position",new $e(_,3)),this.setAttribute("normal",new $e(g,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Co=class n extends v0{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},$n=class n extends xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=i;f++)for(let _=0;_<=s;_++){let g=_/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let _=1;_<=s;_++){let g=(s+1)*f+_-1,m=(s+1)*(f-1)+_-1,p=(s+1)*(f-1)+_,y=(s+1)*f+_;o.push(g,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Po=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=z0,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Lo=class extends ui{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ze(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=z0,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function to(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ss=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},b0=class extends Ss{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sc:r=e,a=2*t-i;break;case rc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sc:o=e,l=2*i-t;break;case rc:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(i-t)/(s-t),g=_*_,m=g*_,p=-d*m+2*d*g-d*_,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,x=(-1-f)*m+(1.5+f)*g+.5*_,b=f*m-f*g;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+y*o[c+w]+x*o[l+w]+b*o[u+w];return r}},S0=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},E0=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=to(t,this.TimeBufferType),this.values=to(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:to(e.times,Array),values:to(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new E0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new S0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new b0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case ma:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return ma}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ma,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let _=0;_!==i;++_){let g=t[u+_];if(g!==t[d+_]||g!==t[f+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=so;var Ii=class extends Tn{};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=io;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var w0=class extends Tn{};w0.prototype.ValueTypeName="color";var T0=class extends Tn{};T0.prototype.ValueTypeName="number";var A0=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},dr=class extends Tn{InterpolantFactoryMethodLinear(e){return new A0(this.times,this.values,this.getValueSize(),e)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.DefaultInterpolation=so;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Tn{};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=io;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var R0=class extends Tn{};R0.prototype.ValueTypeName="vector";var C0=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null}}},x2=new C0,P0=class{constructor(e){this.manager=e!==void 0?e:x2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};P0.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ui=class extends fr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ga=new St,Kc=new R,jc=new R,Io=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Kc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kc),jc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jc),t.updateMatrixWorld(),Ga.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ga)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Qc=new St,Ws=new R,Wa=new R,L0=class extends Io{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ws.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ws),Wa.copy(i.position),Wa.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Wa),i.updateMatrixWorld(),s.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Qc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qc)}},Do=class extends fr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new L0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},I0=class extends Io{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ni=class extends fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new I0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Uo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=eh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=eh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function eh(){return(typeof performance>"u"?Date:performance).now()}var G0="\\[\\]\\.:\\/",v2=new RegExp("["+G0+"]","g"),W0="[^"+G0+"]",y2="[^"+G0.replace("\\.","")+"]",M2=/((?:WC+[\/:])*)/.source.replace("WC",W0),b2=/(WCOD+)?/.source.replace("WCOD",y2),S2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",W0),E2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",W0),w2=new RegExp("^"+M2+b2+S2+E2+"$"),T2=["material","materials","bones","map"],D0=class{constructor(e,t,i){let s=i||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v2,"")}static parseTrackName(e){let t=w2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);T2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=D0;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a3=new Float32Array(1);var No=class{constructor(e,t,i=0,s=1/0){this.ray=new xs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return U0(e,this,i,t),i.sort(th),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)U0(e[s],this,i,t);return i.sort(th),i}};function th(n,e){return n.distance-e.distance}function U0(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)U0(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"159"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="159");var Ts=class n{static createButton(e){let t=document.createElement("button");function i(){let l=null;async function c(u){u.addEventListener("end",h),await e.xr.setSession(u),t.textContent="EXIT VR",l=u}function h(){l.removeEventListener("end",h),t.textContent="ENTER VR",l=null}t.style.display="",t.style.cursor="pointer",t.style.left="calc(50% - 50px)",t.style.width="100px",t.textContent="ENTER VR",t.onmouseenter=function(){t.style.opacity="1.0"},t.onmouseleave=function(){t.style.opacity="0.5"},t.onclick=function(){if(l===null){let u={optionalFeatures:["local-floor","bounded-floor","hand-tracking","layers"]};navigator.xr.requestSession("immersive-vr",u).then(c)}else l.end()}}function s(){t.style.display="",t.style.cursor="auto",t.style.left="calc(50% - 75px)",t.style.width="150px",t.onmouseenter=null,t.onmouseleave=null,t.onclick=null}function r(){s(),t.textContent="VR NOT SUPPORTED"}function o(l){s(),console.warn("Exception when trying to call xr.isSessionSupported",l),t.textContent="VR NOT ALLOWED"}function a(l){l.style.position="absolute",l.style.bottom="20px",l.style.padding="12px 6px",l.style.border="1px solid #fff",l.style.borderRadius="4px",l.style.background="rgba(0,0,0,0.1)",l.style.color="#fff",l.style.font="normal 13px sans-serif",l.style.textAlign="center",l.style.opacity="0.5",l.style.outline="none",l.style.zIndex="999"}if("xr"in navigator)return t.id="VRButton",t.style.display="none",a(t),navigator.xr.isSessionSupported("immersive-vr").then(function(l){l?i():r(),l&&n.xrSessionIsGranted&&t.click()}).catch(o),t;{let l=document.createElement("a");return window.isSecureContext===!1?(l.href=document.location.href.replace(/^http:/,"https:"),l.innerHTML="WEBXR NEEDS HTTPS"):(l.href="https://immersiveweb.dev/",l.innerHTML="WEBXR NOT AVAILABLE"),l.style.left="calc(50% - 90px)",l.style.width="180px",l.style.textDecoration="none",a(l),l}}static registerSessionGrantedListener(){if(typeof navigator<"u"&&"xr"in navigator){if(/WebXRViewer\//i.test(navigator.userAgent))return;navigator.xr.addEventListener("sessiongranted",()=>{n.xrSessionIsGranted=!0})}}};Ts.xrSessionIsGranted=!1;Ts.registerSessionGrantedListener();var Ho=class extends Fe{constructor(e,t){super(),this.m=e,this.visible=!1,this.frame=-1;let[i,s]=e.grid,[r,o,a]=e.win,[l,c]=e.src,[h,u]=e.vid;this.video=Object.assign(t||document.createElement("video"),{src:e.video,muted:e.muted!==!1,loop:!!e.loop,playsInline:!0,preload:"auto"});let d=this.tex=new bo(this.video);d.colorSpace=ut,d.minFilter=d.magFilter=Rt,d.generateMipmaps=!1,this.uVid={value:d};let f=this.uVid,_=this.depth=new Ms(new Float32Array(i*s).fill(2.4),i,s,F0,Pn);_.needsUpdate=!0;let g=new Xe().set(...e.cam.flatMap(F=>F.slice(0,3))).invert(),m=new R(...e.cam.map(F=>-F[3])).applyMatrix3(g),p=[],y=[],x=[],b=Math.min(s-1,Math.floor(u/a)-1);for(let F=0;F<s;F++)for(let H=0;H<i;H++){let K=new R((r+H*a)/l,1-(o+F*a)/c,1).applyMatrix3(g);if(p.push(K.x,K.y,K.z),y.push(H*a/(2*h),1-F*a/u),H<i-1&&F<b){let P=F*i+H;x.push(P,P+i,P+1,P+1,P+i,P+i+1)}}let w=new xt;w.setAttribute("position",new $e(p,3)),w.setAttribute("uv",new $e(y,2)),w.setIndex(x);let T=new R(...e.floor).normalize(),L=new lt(T.x,T.y,T.z,T.dot(m.clone().add(new R(...e.shift)))),O=F=>(F.onBeforeCompile=H=>{Object.assign(H.uniforms,{uDepth:{value:_},uOff:{value:m},uVid:f,uFloor:{value:L}}),H.vertexShader=`uniform sampler2D uDepth; uniform vec3 uOff; uniform vec4 uFloor; varying vec2 vVid; varying float vCut;
`+H.vertexShader.replace("#include <begin_vertex>",`
        ivec2 g = ivec2(gl_VertexID % ${i}, gl_VertexID / ${i}); float w = texelFetch(uDepth, g, 0).r, lo = w, hi = w;
        for (int k = 0; k < 4; k++) { ivec2 q = clamp(g + ivec2(k == 0 ? 1 : k == 1 ? -1 : 0, k == 2 ? 1 : k == 3 ? -1 : 0), ivec2(0), ivec2(${i-1}, ${s-1})); float d = texelFetch(uDepth, q, 0).r; lo = min(lo, d); hi = max(hi, d); }
        float down = dot(uFloor.xyz, position); if (down < -.001) w = min(w, (.012 - uFloor.w) / down); // nothing sinks below the ground
        vCut = hi - lo > ${(e.cut||.16).toFixed(2)} ? 1. : 0.; vVid = uv; vec3 transformed = position * w + uOff;`),H.fragmentShader=`uniform sampler2D uVid; varying vec2 vVid; varying float vCut;
`+H.fragmentShader.replace("void main() {",`void main() {
 if (vCut > .9 || texture2D(uVid, vVid + vec2(.5, 0.)).g < .4) discard;`),F.isMeshBasicMaterial&&(H.fragmentShader=H.fragmentShader.replace("#include <map_fragment>","vec3 c = texture2D(uVid, vVid).rgb; diffuseColor.rgb = mix(pow(c * .9478672986 + .0521327014, vec3(2.4)), c * .0773993808, vec3(lessThanEqual(c, vec3(.04045))));"))},F.customProgramCacheKey=()=>`vol${i}x${s}x${e.cut}`,F),v=new Be(w,O(new Et({side:Yt,toneMapped:!1})));v.customDepthMaterial=O(new tr({depthPacking:B0,side:Yt})),v.castShadow=!0,v.frustumCulled=!1,v.position.set(...e.shift);let E=new Fe;E.add(v),E.quaternion.setFromUnitVectors(new R(...e.floor).normalize(),new R(0,1,0)),this.add(E)}async load(){let[e,t]=this.m.grid,i=await fetch(this.m.depth),s=new Uint8Array(await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),r=this.m.frames*e*t,o=e*t,a=this.frames=new Int16Array(r);for(let l=0;l<r;l++)a[l]=(l>=o?a[l-o]:0)+((s[l]|s[l+r]<<8)<<16>>16);this.show(0)}show(e){if(!this.frames||(e=Math.min(this.m.frames-1,Math.max(0,e)),e===this.frame))return;this.frame=e;let{lo:t,step:i,grid:[s,r]}=this.m,o=this.depth.image.data,a=e*s*r;for(let l=0;l<o.length;l++)o[l]=t+this.frames[a+l]*i;this.depth.needsUpdate=!0}unlock(){let e=this.video;return e.muted=!1,e.play().then(()=>{this.visible||e.pause()}).catch(()=>{})}play(e=0,t){let i=this.video;t||(this.visible=!0),Math.abs(i.currentTime-e)>.02&&(i.currentTime=e);let s=this.run=(this.run||0)+1;if(i.requestVideoFrameCallback){let r=(o,a)=>{s===this.run&&(t&&(t(),t=null,this.visible=!0),this.show(Math.round(a.mediaTime*30)),this.hold&&(this.hold=!1,i.pause()),i.requestVideoFrameCallback(r))};i.requestVideoFrameCallback(r)}else i.ontimeupdate=()=>{s===this.run&&(t&&(t(),t=null,this.visible=!0),this.show(Math.round(i.currentTime*30)))};return i.play().catch(()=>{})}stop(){this.run=(this.run||0)+1,this.video.pause(),this.visible=!1}freeze(){let e=this.video,t=document.createElement("canvas");this.run=(this.run||0)+1,e.pause(),t.width=this.m.vid[0]*2,t.height=this.m.vid[1],t.getContext("2d").drawImage(e,0,0,t.width,t.height);let i=new di(t);return i.colorSpace=ut,i.generateMipmaps=!1,i.minFilter=Rt,this.tex.dispose(),this.tex=this.uVid.value=i,this.frames=null,this.video=null,e}dispose(){let e=this.video;return this.run=(this.run||0)+1,e?.pause(),this.video=this.frames=null,this.tex.dispose(),this.depth.dispose(),this.removeFromParent(),this.traverse(t=>{t.geometry?.dispose(),t.material?.dispose(),t.customDepthMaterial?.dispose()}),e}};function Ah(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new xt,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let _=0;_<f.count;++_)u.push(f.getX(_)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Th(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);let _=Th(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function Th(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new e(r),a=0;for(let c=0;c<n.length;++c)o.set(n[c].array,a),a+=n[c].array.length;let l=new Vt(o,t,i);return s!==void 0&&(l.gpuType=s),l}var ko=(n,e,t)=>{let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new di(i);return s.colorSpace=ut,s.anisotropy=4,s},Rh=7,Ft=()=>(Rh=Rh*16807%2147483647)/2147483647,pr=(n,e)=>{let t=ko(256,256,(i,s,r)=>{i.fillStyle=n,i.fillRect(0,0,s,r);for(let o=0;o<8;o++)i.fillStyle=`rgba(${Ft()<.5?"0,0,0":"255,230,190"},${Ft()*.16})`,e?i.fillRect(o*32,0,32,r):i.fillRect(0,o*32,s,32),i.fillStyle="rgba(30,12,4,.6)",e?i.fillRect(o*32,0,2,r):i.fillRect(0,o*32,s,2);for(let o=0;o<260;o++){i.fillStyle=`rgba(40,18,6,${Ft()*.16})`;let a=20+Ft()*70;e?i.fillRect(Ft()*s,Ft()*r,1,a):i.fillRect(Ft()*s,Ft()*r,a,1)}});return t.wrapS=t.wrapT=gs,t};function Ch(n){let e=[],t={},i=C=>new Po({roughness:1,...C}),s=new Nt(1,1,1);n.add(new Be(new wn(150,24,16),new Et({side:mt,fog:!1,map:ko(4,512,(C,D,B)=>{let N=C.createLinearGradient(0,0,0,B);[[0,"#3b4a78"],[.28,"#a7667a"],[.42,"#f0905f"],[.5,"#ffd08a"],[1,"#ffd08a"]].forEach(k=>N.addColorStop(...k)),C.fillStyle=N,C.fillRect(0,0,D,B)})}))),n.fog=new Mo("#f3a873",26,105);let r=new Be(new lr(7,40),new Et({color:"#fff0c4",fog:!1}));r.position.set(-14,15,-120),r.lookAt(0,0,0),n.add(r),n.add(new Ui("#ffdcb8","#8a4a2c",2.2));let o=new Ni("#ffc98a",3.2);o.position.set(-9,20,-20),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:60}),o.shadow.bias=-6e-4,o.shadow.normalBias=.04,n.add(o);let a=new Ni("#ffd9b8",1.3);a.position.set(5,7,12),n.add(a);let l=ko(512,512,(C,D,B)=>{C.fillStyle="#c98652",C.fillRect(0,0,D,B);for(let N=0;N<5e3;N++)C.fillStyle=Ft()<.5?`rgba(90,45,20,${Ft()*.2})`:`rgba(255,215,165,${Ft()*.2})`,C.beginPath(),C.arc(Ft()*D,Ft()*B,Ft()*3,0,7),C.fill()});l.wrapS=l.wrapT=gs,l.repeat.set(26,26);let c=new Be(new lr(130,48),i({map:l}));c.rotation.x=-Math.PI/2,c.position.set(2.3,0,3.1),c.receiveShadow=!0,c.name="dirt",n.add(c),e.push(c);let h=i({map:pr("#8a5a36",!0)}),u=i({color:"#5b3722"}),d=i({color:"#1d110c"}),f=new Et({color:"#ffc067"}),_=i({color:"#3b3a40",roughness:.6}),g=(C,D,B,N,k,W,ne,G,J)=>{let te=new Be(s,D);return te.position.set(B,N,k),te.scale.set(W,ne,G),te.castShadow=te.receiveShadow=!0,C.add(te),J&&e.push(te),te},m=(C,D,B,N,k,W)=>{let ne=new Be(new Zn(W,W/5),i({map:ko(640,128,(G,J,te)=>{G.fillStyle="#f0dcae",G.fillRect(0,0,J,te),G.strokeStyle="#6b2f1c",G.lineWidth=8,G.strokeRect(8,8,J-16,te-16),G.fillStyle="#6b2f1c",G.font='900 78px Rockwell, "Roboto Slab", Georgia, serif',G.textAlign="center",G.textBaseline="middle",G.fillText(D,J/2,te/2+5,J-60)})}));ne.position.set(B,N,k),C.add(ne)},p=(C,D,B,N)=>{g(C,u,D,B,N,1.15,1.35,.05),g(C,f,D,B,N+.03,.95,1.15,.03).castShadow=!1,g(C,u,D,B,N+.05,.06,1.15,.03),g(C,u,D,B,N+.05,.95,.06,.03)},y=({at:[C,D],turn:B,w:N,h:k,d:W=7,tone:ne,name:G,door:J=0,key:te,porch:be=!0,front:_e=!0,bat:Le})=>{let ve=new Fe,Te=i({map:pr(ne)}),Se=1.9,I=2.5,oe=-N/2,$=N/2,le=J-Se/2,ee=J+Se/2,we=k+1.2;g(ve,Te,(oe+le)/2,we/2,0,le-oe,we,.2,1),g(ve,Te,(ee+$)/2,we/2,0,$-ee,we,.2,1),g(ve,Te,J,(I+we)/2,0,Se,we-I,.2,1);for(let ce of[oe+.1,$-.1])g(ve,Te,ce,k/2,-W/2,.2,k,W,1);g(ve,Te,0,k/2,-W,N,k,.2,1),g(ve,u,0,k,-W/2,N+.1,.14,W,1);let ge=Math.min(3.4,W-.2);g(ve,d,0,1.6,-ge,N-.5,3.2,.1,1),g(ve,d,0,.02,-ge/2,N-.5,.04,ge),g(ve,d,0,Math.min(3.1,k-.1),-ge/2,N-.5,.05,ge);for(let ce of[-1,1])g(ve,d,Math.max(oe+.24,Math.min($-.24,J+ce*1.5)),1.55,-.12-ge/2,.04,3.1,ge);if(g(ve,u,0,we+.06,.05,N+.4,.16,.4),be){g(ve,h,0,.03,1.15,N,.06,2.1),g(ve,h,0,3,1.15,N+.2,.1,2.3).rotation.x=.1;for(let ce of[oe+.15,$-.15])g(ve,u,ce,1.5,2.05,.13,3,.13)}if(Le)for(let ce of[-1,1]){let Ae=new Fe,Ve=Se/2-.02,ot=-ce*Ve/2;Ae.position.set(J+ce*Se/2,0,0);for(let A of[.55,1.12,1.66])g(Ae,u,ot,A,0,Ve,.1,.06);for(let A of[.05,Ve-.05])g(Ae,u,-ce*A,1.12,0,.09,1.22,.06);for(let A=.66;A<1.6;A+=.095)g(Ae,h,ot,A,0,Ve-.14,.06,.03).rotation.x=.5;g(Ae,u,-ce*.22,1.76,0,.38,.12,.05),ve.add(Ae),(t[te]||=[]).push([Ae,ce,Ve])}else for(let ce of[-1,1]){let Ae=new Fe;Ae.position.set(J+ce*Se/2,0,.12),g(Ae,u,-ce*Se/4,I/2,0,Se/2-.02,I,.06),g(Ae,h,-ce*Se/4,I*.72,.035,Se/2-.25,.7,.02),g(Ae,h,-ce*Se/4,I*.3,.035,Se/2-.25,.9,.02),ve.add(Ae),te&&(t[te]||=[]).push([Ae,ce,Se/2])}if(_e)for(let ce of[(oe+le)/2,(ee+$)/2])p(ve,ce,1.6,.13);if(k>5)for(let ce of[-N*.3,0,N*.3])p(ve,ce,5,.13);return m(ve,G,0,k>5?k+.4:Math.max(3.65,k+.25),.22,Math.min(N*.8,5.5)),ve.position.set(C,0,D),ve.rotation.y=B,n.add(ve),ve},x=Math.PI/2,b=-x;y({at:[-7,2.6],turn:x,w:4.2,h:3.7,tone:"#7f8b7a",name:"BARBER",key:"c2"}),y({at:[-7.7,-5.15],turn:x,w:10,h:6.6,tone:"#9c4f38",name:"HOTEL",key:"l2"}),y({at:[-7.7,11.6],turn:x,w:7.4,h:4,tone:"#b58550",name:"BANK"}),y({at:[-7.7,17.84],turn:x,w:5.2,h:3.6,tone:"#8f7a5c",name:"TAILOR"}),y({at:[-7.66,25],turn:x,w:8,h:6.6,tone:"#8a5a40",name:"BOARDING"}),y({at:[6.3,11.87],turn:b,w:5.2,h:3.7,tone:"#a8693f",name:"DRY GOODS",porch:!1}),y({at:[4.5,10.35],turn:Math.PI,w:3.4,h:3.4,d:4.6,tone:"#7d6a52",name:"ASSAYER",key:"b2",porch:!1,front:!1}),y({at:[6.3,23.5],turn:b,w:10,h:6.6,tone:"#8f7a5c",name:"GENERAL STORE"}),y({at:[-.5,-9.05],turn:0,w:7,h:4.4,tone:"#8a5a40",name:"SHERIFF",key:"sheriff"}),y({at:[-1,37],turn:Math.PI,w:9,h:4.6,tone:"#7f8b7a",name:"DEPOT"});{g(n,i({map:pr("#a8693f")}),13.3,3.4,.9,13.4,6.8,8.6,1);let C=new Fe;C.position.set(6.6,0,.9),C.rotation.y=b,n.add(C),g(C,h,0,.03,1.1,8.6,.06,2.1),g(C,h,0,3.2,1.1,8.8,.12,2.3),g(C,u,0,6.9,.05,9,.2,.5);for(let D of[-2.9,.8,4.15])g(C,u,D,1.6,2.1,.14,3.2,.14);g(C,u,0,4.15,2.15,8.7,.08,.08);for(let D=0;D<=17;D++)g(C,u,-4.25+D*.5,3.7,2.15,.05,.9,.05);for(let D of[-3.2,-1,1.2,3.4])p(C,D,1.6,.05),p(C,D,5,.05);m(C,"SALOON",0,7.7,.1,6.4),g(C,u,0,7.7,0,6.8,1.6,.12),y({at:[7.85,-5.6],turn:b,w:4.2,h:6.4,d:5,tone:"#a8693f",name:"WHISKEY",key:"bad",door:.25,porch:!1,front:!1,bat:!0})}y({at:[5.2,-7.35],turn:-.3,w:2.7,h:3,d:2.4,tone:"#7f8b7a",name:"TICKETS",key:"v",porch:!1,front:!1});{let C=i({map:pr("#a9794a",!0)}),D=[[-.24,0],[.24,0],[.42,1.45],[.27,2.02],[-.27,2.02],[-.42,1.45]],B=W=>{let ne=new Jn;return D.forEach(([G,J],te)=>te?ne.lineTo(G*W,1+(J-1)*W):ne.moveTo(G*W,1+(J-1)*W)),ne.closePath(),ne},N=W=>{let ne=W.attributes.position,G=W.attributes.uv;for(let J=0;J<ne.count;J++)G.setXY(J,ne.getX(J)+.5,ne.getY(J)/2);return W},k=(W,ne,G,J)=>{let te=new Be(N(new bs(ne,{depth:G,bevelEnabled:!1})),W);return te.position.z=J,te.castShadow=te.receiveShadow=!0,te};for(let[W,ne,G,J]of[[-7.52,9.42,x-.25,"b1"],[-6.7,.98,x],[5.9,9.55,b],[3.35,-8.8,0]]){let te=new Fe,be=B(1);be.holes.push(B(.9)),te.add(k(d,B(.98),.03,0),k(C,be,.42,0));let _e=new Fe;_e.position.set(.42,0,.43);let Le=k(C,B(1),.05,0);Le.position.x=-.42,_e.add(Le),g(_e,u,-.42,1.35,.06,.09,.7,.03),g(_e,u,-.42,1.45,.06,.38,.09,.03),te.add(_e),te.position.set(W,.04,ne),te.rotation.set(0,G,0),n.add(te),J&&(t[J]||=[]).push([_e,1,.84]),e.push(te.children[1])}}{let C=new Fe,D=i({map:pr("#8e3b2a")});C.position.set(4.7,0,3.8),n.add(C),g(C,D,0,1.55,0,1.5,1.5,2.3,1),g(C,u,0,2.36,0,1.75,.12,2.7,1),g(C,d,-.76,1.55,.72,.04,1.35,.8);{let B=new Fe;B.position.set(-.8,0,.3),B.rotation.y=0;let N=new Fe;N.position.copy(B.position),N.rotation.y=b,N.add(B),B.position.set(0,0,0),g(B,D,.42,1.55,0,.82,1.36,.05),g(B,d,.42,1.85,.03,.5,.45,.02),C.add(N),(t.j||=[]).push([B,-1,.84])}g(C,d,-.76,1.85,-.55,.04,.6,.6),g(C,h,0,1.2,-1.6,1.4,.2,.9),g(C,h,0,1.6,-1.25,1.4,.7,.1);for(let[B,N,k,W]of[[.2,2.65,.5,.5],[-.3,2.6,-.3,.4]])g(C,h,B,N,k,W,W,W*1.4);for(let[B,N]of[[-1.15,.48],[1.05,.62]])for(let k of[-.85,.85]){let W=new Be(new $n(N,.06,6,20),u);W.rotation.y=x,W.position.set(k,N+.04,B),W.castShadow=!0,C.add(W);for(let ne=0;ne<4;ne++){let G=g(C,u,k,N+.04,B,.05,N*2,.05);G.rotation.x=ne*Math.PI/4}}}{let C=new Fe,D=i({color:"#e8d6b0"});C.position.set(5.5,0,-17),C.rotation.y=-.42,n.add(C),g(C,h,0,.95,0,2.5,.7,1.3,1),g(C,d,0,.4,0,2.3,.6,.9,1);let B=new Be(new Ot(.75,.75,2.4,16,1,!1,0,Math.PI),D);B.rotation.set(0,0,x),B.rotation.order="ZYX",B.position.y=1.25,B.castShadow=!0,C.add(B),e.push(B),g(C,D,0,1.45,0,2.35,.7,1.2,1);for(let N of[-.85,.85])for(let k of[-.75,.75]){let W=new Be(new $n(.5,.06,6,20),u);W.position.set(N,.54,k),W.castShadow=!0,C.add(W);for(let ne=0;ne<4;ne++)g(C,u,N,.54,k,.05,1,.05).rotation.z=ne*Math.PI/4}}{let C=new Fe;for(let[N,k]of[[-1,-1],[1,-1],[-1,1],[1,1]])g(C,u,N,2.5,k,.2,5,.2);let D=new Be(new Ot(1.7,1.7,2.5,18),h),B=new Be(new Ao(2,1,18),u);D.position.y=6.2,B.position.y=7.9,C.add(D,B),C.position.set(-9.5,0,-19),n.add(C)}let w=(C,D)=>{let B=new Be(new Ot(.3,.27,.85,14),h);B.position.set(C,.43,D),B.castShadow=B.receiveShadow=!0,n.add(B),e.push(B);for(let N of[.2,.66]){let k=new Be(new Ot(.305,.3,.05,14),_);k.position.set(C,N,D),n.add(k)}};for(let C of[[-5.4,.6],[-5.5,-.4],[-5.5,13.7],[4.2,-2.3],[4.2,5.6],[4.1,9],[-3.3,-7.6],[2.2,14.5]])w(...C);for(let[C,D,B]of[[-5.3,6.6,.7],[4.2,-1.3,.65],[-4.4,-8,.7],[4,15.4,.7]])g(n,h,C,B/2,D,B,B,B,1);let T=i({color:"#5d7a45",flatShading:!0});for(let[C,D,B]of[[8,-19,1.2],[-12,-24,1.5],[3,30,1.1],[13,32,1.4],[-3,33,.9],[16,-14,1.3]]){let N=new Fe,k=(W,ne,G,J,te=0)=>{let be=new Be(new fi(J,G,3,7),T);be.position.set(W,ne,0),be.rotation.z=te,be.castShadow=!0,N.add(be)};k(0,1.3,2.2,.24),k(.42,1.3,.4,.14,x),k(.68,1.75,.7,.14),k(-.4,1.7,.35,.13,x),k(-.62,2.05,.5,.13),N.position.set(C,0,D),N.scale.setScalar(B),n.add(N)}let L=i({color:"#a8543a",flatShading:!0});for(let C=0;C<13;C++){let D=C/13*Math.PI*2+Ft()*.3,B=74+Ft()*22,N=9+Ft()*8,k=9+Ft()*12,W=new Be(new Ot(N*.72,N,k,8),L);W.position.set(Math.sin(D)*B,k/2-.3,Math.cos(D)*B),n.add(W)}let O=["#4f7f56","#8a5a2a","#6d8f97"].map(C=>i({color:C,roughness:.25})),v=[],E=[[0,0],[.045,0],[.05,.02],[.05,.16],[.02,.21],[.018,.27],[.024,.28],[0,.28]].map(C=>new se(...C)),F=new ar(E,10);for(let[C,[D,B,N]]of[[-5.4,.855,.6],[-5.5,.855,-.35],[-5.55,.855,-.5],[-5.5,.855,13.7],[4.2,.855,-2.3],[4.12,.855,5.6],[4.3,.855,5.55],[4.1,.855,9],[-3.3,.855,-7.6],[2.2,.855,14.5],[-5.3,.7,6.5],[4.2,.65,-1.4]].entries()){let k=new Be(F,O[C%3]);k.position.set(D,B,N),k.castShadow=!0,n.add(k);let W=new Be(new Nt(.2,.36,.2),new Et({visible:!1}));W.position.y=.14,W.userData.bottle=k,k.add(W),e.push(W),v.push(k)}let H=new Set([...Object.values(t).flat().map(C=>C[0]),...v]),K=new Map,P=[];n.updateMatrixWorld(!0);let V=C=>{if(!H.has(C)){if(C.isMesh&&C.material.visible!==!1&&C.material.fog){let D=C.material.uuid+C.castShadow+C.receiveShadow;K.has(D)||K.set(D,[]),K.get(D).push(C)}C.children.forEach(V)}};n.children.forEach(V);for(let C of K.values()){if(C.length<2)continue;let D=Ah(C.map(N=>{let k=N.geometry.index?N.geometry.toNonIndexed():N.geometry.clone();for(let W of Object.keys(k.attributes))["position","normal","uv"].includes(W)||k.deleteAttribute(W);return k.clearGroups(),k.applyMatrix4(N.matrixWorld)})),B=new Be(D,C[0].material);B.castShadow=C[0].castShadow,B.receiveShadow=C[0].receiveShadow,n.add(B),P.push(...C)}for(let C of P)C.visible=!1;return{solids:e,doors:t,bottles:v,sun:o}}var A2={c2:[[114,114],2.33],b1:[[153],.52],b2:[[173,173],.9],l2:[[171,119],1.02],v:[[144,144],.78],j:[[165],.55]},Vo=.3,R2=Math.PI/180;function Ph(n,e,t){let i={},s=Object.entries(n).flatMap(([a,l])=>l.map(([c,h,u],d)=>{c.updateWorldMatrix(!0,!1);let f=_=>_.transformDirection(c.matrixWorld);return{key:a,q:c,s:h,len:u,i:d,a:0,w:0,h:new R().setFromMatrixPosition(c.matrixWorld),u:f(new R(-h,0,0)),n:f(new R(0,0,1))}})),r=new R,o=(a,l,c)=>{r.copy(l).sub(a.h);let h=r.dot(a.u),u=r.dot(a.n),d=Math.hypot(h,u);if(d>a.len+Vo||d<.01)return;let f=Math.atan2(u,h),_=d>a.len?Math.acos(Math.min(1,(d*d+a.len*a.len-Vo*Vo)/(2*d*a.len))):Math.asin(Math.min(1,Vo/d));if(Math.abs(a.a-f)>=_)return;let g=Math.max(-2.6,Math.min(2.9,a.a>=f?f+_:f-_));Math.abs(a.a)<.05&&e(a.key,a.h),a.w=Math.max(-7,Math.min(7,(g-a.a)/c)),a.a=g};return{leaves:s,open(a){i[a]=0;for(let l of s)l.key===a&&(l.a=l.w=0)},shut(){for(let a in i)delete i[a];for(let a of s)a.a=a.w=0},update(a,l,c){if(c)for(let h in i)i[h]+=a;for(let h of s){let u=i[h.key],d=A2[h.key],f=Math.max(1,Math.ceil(a/.009)),_=a/f;if(d)if(u===void 0)h.a=0;else{let g=Math.min(1,u/d[1]),m=d[0][h.i]*R2*g*g*(3-2*g);h.a=Math.max(h.a,m),l&&o(h,l,a),h.a<m&&(h.a=m)}else for(let g=0;g<f;g++){let m=h.a;h.w+=(-26*h.a-1.5*h.w)*_,h.a+=h.w*_,l&&u!==void 0&&o(h,l,_),m*h.a<0&&Math.abs(h.w)>1.2&&t(h.h,Math.abs(h.w))}h.q.rotation.y=h.s*h.a}}}}var C2=[[0,-1],[.53,.72],[1.15,.39],[7.08,.51],[7.13,-1]],P2=[[0,0],[.52,0],[.55,.13],[.7,.18],[1.15,0]],Lh=(n,e)=>{if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<n[t][0]){let i=(e-n[t-1][0])/(n[t][0]-n[t-1][0]);return n[t-1][1]+(n[t][1]-n[t-1][1])*i*i*(3-2*i)}return n[n.length-1][1]},X0=7.13,q0=4.52;function Y0(n,e){let i=n.length>1?330:230,s=i*n.length+40,r=26,o=_=>{let g=document.createElement("canvas");g.width=1024,g.height=s;let m=g.getContext("2d",{willReadFrequently:!0});return m.textAlign="center",m.textBaseline="middle",m.lineJoin="round",m.font=`900 ${n.length>1?330:190}px Rockwell, "Roboto Slab", Georgia, serif`,_(m),m.getImageData(0,0,1024,s).data},a=_=>n.forEach((g,m)=>_(g,1024/2,20+i*(m+.54),954)),l=o(_=>{for(let g=r;g>0;g--)_.strokeStyle=`rgb(${255*(1-g/r)},0,0)`,_.lineWidth=g*2,a((...m)=>_.strokeText(...m));_.fillStyle="#f00",a((...g)=>_.fillText(...g))}),c=o(_=>{_.fillStyle="#f00",a((...g)=>_.fillText(...g)),_.globalCompositeOperation="source-atop";for(let g=r;g>0;g--)_.strokeStyle=`rgb(${255*g/r},0,0)`,_.lineWidth=g*2,a((...m)=>_.strokeText(...m))}),h=new Uint8Array(1024*s*4);for(let _=0;_<s;_++)for(let g=0;g<1024;g++){let m=(_*1024+g)*4,p=((s-1-_)*1024+g)*4;h[p]=c[m+3]>127?128+c[m]/2:l[m+3]>40?l[m]/2:0,h[p+3]=255}let u=new Ms(h,1024,s);u.minFilter=u.magFilter=Rt,u.needsUpdate=!0;let d={map:{value:u},fat:{value:-1},soft:{value:0}},f=new Be(new Zn(e,e*s/1024),new En({uniforms:d,transparent:!0,side:Yt,vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform sampler2D map; uniform float fat, soft; varying vec2 v; void main() { float d = texture2D(map, v).r, e = .5 - fat * .3, s = max(fwidth(d), .004) + soft; if (fat < -.99) discard; float ink = smoothstep(e - s, e + s, d), edge = smoothstep(e - .16 - s, e - .16 + s, d); gl_FragColor = vec4(mix(vec3(.2, .06, .04), vec3(1., .96, .86), ink), edge * step(-.9, fat)); }"}));return f.visible=!1,f.set=_=>{f.visible=_>=0&&_<X0,d.fat.value=Lh(C2,_),d.soft.value=Lh(P2,_)},f}var L2=new Et({color:"#1c100c",side:mt}),Zt=n=>new Lo({color:n}),Ke=(n,e,t,[i,s,r],[o,a,l]=[0,0,0],c=.006)=>{let h=new Be(e,t);if(h.position.set(i,s,r),h.rotation.set(o,a,l),n.add(h),c){e.computeBoundingBox();let u=e.boundingBox.getSize(new R),d=e.boundingBox.getCenter(new R),f=new Be(e,L2);f.scale.set(1+c*2/u.x,1+c*2/u.y,1+c*2/u.z),f.position.copy(d).multiply(new R(1,1,1).sub(f.scale)),h.add(f)}return h};function As(){let n=new Fe,e=new Fe;n.add(e);let t=new Fe,i=new Fe;t.position.set(0,-.055,.02),i.position.set(0,.055,-.02),t.add(i),e.add(t);let s=Zt("#8d93a3"),r=Zt("#4d5160"),o=Zt("#f0b440"),a=Zt("#8a4b2a"),l=Zt("#c98a5e"),c=Zt("#a83a2c"),h=Zt("#6f6a6a"),u=(P,V,C=14,D=P)=>new Ot(P,D,V,C),d=Math.PI/2;Ke(i,u(.021,.25),s,[0,.035,-.225],[d,0,0]),Ke(i,u(.026,.03),r,[0,.035,-.345],[d,0,0]),Ke(i,u(.011,.2),r,[0,.004,-.2],[d,0,0]),Ke(i,new Nt(.01,.024,.014),o,[0,.072,-.343],[0,0,0],.003),Ke(i,new Nt(.03,.016,.15),s,[0,.082,-.03]),Ke(i,new Nt(.044,.1,.035),s,[0,.03,.05]),Ke(i,new Nt(.03,.02,.15),s,[0,-.03,-.03]);let f=new Fe;f.position.set(0,.03,-.035),i.add(f),Ke(f,u(.045,.1,18),r,[0,0,0],[d,0,0]);let _=[...Array(6)].map((P,V)=>{let C=V/6*Math.PI*2,D=new Fe;return D.position.set(Math.sin(C)*.029,Math.cos(C)*.029,0),f.add(D),Ke(D,u(.0105,.008,10),o,[0,0,.053],[d,0,0],.002),Ke(D,new wn(.009,8,6),h,[0,0,-.05],[0,0,0],0),D}),g=new Fe;g.position.set(0,.06,.07),i.add(g),Ke(g,new Nt(.014,.05,.018),r,[0,.02,0]),Ke(g,new Nt(.018,.012,.035),r,[0,.045,.015]),Ke(i,new $n(.026,.005,6,16),o,[0,-.055,.02],[0,d,0],.003),Ke(i,new Nt(.007,.03,.008),r,[0,-.047,.02],[.25,0,0],.003);let m=new Jn;m.moveTo(-.02,.03),m.quadraticCurveTo(-.03,-.05,-.062,-.13),m.lineTo(-.005,-.14),m.quadraticCurveTo(.022,-.05,.03,.03);let p=new bs(m,{depth:.034,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2});p.translate(0,0,-.017),Ke(i,p,a,[0,-.02,.068],[0,d,0]);let y=new Fe;e.add(y);let x=(P,V)=>new fi(P,V,4,10);Ke(y,x(.036,.05),l,[.012,-.085,.1],[.45,0,0]);for(let[P,V]of[[-.062,.05],[-.09,.058],[-.116,.068]])Ke(y,x(.0135,.045),l,[-.008,P,V],[0,0,d],.004);Ke(y,x(.0125,.045),l,[.024,-.038,.035],[d,0,0],.004),Ke(y,x(.013,.04),l,[-.024,-.02,.075],[d-.3,0,0],.004),Ke(y,u(.045,.1,14,.052),c,[.02,-.15,.19],[1.05,0,0]);let b=new Gt;b.position.set(.02,-.17,.225),y.add(b),n.arm=b;let w=new Fe;w.visible=!1,i.add(w),Ke(w,u(.0105,.045,10),o,[0,0,0],[d,0,0],.003),Ke(w,new wn(.0105,8,6),h,[0,0,-.025],[0,0,0],.003);let T=new Fe;T.position.set(0,.035,-.37),T.visible=!1,i.add(T);let L=(P,V,C)=>{let D=new Jn;for(let N=0;N<16;N++){let k=N%2?P*.45:P*(.8+N%4*.15),W=N/16*Math.PI*2;N?D.lineTo(Math.cos(W)*k,Math.sin(W)*k):D.moveTo(k,0)}let B=new Be(new Ro(D),new Et({color:V,side:Yt}));B.position.z=C,T.add(B)};L(.12,"#ff8a2a",0),L(.075,"#fff2b0",.002);let O=0,v=0,E=0,F=1,H=0,K=0;return{root:n,hand:y,twirl:t,muzzle:T,fire(){E=1,F=0,O+=Math.PI/3,T.visible=!0,T.rotation.z=Math.random()*6},dry(){F=0,O+=Math.PI/3},insert(){K=1,O+=Math.PI/3},update(P,V,C){E*=Math.exp(-P*11),F=Math.min(1,F+P/.38),H+=((C?1:0)-H)*(1-Math.exp(-P*13)),K=Math.max(0,K-P/.3),v+=(O-v)*(1-Math.exp(-P*18)),E<.72&&(T.visible=!1),f.rotation.z=v,_.forEach((D,B)=>D.visible=B<V),e.position.set(-H*.13,H*.05,E*.07),e.rotation.x=E*.5+H*.62,e.rotation.z=H*.75,e.rotation.y=H*.5,g.rotation.x=F<.45?0:-(F-.45)*1.5*-1,w.visible=K>0,w.position.set(0,.058,.065+K*.16)}}}var Ih=Math.PI/2,Go=(n,e)=>new fi(n,e,4,10),Fi=(n,e,t)=>n+(e-n)*t;function Dh(n,e,t){let r=new xt,o=new Float32Array(561),a=new Float32Array(o.length),l=[];for(let w=0;w<16;w++)for(let T=0;T<10;T++){let L=w*11+T;l.push(L,L+1,L+10+1,L+1,L+10+2,L+10+1)}r.setAttribute("position",new Vt(o,3)),r.setAttribute("normal",new Vt(a,3)),r.setIndex(l);let c=r.clone(),h=new Fe,u=new Be(r,Zt(n)),d=new Be(c,new Et({color:"#1c100c",side:mt}));u.frustumCulled=d.frustumCulled=!1,h.add(u,d);let f=[0,1,2,3].map(()=>new R),_=new rr(f),g=new R,m=new R,p=new R,y=new R,x=new R(.2,1,.3).normalize(),b=c.attributes.position.array;return h.bend=(w,T,L,O)=>{[w,T,L,O].forEach((v,E)=>f[E].copy(v));for(let v=0;v<=16;v++){let E=v/16;_.getPoint(E,g),_.getTangent(E,m),p.crossVectors(x,m).normalize(),y.crossVectors(m,p);let F=Fi(e,t,E);for(let H=0;H<=10;H++){let K=H/10*Math.PI*2,P=Math.cos(K),V=Math.sin(K),C=(v*11+H)*3;for(let[D,B]of[[0,"x"],[1,"y"],[2,"z"]]){let N=p[B]*P+y[B]*V;a[C+D]=N,o[C+D]=g[B]+N*F,b[C+D]=g[B]+N*(F+.006)}}}for(let v of[r.attributes.position,r.attributes.normal,c.attributes.position])v.needsUpdate=!0},h}function Uh(){let n=Dh("#a83a2c",.085,.05),e=new R,t=new R,i=[0,1].map(()=>({p:new R(.3,-.5,-.2),v:new R})),s=new R;return n.follow=(r,o,a)=>{e.set(a?.2:.46,-.62,-.3),o.updateWorldMatrix(!0,!0),o.arm.getWorldPosition(t);let l=Math.ceil(r/.012)||1,c=r/l;for(let h=0;h<l;h++)i.forEach((u,d)=>{s.lerpVectors(e,t,(d+1)/3),s.y-=.07,s.sub(u.p).multiplyScalar(150),u.v.addScaledVector(s,c).multiplyScalar(Math.exp(-9*c)),u.p.addScaledVector(u.v,c)});n.bend(e,i[0].p,i[1].p,t)},n}function Nh(){let n=new Fe,e=Zt("#3d5a86"),t=Zt("#6b4630"),i=Zt("#7a4a28"),s=Zt("#4a2a18"),r=Zt("#f0b440"),o=Zt("#c98a5e"),a=Zt("#a83a2c"),l=new Fe;l.position.set(-.33,0,-.78),n.add(l),Ke(l,new Ot(.2,.15,.95,20),e,[0,-.5,0],[0,0,.04]),Ke(l,new Ot(.24,.205,.7,20),t,[0,.36,0]),Ke(l,new Ot(.215,.222,.085,24),s,[0,-.02,0],[0,0,-.1]);for(let O=0;O<9;O++){let v=-.7+O*.3;Ke(l,new Ot(.009,.009,.05,8),r,[Math.cos(v)*.226,-.02-Math.cos(v)*.022,Math.sin(v)*.226],[0,0,0],.003)}let c=new Fe;c.position.set(.235,-.1,.05),c.rotation.set(.1,-.12,.06),l.add(c),Ke(c,new Ot(.06,.04,.3,14),i,[0,-.16,0]),Ke(c,new Nt(.02,.2,.1),i,[-.045,.04,0]),Ke(c,new $n(.061,.009,6,18),s,[0,-.04,0],[Ih,0,0],.003),Ke(c,new wn(.014,8,6),r,[.055,-.1,.02],[0,0,0],.003);let h=As();h.hand.visible=!1,h.root.rotation.set(-Ih,0,0),c.add(h.root);let u=new Fe;n.add(u),u.scale.setScalar(.86),Ke(u,Go(.04,.05),o,[0,0,0],[0,0,0]);let d=[-.036,-.012,.012,.034].map((O,v)=>{let E=new Fe;E.position.set(0,-.05,O),u.add(E),Ke(E,Go(.0125,.035),o,[0,-.025,0],[0,0,0],.004);let F=new Fe;return F.position.y=-.052,E.add(F),Ke(F,Go(.0115,.028),o,[0,-.018,0],[0,0,0],.004),E.tip=F,E.i=v,E}),f=new Fe;f.position.set(-.02,-.005,-.045),u.add(f),Ke(f,Go(.013,.045),o,[0,-.025,-.012],[.5,0,0],.004),Ke(u,new Ot(.05,.044,.08,14),a,[.012,.085,.01],[0,0,-.12]);let _=Dh("#a83a2c",.075,.046);n.add(_);let g=new R,m=new R,p=new R,y=new R,x=new R,b=new R,w=new R,T=0,L=0;return{root:n,gun:h,update(O,v,E,F,H){L+=O,T=Fi(T,v>.02?1:0,1-Math.exp(-O*(v>.02?34:9))),h.root.position.set(0,.06+v*.2,0),h.update(O,H,!1),n.updateWorldMatrix(!0,!0),x.set(.03,-.045,.115),h.root.localToWorld(x),n.worldToLocal(x);let K=F?2.2:1;b.set(.15+Math.sin(L*1.7)*.006,.1+Math.sin(L*2.3)*.008*K,-.6+Math.sin(L*1.1)*.01),w.lerpVectors(b,x,T),w.x+=E*.05,u.position.copy(w),u.rotation.set(Fi(.1,.5,T),0,Fi(.25,-.15,T)+E*.4);for(let P of d){let V=Math.sin(L*(F?17:7)-P.i*1.1),C=Fi(.12+V*.13*K,1.15,T);P.rotation.set(Fi((P.i-1.5)*-.12,0,T),0,-C),P.tip.rotation.z=-C*.9}f.rotation.z=Fi(.2,-.7,T),g.set(.5,.62,-.25),y.set(.018,.12,.012).applyEuler(u.rotation).add(u.position),m.lerpVectors(g,y,.4).add(p.set(.07,.02,.05)),p.lerpVectors(g,y,.75).add(w.set(.035,.03,.02)),_.bend(g,m,p,y)}}}var Wo={b1:{frames:133,grid:[138,144],win:[838,508,4],src:[2048,1536],vid:[552,576],f:[978.15,978.4,1019.67,781.96],floor:[.0066,.2162,-1.5805],box:[null,[1.17,.96,-4.35,1.35,1.29,-4.05],[1.02,.05,-4.22,1.3,1.65,-3.96],[.91,.02,-4.22,1.24,1.56,-3.86],[.57,.06,-3.99,1.18,1.57,-3.58],[.31,.07,-4.07,.99,1.56,-3.57],[.08,.04,-3.78,.8,1.56,-3.5],[-.07,.09,-3.89,.69,1.57,-3.32],[-.45,.04,-3.91,.34,1.47,-3.21],[-.48,.03,-3.93,.24,1.41,-3.06],[-.47,.02,-3.95,.25,1.4,-3.04],[-.47,.02,-3.96,.25,1.4,-3.02],[-.46,.02,-3.95,.25,1.41,-3.02],[-.46,.02,-3.93,.25,1.43,-3.12],[-.46,.02,-3.89,.25,1.43,-3.26],[-.46,.03,-3.86,.27,1.42,-3.3],[-.45,.02,-3.85,.27,1.43,-3.3],[-.46,.03,-3.79,.28,1.47,-3.3],[-.45,.03,-3.6,.32,1.53,-3.32],[-.45,.03,-3.62,.24,1.55,-3.24],[-.46,.02,-3.65,.24,1.53,-3.27],[-.46,.03,-3.63,.29,1.51,-3.32],[-.45,.03,-3.58,.33,1.52,-3.33],[-.46,.03,-3.6,.29,1.51,-3.32],[-.46,.03,-3.66,.26,1.49,-3.29],[-.46,.03,-3.68,.24,1.49,-3.28],[-.46,.03,-3.63,.24,1.51,-3.29]]},b1d:{frames:133,grid:[88,152],win:[742,488,6],src:[2048,1536],vid:[528,912],f:[978.15,978.4,1019.67,781.96],floor:[.0066,.2162,-1.5805],box:[[-.29,.03,-3.82,.36,1.54,-3.18],[-.38,.06,-3.87,.32,1.59,-3.17],[-.51,.15,-3.66,.25,1.58,-3.04],[-.52,.08,-3.4,.12,1.35,-2.98],[-.68,.01,-3.81,.13,1.05,-2.76],[-.57,-.02,-3.84,.16,.84,-2.54],[-.51,-.01,-3.61,.17,.53,-2.2],[-.47,0,-3.24,.24,.43,-1.97],[-.46,-0,-3.12,.52,.43,-1.93],[-.46,.01,-3.12,.49,.41,-1.94],[-.43,.01,-3.18,.51,.41,-1.94],[-.41,-0,-3.13,.54,.4,-1.94],[-.42,-.01,-3.16,.53,.39,-1.94],[-.42,-.01,-3.21,.52,.4,-1.94],[-.42,-.01,-3.3,.51,.4,-1.94],[-.42,-.01,-3.32,.5,.4,-1.94],[-.42,-.01,-3.31,.49,.39,-1.94],[-.42,-.01,-3.31,.49,.39,-1.94],[-.42,-.01,-3.3,.5,.39,-1.94],[-.42,-.01,-3.31,.5,.39,-1.94],[-.42,-.01,-3.31,.51,.39,-1.94],[-.42,-.01,-3.31,.5,.39,-1.94],[-.42,-.01,-3.3,.49,.39,-1.94],[-.42,-.01,-3.32,.5,.39,-1.94],[-.42,-.01,-3.3,.49,.4,-1.94],[-.42,-.01,-3.3,.49,.4,-1.94],[-.42,-.01,-3.3,.5,.4,-1.94]]},b2:{frames:184,grid:[108,136],win:[728,446,6],src:[2048,1536],vid:[648,816],f:[978.15,978.4,1019.67,781.96],floor:[.0066,.2162,-1.5805],box:[[.65,-.01,-4.04,1.27,.87,-3.54],[.49,-.02,-3.98,1.2,.8,-3.53],[.36,-.01,-3.98,1.25,.85,-3.43],[.2,.01,-3.85,1.04,.73,-3.28],[.01,.02,-3.48,.73,.83,-3.06],[-.44,.02,-3.43,.53,.56,-2.74],[-.51,.01,-3.08,.35,.79,-2.51],[-.55,0,-3.18,.29,.9,-2.41],[-.59,-0,-3.02,.26,.9,-2.36],[-.65,-.01,-3.32,.25,.92,-2.33],[-.64,-.01,-3.31,.25,.92,-2.31],[-.63,-.01,-3.23,.25,.92,-2.28],[-.61,-0,-3.07,.25,.92,-2.27],[-.61,-0,-3.09,.25,.95,-2.22],[-.58,0,-3,.25,.94,-2.25],[-.58,0,-3.02,.25,.93,-2.27],[-.59,0,-3,.25,.93,-2.26],[-.62,-0,-3.05,.25,.92,-2.29],[-.63,-0,-2.82,.25,.95,-2.23],[-.63,-0,-3.01,.21,1.07,-2.36],[-.58,.01,-2.8,.15,1.29,-2.38],[-.5,.04,-2.89,.23,1.5,-2.23],[-.42,.05,-2.81,.43,1.57,-2.23],[-.37,.05,-2.92,.5,1.5,-2.39],[-.38,.04,-2.88,.41,1.44,-2.43],[-.38,.04,-2.8,.42,1.44,-2.42],[-.38,.04,-2.93,.43,1.45,-2.4],[-.38,.04,-2.84,.4,1.47,-2.4],[-.38,.04,-2.71,.36,1.46,-2.39],[-.38,.04,-2.71,.34,1.51,-2.4],[-.41,.05,-2.75,.34,1.62,-2.42],[-.41,.07,-2.82,.21,1.69,-2.4],[-.44,.02,-3,.01,1.7,-2.42],[-.46,.03,-3.15,-0,1.69,-2.52],[-.45,.02,-3.28,.06,1.65,-2.61],[-.3,.01,-3.2,.16,1.64,-2.73],[-.2,.03,-3.34,.28,1.66,-2.9]]},b2d:{frames:97,grid:[144,156],win:[670,754,4],src:[2048,1536],vid:[576,624],f:[978.15,978.4,1019.67,781.96],floor:[.0066,.2162,-1.5805],box:[[-.66,.01,-2.54,.15,.93,-1.98],[-.68,.01,-3.02,.15,.99,-2.05],[-.65,.02,-3.2,.17,1,-2.08],[-.69,-.02,-3.07,.3,.86,-2.04],[-.55,.03,-3.29,.5,.6,-2.08],[-.29,.03,-3.46,.61,.63,-2.06],[-.26,.02,-3.6,.59,.55,-2.11],[-.45,.01,-3.71,.59,.44,-2.07],[-.44,.01,-3.58,.59,.45,-2.07],[-.44,.01,-3.56,.59,.45,-2.08],[-.44,.01,-3.56,.59,.44,-2.1],[-.44,.01,-3.58,.59,.44,-2.09],[-.44,.01,-3.58,.59,.44,-2.08],[-.44,.01,-3.56,.59,.44,-2.08],[-.44,.01,-3.55,.58,.44,-2.08],[-.44,.01,-3.55,.59,.44,-2.08],[-.44,.01,-3.56,.59,.44,-2.08],[-.44,.01,-3.54,.59,.44,-2.08],[-.44,.01,-3.54,.59,.44,-2.08],[-.44,.01,-3.54,.58,.44,-2.08]]},c1:{frames:65,grid:[126,144],win:[790,526,4],src:[2048,1536],vid:[504,576],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.65,.04,-3.81,-.14,1.41,-3.4],[-.66,.05,-3.85,-.19,1.49,-3.41],[-.68,.05,-3.83,-.23,1.52,-3.46],[-.68,.03,-3.83,-.22,1.5,-3.49],[-.67,.03,-3.86,-.18,1.43,-3.48],[-.65,.06,-3.89,-.12,1.43,-3.42],[-.62,.13,-3.79,.03,1.52,-3.41],[-.44,.18,-3.64,.22,1.51,-3.18],[-.29,.15,-3.62,.55,1.44,-3.16],[-.11,.03,-3.59,.58,1.45,-3.05],[.01,.01,-3.62,.59,1.45,-2.93],[.05,.02,-3.65,.63,1.46,-2.94],[.06,.02,-3.63,.67,1.46,-2.94]]},c1d:{frames:106,grid:[114,162],win:[786,512,4],src:[2048,1536],vid:[456,648],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.09,.01,-3.6,.36,1.5,-2.91],[-.13,.02,-3.57,.4,1.49,-2.99],[-.18,.04,-3.59,.4,1.47,-3.01],[-.19,.15,-3.61,.4,1.46,-2.99],[-.14,.11,-3.66,.41,1.43,-3.21],[-.16,.1,-3.7,.43,1.45,-3.36],[-.16,.13,-3.77,.46,1.48,-3.51],[-.09,.11,-3.83,.49,1.52,-3.6],[-0,.09,-3.91,.53,1.48,-3.7],[.05,.16,-3.99,.59,1.46,-3.74],[-0,.2,-4.03,.61,1.51,-3.75],[-.06,.19,-4.02,.53,1.49,-3.75],[-.17,.17,-3.99,.42,1.44,-3.74],[-.36,.17,-4,.28,1.48,-3.75],[-.52,.11,-3.98,.03,1.53,-3.72],[-.7,.16,-4.02,-.12,1.59,-3.61],[-.75,.17,-3.96,-.41,1.56,-3.7],[-.76,.45,-3.93,-.58,1.37,-3.84],[-.78,.89,-3.97,-.6,1.13,-3.91],null,null,null]},c1x:{frames:161,grid:[102,156],win:[886,492,4],src:[2048,1536],vid:[408,624],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[.07,.02,-3.62,.67,1.46,-2.95],[.07,.02,-3.63,.66,1.47,-2.96],[.06,.02,-3.65,.65,1.46,-2.98],[.06,.02,-3.65,.65,1.46,-2.98],[.07,.02,-3.61,.65,1.46,-3],[.07,.02,-3.62,.65,1.46,-3.01],[.04,.03,-3.65,.65,1.51,-3.11],[.02,.03,-3.71,.62,1.61,-3.15],[-.11,.06,-3.76,.48,1.62,-3.26],[-.21,.06,-3.82,.4,1.64,-3.4],[-.24,.03,-3.86,.36,1.62,-3.43],[-.27,.04,-3.89,.34,1.62,-3.46],[-.28,.07,-3.88,.33,1.62,-3.46],[-.19,.17,-3.82,.35,1.62,-3.34],[-.22,.16,-3.88,.32,1.62,-3.22],[-.2,.11,-3.88,.31,1.61,-3.13],[-.2,.13,-3.85,.37,1.61,-3.16],[-.17,.1,-3.78,.43,1.6,-3.26],[-.19,.03,-3.72,.47,1.56,-3.29],[-.15,.04,-3.73,.49,1.59,-3.24],[-.14,.03,-3.73,.5,1.61,-3.21],[-.13,.03,-3.72,.51,1.6,-3.21],[-.12,.03,-3.72,.43,1.58,-3.25],[-.11,.03,-3.71,.44,1.56,-3.27],[-.12,.03,-3.71,.44,1.55,-3.27],[-.14,.02,-3.72,.4,1.55,-3.25],[-.17,.02,-3.71,.41,1.56,-3.24],[-.18,.02,-3.7,.43,1.56,-3.26],[-.21,.03,-3.71,.41,1.56,-3.28],[-.26,.04,-3.74,.36,1.57,-3.32],[-.31,.07,-3.79,.33,1.57,-3.41],[-.33,.08,-3.81,.31,1.59,-3.48],[-.35,.1,-3.83,.3,1.59,-3.52]]},c2:{frames:280,grid:[126,180],win:[778,450,4],src:[2048,1536],vid:[504,720],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.7,.03,-3.69,-.03,.98,-3.41],[-.7,.03,-3.69,-.02,.98,-3.41],[-.7,.03,-3.69,-.02,.98,-3.42],[-.66,.03,-3.69,-.02,.98,-3.41],[-.7,.02,-3.68,-.03,.96,-3.4],[-.7,.03,-3.82,-.03,.95,-3.39],[-.7,.05,-3.75,-.02,1.01,-3.36],[-.69,.09,-3.65,.08,1.1,-3.31],[-.59,.06,-3.57,.13,1.18,-3.18],[-.48,.01,-3.61,.43,1.2,-3.1],[-.21,.08,-3.45,.47,1.14,-2.97],[-.14,.06,-3.46,.53,1.14,-2.94],[-.09,.07,-3.39,.57,1.14,-2.84],[-.05,.04,-3.41,.59,1.14,-2.8],[-.04,.05,-3.42,.61,1.14,-2.79],[-.08,.05,-3.45,.61,1.14,-2.8],[-.11,.05,-3.46,.62,1.15,-2.83],[-.13,.05,-3.47,.62,1.15,-2.82],[-.13,.03,-3.48,.62,1.15,-2.8],[-.13,.04,-3.49,.6,1.17,-2.83],[-.2,.03,-3.5,.58,1.25,-3],[-.17,.08,-3.56,.56,1.29,-3.1],[-.13,.3,-3.61,.55,1.25,-3.21],[-.14,.27,-3.71,.47,1.24,-3.31],[-.12,.16,-3.79,.48,1.25,-3.34],[-.1,.15,-3.86,.47,1.3,-3.46],[-.16,.18,-3.86,.44,1.41,-3.42],[-.2,.16,-3.79,.4,1.38,-3.23],[-.23,.05,-3.71,.36,1.31,-3.17],[-.14,.05,-3.56,.33,1.32,-3.15],[-.12,.06,-3.5,.32,1.32,-3.13],[-.12,.05,-3.62,.35,1.32,-3.14],[-.12,.06,-3.68,.4,1.33,-3.19],[-.15,.08,-3.68,.44,1.33,-3.21],[-.25,.12,-3.6,.46,1.37,-3.15],[-.31,.13,-3.46,.42,1.41,-3.06],[-.3,.05,-3.52,.41,1.44,-3],[-.19,.02,-3.26,.46,1.5,-2.95],[-.1,.02,-3.23,.5,1.51,-2.85],[-.09,.03,-3.22,.55,1.51,-2.78],[-.03,.03,-3.2,.6,1.52,-2.83],[-.02,.04,-3.21,.62,1.53,-2.89],[-.07,.04,-3.26,.6,1.54,-2.9],[-.12,.03,-3.29,.54,1.59,-2.88],[-.1,.03,-3.32,.46,1.62,-2.87],[-.15,.02,-3.31,.42,1.59,-2.65],[-.09,.02,-3.31,.49,1.62,-2.61],[-.01,.03,-3.31,.57,1.61,-2.59],[.05,.02,-3.34,.58,1.58,-2.65],[.02,.02,-3.35,.55,1.58,-2.83],[-.02,.02,-3.35,.47,1.57,-2.93],[-.07,.03,-3.38,.46,1.55,-2.97],[-.19,.06,-3.41,.45,1.54,-3],[-.18,.03,-3.35,.44,1.56,-3.05],[-.11,.03,-3.35,.45,1.58,-3.01],[-.09,.04,-3.35,.44,1.58,-2.88]]},c2d:{frames:59,grid:[132,150],win:[838,612,4],src:[2048,1536],vid:[528,600],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[.07,.12,-3.67,.61,1.3,-3.22],[.09,.11,-3.59,.59,1.29,-3.15],[.07,.12,-3.6,.7,1.16,-3.09],[.01,.02,-3.5,.79,.91,-3.06],[-.13,.01,-3.61,.98,.55,-2.95],[-.37,0,-3.63,.81,.43,-2.78],[-.41,-0,-3.65,.68,.41,-2.76],[-.39,-0,-3.65,.71,.52,-2.75],[-.38,-0,-3.39,.81,.4,-2.75],[-.37,-0,-3.67,.79,.4,-2.74],[-.38,-.01,-3.67,.79,.39,-2.71],[-.37,-0,-3.66,.81,.39,-2.71]]},dcalm:{frames:301,grid:[92,148],win:[330,86,6],src:[1088,1136],vid:[552,888],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[null,null,null,null,null,null,null,null,null,null,null,[.53,.29,-4.36,.98,.57,-3.88],[.66,.05,-4.44,.98,1.14,-4.27],[.62,.05,-4.41,.95,1.68,-4.21],[.53,.08,-4.39,.94,1.68,-4.12],[.45,.08,-4.38,.91,1.68,-4.08],[.12,.08,-4.37,.88,1.67,-3.96],[-.09,.09,-4.35,.83,1.63,-3.77],[-.11,.09,-4.32,.78,1.63,-3.7],[.05,.1,-4.26,.75,1.65,-3.81],[.05,.06,-4.26,.74,1.64,-3.83],[-0,.07,-4.16,.54,1.66,-3.75],[-.11,.07,-4,.44,1.69,-3.65],[-.38,.07,-3.83,.39,1.68,-3.54],[-.42,.08,-3.8,.37,1.68,-3.3],[-.29,.09,-3.78,.37,1.67,-3.25],[-.26,.07,-3.76,.35,1.67,-3.28],[-.35,.05,-3.74,.3,1.68,-3.25],[-.41,.04,-3.67,.23,1.69,-3.21],[-.45,.05,-3.5,.16,1.69,-3.17],[-.48,.03,-3.32,.12,1.69,-3.04],[-.46,.04,-3.26,.14,1.67,-2.89],[-.44,.03,-3.19,.19,1.66,-2.73],[-.43,.03,-3.15,.21,1.67,-2.64],[-.38,.02,-3.1,.19,1.69,-2.58],[-.34,.04,-2.98,.22,1.69,-2.57],[-.33,.04,-2.71,.25,1.69,-2.46],[-.34,.03,-2.7,.23,1.69,-2.3],[-.38,.02,-2.67,.17,1.68,-2.24],[-.41,.02,-2.58,.11,1.68,-2.13],[-.41,.03,-2.55,.1,1.68,-2.17],[-.41,.02,-2.52,.11,1.68,-2.11],[-.41,.02,-2.48,.14,1.68,-2.15],[-.41,.02,-2.46,.15,1.68,-2.1],[-.4,.02,-2.46,.15,1.68,-2.14],[-.41,.02,-2.47,.14,1.69,-2.09],[-.42,.02,-2.49,.12,1.69,-2.13],[-.44,.02,-2.49,.11,1.69,-2.13],[-.46,.02,-2.47,.12,1.69,-2.14],[-.47,.02,-2.44,.13,1.69,-2.15],[-.47,.02,-2.44,.14,1.69,-2.16],[-.44,.02,-2.45,.16,1.68,-2.17],[-.41,.02,-2.46,.17,1.66,-2.16],[-.39,.02,-2.47,.2,1.65,-2.16],[-.36,.02,-2.48,.22,1.65,-2.18],[-.32,.02,-2.49,.26,1.68,-2.22],[-.33,.02,-2.5,.29,1.68,-2.25],[-.33,.03,-2.5,.32,1.67,-2.22],[-.37,.04,-2.5,.33,1.67,-2.25],[-.4,.04,-2.53,.3,1.67,-2.29],[-.44,.04,-2.55,.21,1.68,-2.29]]},dcheat:{frames:1769,grid:[96,172],win:[302,52,6],src:[1088,1136],vid:[576,1032],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,[.78,.67,-4.3,.96,.87,-4.26],null,null,null,[.83,.04,-4.37,.97,.91,-4.27],[.57,.12,-4.34,.95,1.67,-4.07],[.46,.17,-4.32,.93,1.65,-3.96],[.32,.15,-4.31,.92,1.62,-3.96],[.32,.1,-4.3,.9,1.62,-3.96],[.27,.07,-4.28,.83,1.62,-3.87],[.2,.06,-4.24,.62,1.64,-3.8],[.01,.05,-4.26,.54,1.65,-3.73],[-.16,.08,-4.17,.49,1.64,-3.69],[-.27,.08,-4.12,.43,1.65,-3.68],[-.3,.05,-4.09,.39,1.63,-3.72],[-.44,.04,-4.03,.31,1.65,-3.72],[-.56,.06,-4.02,.22,1.65,-3.68],[-.6,.07,-3.98,.12,1.65,-3.61],[-.63,.09,-3.95,.09,1.65,-3.57],[-.67,.09,-3.94,.11,1.65,-3.43],[-.65,.1,-3.92,.11,1.65,-3.35],[-.64,.09,-3.91,.09,1.65,-3.36],[-.6,.08,-3.9,.09,1.65,-3.38],[-.61,.1,-3.84,.07,1.65,-3.4],[-.59,.06,-3.83,.07,1.65,-3.37],[-.58,.04,-3.78,.09,1.65,-3.38],[-.56,.04,-3.75,.14,1.64,-3.37],[-.51,.04,-3.7,.26,1.66,-3.33],[-.5,.06,-3.6,.31,1.66,-3.26],[-.49,.06,-3.42,.35,1.67,-3.17],[-.49,.03,-3.36,.32,1.66,-3.05],[-.52,.05,-3.34,.24,1.65,-2.92],[-.56,.02,-3.28,.17,1.65,-2.82],[-.59,.03,-3.16,.14,1.66,-2.72],[-.56,.03,-2.97,.1,1.67,-2.66],[-.51,.03,-2.88,.12,1.66,-2.57],[-.48,.05,-2.85,.13,1.65,-2.43],[-.44,.02,-2.81,.16,1.66,-2.39],[-.43,.03,-2.73,.24,1.67,-2.36],[-.33,.06,-2.59,.32,1.66,-2.34],[-.32,.04,-2.54,.33,1.67,-2.31],[-.29,.03,-2.51,.26,1.68,-2.28],[-.32,.03,-2.5,.22,1.68,-2.26],[-.32,.03,-2.45,.21,1.68,-2.23],[-.33,.03,-2.46,.23,1.69,-1.94],[-.31,.02,-2.47,.23,1.68,-2.13],[-.35,.02,-2.48,.22,1.68,-2.2],[-.45,.02,-2.47,.21,1.68,-2.19],[-.46,.02,-2.5,.23,1.68,-2.17],[-.47,.02,-2.46,.27,1.67,-2.17],[-.41,.02,-2.45,.27,1.67,-2.18],[-.4,.02,-2.45,.26,1.67,-2.19],[-.39,.02,-2.46,.25,1.68,-2.2],[-.32,.02,-2.46,.26,1.69,-2.22],[-.29,.02,-2.47,.3,1.67,-2.24],[-.28,.02,-2.49,.33,1.67,-2.25],[-.28,.02,-2.51,.33,1.66,-2.24],[-.28,.03,-2.52,.31,1.66,-2.24],[-.28,.02,-2.53,.31,1.67,-2.25],[-.31,.03,-2.53,.33,1.66,-2.25],[-.35,.02,-2.56,.35,1.66,-2.25],[-.33,.02,-2.55,.36,1.66,-2.24],[-.33,.02,-2.58,.35,1.65,-2.23],[-.27,.02,-2.58,.33,1.64,-2.22],[-.32,.02,-2.57,.33,1.64,-2.23],[-.31,.02,-2.55,.32,1.65,-2.21],[-.28,.02,-2.54,.31,1.64,-2.18],[-.28,.02,-2.54,.3,1.64,-2.18],[-.27,.02,-2.54,.29,1.64,-2.18],[-.25,.02,-2.47,.3,1.64,-2.18],[-.24,.02,-2.45,.3,1.64,-2.18],[-.24,.02,-2.53,.3,1.63,-2.17],[-.26,.02,-2.52,.31,1.63,-2.18],[-.28,.03,-2.47,.32,1.66,-2.2],[-.33,.04,-2.44,.33,1.67,-2.2],[-.31,.03,-2.45,.3,1.67,-2.07],[-.3,.02,-2.48,.22,1.67,-2.08],[-.35,.02,-2.47,.15,1.66,-1.95],[-.36,.02,-2.44,.12,1.67,-1.9],[-.37,.01,-2.39,.17,1.66,-1.9],[-.37,.01,-2.45,.17,1.66,-1.92],[-.35,.01,-2.51,.17,1.65,-1.93],[-.33,.01,-2.46,.19,1.65,-1.92],[-.31,.01,-2.43,.21,1.65,-1.91],[-.31,.01,-2.44,.21,1.65,-1.92],[-.29,.02,-2.44,.23,1.65,-1.96],[-.26,.01,-2.4,.25,1.66,-2.02],[-.22,.03,-2.41,.34,1.64,-2.06],[-.17,.04,-2.4,.39,1.63,-2.09],[-.16,.02,-2.41,.37,1.63,-2.11],[-.18,.02,-2.4,.36,1.64,-2.13],[-.2,.02,-2.4,.35,1.64,-2.14],[-.25,.02,-2.41,.35,1.62,-2.13],[-.31,.03,-2.42,.32,1.6,-2.08],[-.31,.02,-2.47,.31,1.61,-2.03],[-.29,.02,-2.49,.36,1.61,-2.03],[-.28,.02,-2.44,.38,1.62,-2.05],[-.26,.02,-2.4,.39,1.66,-2.08],[-.27,.02,-2.4,.35,1.65,-2.08],[-.29,.02,-2.41,.33,1.65,-2.09],[-.3,.02,-2.43,.33,1.65,-2.09],[-.31,.02,-2.43,.34,1.65,-2.08],[-.34,.02,-2.43,.33,1.64,-2.08],[-.38,.02,-2.41,.34,1.66,-2.1],[-.4,.02,-2.4,.35,1.67,-2.15],[-.4,.02,-2.4,.35,1.67,-2.14],[-.36,.02,-2.4,.32,1.67,-2.13],[-.34,.02,-2.4,.29,1.67,-2.14],[-.35,.02,-2.4,.29,1.68,-2.15],[-.36,.02,-2.4,.31,1.68,-2.15],[-.36,.02,-2.4,.31,1.69,-2.17],[-.35,.02,-2.4,.31,1.69,-2.18],[-.35,.02,-2.41,.3,1.68,-2.17],[-.35,.02,-2.41,.29,1.67,-2.16],[-.35,.02,-2.41,.29,1.66,-2.15],[-.35,.02,-2.41,.28,1.67,-2.16],[-.37,.02,-2.4,.31,1.68,-2.15],[-.36,.02,-2.41,.32,1.68,-2.13],[-.35,.02,-2.41,.31,1.67,-2.08],[-.3,.02,-2.41,.32,1.65,-2.03],[-.25,.02,-2.41,.33,1.64,-2],[-.23,.02,-2.41,.35,1.64,-1.98],[-.22,.02,-2.4,.37,1.65,-1.98],[-.17,.02,-2.37,.4,1.68,-1.98],[-.14,.03,-2.36,.39,1.69,-1.96],[-.17,.03,-2.37,.37,1.68,-1.92],[-.18,.02,-2.35,.35,1.67,-1.81],[-.22,.02,-2.32,.31,1.67,-1.77],[-.27,.02,-2.26,.28,1.67,-1.72],[-.35,.02,-2.19,.25,1.67,-1.81],[-.42,.03,-2.12,.26,1.67,-1.8],[-.41,.03,-2.13,.27,1.66,-1.81],[-.41,.04,-2.1,.26,1.67,-1.83],[-.37,.04,-2.07,.23,1.66,-1.82],[-.36,.04,-2.07,.24,1.64,-1.79],[-.37,.04,-2.08,.26,1.65,-1.8],[-.4,.04,-2.07,.26,1.68,-1.84],[-.39,.04,-2.08,.25,1.69,-1.84],[-.38,.04,-2.07,.25,1.68,-1.82],[-.37,.04,-2.05,.27,1.69,-1.84],[-.35,.04,-2.04,.31,1.68,-1.85],[-.35,.04,-2.04,.3,1.68,-1.83],[-.36,.04,-2.05,.3,1.67,-1.81],[-.37,.04,-2.06,.3,1.64,-1.79],[-.36,.04,-2.06,.3,1.64,-1.79],[-.37,.04,-2.05,.29,1.64,-1.79],[-.35,.04,-2.03,.3,1.66,-1.8],[-.36,.04,-2.03,.28,1.68,-1.77],[-.36,.04,-2.04,.27,1.67,-1.73],[-.36,.04,-2.05,.27,1.66,-1.71],[-.36,.04,-2.03,.28,1.65,-1.69],[-.36,.04,-2.02,.28,1.64,-1.69],[-.37,.04,-2.02,.27,1.64,-1.69],[-.36,.04,-2.04,.26,1.65,-1.72],[-.29,.04,-2.08,.25,1.66,-1.7],[-.26,.04,-2.11,.26,1.66,-1.67],[-.25,.03,-2.13,.26,1.66,-1.59],[-.24,.03,-2.14,.26,1.67,-1.61],[-.23,.03,-2.18,.25,1.67,-1.57],[-.22,.03,-2.09,.25,1.67,-1.58],[-.22,.03,-2.08,.25,1.66,-1.57],[-.21,.03,-2.13,.26,1.66,-1.57],[-.21,.04,-2.14,.26,1.66,-1.63],[-.24,.04,-2.13,.26,1.66,-1.71],[-.36,.04,-2.14,.25,1.67,-1.78],[-.37,.04,-2.12,.25,1.67,-1.8],[-.4,.04,-2.09,.24,1.67,-1.81],[-.4,.04,-2.06,.26,1.67,-1.82],[-.39,.05,-2.09,.27,1.67,-1.81],[-.31,.04,-2.13,.27,1.67,-1.79],[-.25,.04,-2.17,.26,1.67,-1.77],[-.23,.04,-2.2,.29,1.67,-1.73],[-.22,.04,-2.2,.3,1.66,-1.69],[-.21,.04,-2.2,.3,1.66,-1.68],[-.21,.04,-2.2,.29,1.66,-1.68],[-.22,.04,-2.21,.31,1.66,-1.71],[-.22,.05,-2.2,.32,1.66,-1.72],[-.23,.04,-2.17,.35,1.66,-1.72],[-.24,.04,-2.13,.34,1.66,-1.72],[-.28,.04,-2.07,.33,1.66,-1.73],[-.32,.05,-2.03,.32,1.66,-1.73],[-.32,.05,-2.01,.3,1.67,-1.73],[-.33,.05,-2,.3,1.66,-1.7],[-.34,.05,-1.99,.3,1.63,-1.67],[-.35,.05,-1.98,.3,1.59,-1.65],[-.35,.05,-1.98,.28,1.6,-1.64],[-.33,.05,-1.98,.28,1.62,-1.63],[-.32,.05,-1.99,.28,1.63,-1.63],[-.31,.05,-2,.27,1.63,-1.63],[-.31,.05,-2.01,.27,1.64,-1.64],[-.32,.05,-2.01,.28,1.65,-1.65],[-.3,.05,-2.02,.28,1.65,-1.67],[-.25,.05,-2.03,.29,1.66,-1.68],[-.24,.05,-2.05,.28,1.65,-1.6],[-.24,.04,-2.09,.26,1.66,-1.61],[-.26,.04,-2.13,.25,1.66,-1.68],[-.31,.04,-2.13,.25,1.66,-1.71],[-.38,.05,-2.08,.25,1.66,-1.72],[-.38,.05,-2.07,.24,1.67,-1.74],[-.39,.05,-2.07,.24,1.67,-1.75],[-.38,.05,-2.07,.23,1.66,-1.76],[-.37,.05,-2.09,.24,1.66,-1.77],[-.38,.05,-2.09,.23,1.66,-1.78],[-.39,.04,-2.1,.22,1.66,-1.78],[-.39,.04,-2.11,.21,1.62,-1.76],[-.39,.04,-2.14,.21,1.63,-1.75],[-.36,.04,-2.14,.22,1.65,-1.76],[-.3,.05,-2.11,.25,1.66,-1.76],[-.25,.04,-2.08,.27,1.67,-1.75],[-.24,.04,-2.08,.29,1.67,-1.75],[-.24,.04,-2.1,.28,1.68,-1.73],[-.25,.04,-2.15,.25,1.68,-1.72],[-.28,.04,-2.21,.24,1.67,-1.76],[-.3,.04,-2.14,.24,1.66,-1.77],[-.31,.04,-2.2,.17,1.66,-1.77],[-.3,.03,-2.36,.16,1.65,-1.83],[-.26,.02,-2.43,.19,1.65,-1.89],[-.24,.02,-2.49,.22,1.66,-1.95],[-.21,.03,-2.56,.23,1.66,-1.98],[-.21,.03,-2.64,.2,1.66,-1.96],[-.2,.04,-2.57,.18,1.67,-1.97],[-.2,.03,-2.48,.17,1.66,-1.92],[-.21,.03,-2.38,.15,1.65,-1.86],[-.2,.03,-2.42,.16,1.63,-1.77],[-.18,.03,-2.36,.16,1.6,-1.56],[-.18,.03,-2.31,.15,1.6,-1.54],[-.17,.03,-2.3,.15,1.6,-1.54],[-.18,.03,-2.3,.15,1.6,-1.54],[-.18,.03,-2.31,.16,1.61,-1.56],[-.18,.03,-2.39,.16,1.61,-1.57],[-.19,.03,-2.46,.17,1.61,-1.59],[-.23,.03,-2.47,.17,1.62,-1.74],[-.28,.02,-2.46,.18,1.63,-1.9],[-.39,.03,-2.43,.22,1.63,-1.93],[-.4,.03,-2.39,.25,1.62,-1.93],[-.39,.04,-2.36,.26,1.62,-1.91],[-.38,.04,-2.3,.26,1.6,-1.89],[-.39,.04,-2.27,.25,1.6,-1.86],[-.39,.04,-2.26,.25,1.6,-1.85],[-.39,.04,-2.26,.24,1.6,-1.85],[-.39,.04,-2.26,.24,1.6,-1.84],[-.38,.04,-2.27,.25,1.6,-1.84],[-.37,.04,-2.29,.24,1.59,-1.84],[-.36,.04,-2.3,.24,1.6,-1.84],[-.36,.04,-2.28,.23,1.6,-1.84],[-.36,.04,-2.26,.23,1.6,-1.84],[-.37,.04,-2.25,.23,1.61,-1.83],[-.38,.04,-2.29,.21,1.6,-1.83],[-.37,.04,-2.35,.21,1.6,-1.7],[-.22,.03,-2.42,.21,1.62,-1.86],[-.2,.03,-2.46,.19,1.63,-1.64],[-.2,.03,-2.52,.16,1.63,-1.68],[-.2,.03,-2.46,.14,1.63,-1.71],[-.2,.03,-2.47,.14,1.64,-1.71],[-.21,.03,-2.52,.15,1.64,-1.68],[-.22,.03,-2.43,.16,1.64,-1.64],[-.22,.03,-2.37,.16,1.63,-1.62],[-.22,.03,-2.36,.16,1.62,-1.6],[-.23,.03,-2.38,.15,1.62,-1.6],[-.21,.03,-2.38,.15,1.61,-1.48],[-.21,.03,-2.36,.16,1.61,-1.58],[-.23,.03,-2.29,.14,1.61,-1.71],[-.26,.03,-2.33,.14,1.61,-1.8],[-.25,.04,-2.33,.16,1.6,-1.81],[-.26,.04,-2.32,.18,1.61,-1.83],[-.29,.03,-2.4,.19,1.63,-1.89],[-.37,.04,-2.47,.21,1.65,-1.97],[-.38,.07,-2.55,.24,1.67,-2.05],[-.38,.04,-2.57,.27,1.67,-2.19],[-.39,.05,-2.57,.29,1.66,-2.26],[-.42,.03,-2.57,.27,1.64,-2.28],[-.41,.04,-2.59,.23,1.65,-2.24],[-.38,.04,-2.58,.21,1.64,-2.15],[-.32,.02,-2.57,.24,1.62,-2.06],[-.28,.03,-2.57,.28,1.6,-2.02],[-.3,.02,-2.61,.3,1.57,-2.01],[-.33,.01,-2.62,.28,1.54,-2.05],[-.34,.01,-2.63,.25,1.56,-2.06],[-.34,.02,-2.63,.26,1.58,-2.06],[-.34,.01,-2.63,.28,1.58,-2.06],[-.34,.02,-2.63,.28,1.57,-2.06],[-.35,.01,-2.62,.29,1.56,-2.06],[-.34,.01,-2.63,.28,1.56,-2.06],[-.35,.01,-2.63,.28,1.56,-2.06],[-.35,.01,-2.62,.28,1.56,-2.06],[-.35,.01,-2.63,.28,1.56,-2.06],[-.34,.02,-2.63,.28,1.57,-2.06],[-.34,.01,-2.63,.28,1.57,-2.06],[-.34,.01,-2.63,.28,1.57,-2.06],[-.34,.01,-2.63,.28,1.56,-2.06],[-.34,.01,-2.63,.28,1.57,-2.06],[-.34,.01,-2.63,.28,1.57,-2.06],[-.33,.01,-2.63,.28,1.57,-2.04],[-.31,.01,-2.63,.29,1.57,-2.03],[-.3,.01,-2.62,.3,1.57,-2.03],[-.3,.01,-2.62,.3,1.56,-2.02],[-.29,.01,-2.62,.3,1.56,-2.02],[-.3,.01,-2.62,.31,1.56,-2.02],[-.31,.01,-2.62,.31,1.56,-2.02],[-.32,.01,-2.62,.31,1.57,-2.03],[-.32,.01,-2.63,.3,1.57,-2.04],[-.33,.01,-2.63,.3,1.58,-2.06],[-.35,.01,-2.63,.29,1.59,-2.06],[-.36,.01,-2.64,.25,1.59,-2.06],[-.36,.01,-2.63,.2,1.6,-2],[-.34,.01,-2.64,.18,1.6,-1.96],[-.34,.01,-2.64,.18,1.6,-1.95],[-.35,.01,-2.64,.18,1.6,-1.94],[-.34,.01,-2.63,.18,1.6,-1.94],[-.33,.01,-2.63,.18,1.6,-1.93],[-.33,.01,-2.63,.18,1.6,-1.93],[-.33,.01,-2.63,.18,1.6,-1.95],[-.33,.01,-2.62,.21,1.59,-2.01],[-.34,.01,-2.61,.23,1.59,-2.06],[-.37,.01,-2.61,.26,1.59,-2.06],[-.36,.02,-2.61,.26,1.6,-2.06],[-.36,.01,-2.62,.26,1.6,-2.06],[-.36,.01,-2.6,.26,1.56,-2.04],[-.36,.01,-2.59,.27,1.56,-2.04],[-.36,.01,-2.61,.27,1.57,-2.05],[-.38,.01,-2.62,.27,1.58,-2.05],[-.42,.02,-2.63,.26,1.6,-2.06],[-.44,.02,-2.63,.27,1.61,-2.06],[-.4,.02,-2.64,.27,1.6,-2.05],[-.37,.02,-2.63,.27,1.59,-2.05],[-.37,.01,-2.63,.27,1.58,-2.05],[-.37,.02,-2.62,.27,1.57,-2.04],[-.38,.01,-2.62,.27,1.56,-2.03],[-.38,.01,-2.62,.27,1.56,-2.03],[-.39,.01,-2.62,.27,1.56,-2.03],[-.39,.01,-2.62,.26,1.56,-2.02],[-.39,.01,-2.61,.26,1.56,-2.03],[-.39,.01,-2.62,.26,1.56,-2.03],[-.39,.01,-2.62,.27,1.56,-2.03],[-.39,.01,-2.62,.27,1.56,-2.03]]},dclean:{frames:838,grid:[92,160],win:[318,70,6],src:[1088,1136],vid:[552,960],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[[-.44,.02,-2.22,.3,1.65,-1.92],[-.44,.02,-2.2,.31,1.65,-1.92],[-.43,.02,-2.2,.31,1.65,-1.93],[-.43,.02,-2.19,.31,1.65,-1.93],[-.43,.02,-2.2,.31,1.66,-1.93],[-.44,.02,-2.21,.31,1.66,-1.93],[-.44,.02,-2.21,.32,1.65,-1.93],[-.44,.02,-2.21,.34,1.65,-1.94],[-.42,.02,-2.21,.33,1.62,-1.94],[-.41,.02,-2.21,.32,1.58,-1.93],[-.43,.02,-2.21,.32,1.57,-1.93],[-.42,.02,-2.22,.32,1.58,-1.93],[-.44,.02,-2.22,.32,1.59,-1.91],[-.42,.02,-2.24,.29,1.61,-1.89],[-.41,.02,-2.28,.27,1.62,-1.87],[-.41,.02,-2.27,.29,1.61,-1.86],[-.42,.02,-2.25,.31,1.59,-1.87],[-.42,.02,-2.25,.31,1.58,-1.89],[-.41,.02,-2.25,.3,1.56,-1.9],[-.42,.02,-2.26,.3,1.54,-1.91],[-.42,.02,-2.27,.29,1.54,-1.93],[-.43,.02,-2.27,.29,1.53,-1.94],[-.43,.02,-2.26,.28,1.51,-1.93],[-.43,.02,-2.25,.28,1.47,-1.9],[-.44,.01,-2.24,.28,1.43,-1.87],[-.42,.01,-2.22,.27,1.48,-1.89],[-.43,.02,-2.23,.26,1.58,-1.88],[-.41,.02,-2.23,.26,1.63,-1.88],[-.37,.01,-2.26,.27,1.63,-1.79],[-.37,.01,-2.29,.26,1.62,-1.75],[-.38,.01,-2.28,.26,1.62,-1.75],[-.38,.01,-2.19,.26,1.62,-1.75],[-.38,.01,-2.2,.26,1.62,-1.75],[-.37,.01,-2.26,.26,1.63,-1.76],[-.37,.01,-2.36,.26,1.62,-1.84],[-.37,.01,-2.37,.26,1.6,-1.86],[-.37,.01,-2.32,.26,1.6,-1.85],[-.37,.01,-2.3,.26,1.6,-1.84],[-.37,.01,-2.36,.26,1.6,-1.84],[-.39,.01,-2.34,.26,1.6,-1.83],[-.42,.01,-2.3,.25,1.61,-1.84],[-.43,.02,-2.22,.25,1.61,-1.85],[-.44,.02,-2.2,.25,1.61,-1.87],[-.44,.02,-2.23,.28,1.62,-1.85],[-.44,.02,-2.26,.28,1.63,-1.82],[-.43,.02,-2.29,.28,1.64,-1.79],[-.4,.02,-2.33,.28,1.64,-1.82],[-.39,.02,-2.35,.29,1.63,-1.82],[-.39,.02,-2.35,.29,1.63,-1.82],[-.38,.01,-2.33,.29,1.64,-1.83],[-.37,.01,-2.34,.29,1.63,-1.83],[-.37,.01,-2.35,.3,1.64,-1.83],[-.37,.01,-2.26,.29,1.65,-1.83],[-.37,.01,-2.22,.29,1.65,-1.82],[-.37,.01,-2.2,.29,1.64,-1.82],[-.37,.01,-2.24,.29,1.65,-1.82],[-.4,.01,-2.41,.29,1.66,-1.84],[-.43,.01,-2.42,.29,1.67,-1.89],[-.43,.01,-2.4,.29,1.66,-1.88],[-.42,.01,-2.39,.29,1.66,-1.88],[-.43,.01,-2.38,.3,1.66,-1.88],[-.44,.01,-2.38,.3,1.65,-1.85],[-.43,.01,-2.38,.3,1.64,-1.82],[-.43,.01,-2.36,.3,1.63,-1.8],[-.43,.01,-2.33,.3,1.62,-1.8],[-.44,.01,-2.3,.3,1.61,-1.8],[-.43,.02,-2.21,.3,1.61,-1.81],[-.44,.02,-2.18,.31,1.62,-1.83],[-.45,.02,-2.22,.28,1.61,-1.85],[-.43,.02,-2.29,.25,1.6,-1.85],[-.41,.01,-2.34,.25,1.61,-1.8],[-.39,.01,-2.39,.25,1.61,-1.79],[-.37,.01,-2.38,.26,1.61,-1.82],[-.37,.01,-2.35,.28,1.62,-1.81],[-.37,.01,-2.33,.3,1.62,-1.83],[-.37,.01,-2.3,.33,1.63,-1.89],[-.42,.01,-2.26,.35,1.64,-1.91],[-.41,.02,-2.21,.35,1.64,-1.9],[-.43,.01,-2.23,.31,1.63,-1.89],[-.44,.02,-2.21,.28,1.64,-1.88],[-.45,.02,-2.21,.34,1.63,-1.87],[-.45,.02,-2.2,.32,1.61,-1.86],[-.46,.02,-2.21,.32,1.59,-1.85],[-.46,.02,-2.21,.32,1.59,-1.85],[-.46,.02,-2.21,.32,1.59,-1.84],[-.45,.02,-2.21,.31,1.59,-1.84],[-.45,.02,-2.2,.26,1.61,-1.84],[-.44,.02,-2.18,.24,1.62,-1.86],[-.44,.02,-2.17,.25,1.58,-1.84],[-.46,.02,-2.16,.29,1.56,-1.81],[-.44,.02,-2.18,.29,1.51,-1.8],[-.44,.02,-2.19,.29,1.51,-1.8],[-.44,.02,-2.19,.29,1.53,-1.81],[-.4,.01,-2.18,.28,1.54,-1.82],[-.38,.01,-2.17,.28,1.54,-1.81],[-.38,.01,-2.17,.28,1.54,-1.81],[-.4,.02,-2.17,.28,1.55,-1.81],[-.42,.02,-2.17,.29,1.54,-1.8],[-.43,.02,-2.17,.29,1.53,-1.79],[-.43,.02,-2.18,.28,1.53,-1.79],[-.43,.02,-2.18,.27,1.54,-1.79],[-.43,.02,-2.17,.28,1.54,-1.79],[-.43,.02,-2.17,.28,1.55,-1.79],[-.42,.02,-2.17,.28,1.56,-1.79],[-.41,.02,-2.17,.27,1.6,-1.8],[-.4,.02,-2.16,.26,1.59,-1.77],[-.41,.02,-2.19,.26,1.57,-1.75],[-.41,.01,-2.18,.27,1.56,-1.74],[-.4,.02,-2.18,.27,1.57,-1.76],[-.4,.02,-2.17,.27,1.59,-1.78],[-.39,.02,-2.16,.26,1.61,-1.82],[-.38,.02,-2.15,.26,1.66,-1.93],[-.38,.02,-2.15,.26,1.67,-1.94],[-.41,.02,-2.15,.25,1.66,-1.94],[-.44,.02,-2.16,.25,1.67,-1.9],[-.44,.02,-2.19,.26,1.63,-1.83],[-.43,.01,-2.22,.26,1.6,-1.79],[-.43,.01,-2.21,.26,1.6,-1.78],[-.42,.01,-2.19,.26,1.6,-1.78],[-.43,.01,-2.18,.26,1.58,-1.78],[-.43,.01,-2.18,.25,1.57,-1.77],[-.42,.01,-2.19,.25,1.57,-1.78],[-.42,.01,-2.2,.25,1.57,-1.78],[-.43,.01,-2.2,.25,1.57,-1.79],[-.43,.01,-2.21,.25,1.57,-1.81],[-.42,.01,-2.21,.25,1.58,-1.84],[-.41,.01,-2.23,.26,1.63,-1.89],[-.4,.02,-2.25,.26,1.67,-1.95],[-.38,.02,-2.26,.26,1.68,-1.86],[-.38,.01,-2.29,.26,1.67,-1.64],[-.38,.01,-2.19,.26,1.68,-1.63],[-.38,.01,-2.18,.27,1.67,-1.6],[-.38,.01,-2.18,.27,1.67,-1.6],[-.38,.01,-2.18,.27,1.67,-1.6],[-.38,.01,-2.18,.27,1.67,-1.6],[-.38,.01,-2.17,.26,1.67,-1.62],[-.38,.01,-2.17,.26,1.68,-1.73],[-.38,.01,-2.18,.26,1.67,-1.85],[-.42,.01,-2.2,.26,1.66,-1.89],[-.42,.01,-2.19,.26,1.65,-1.88],[-.43,.01,-2.2,.26,1.65,-1.87],[-.43,.02,-2.21,.25,1.64,-1.86],[-.4,.02,-2.19,.25,1.63,-1.84],[-.37,.01,-2.19,.26,1.64,-1.84],[-.37,.01,-2.18,.26,1.64,-1.84],[-.38,.01,-2.17,.26,1.64,-1.84],[-.38,.01,-2.16,.26,1.64,-1.83],[-.38,.01,-2.16,.26,1.63,-1.83],[-.38,.01,-2.16,.26,1.62,-1.82],[-.38,.01,-2.17,.26,1.58,-1.8],[-.38,.01,-2.19,.26,1.57,-1.79],[-.37,.01,-2.27,.26,1.59,-1.8],[-.37,.01,-2.22,.26,1.63,-1.82],[-.38,.01,-2.21,.26,1.64,-1.84],[-.38,.01,-2.18,.26,1.66,-1.86],[-.37,.01,-2.17,.26,1.67,-1.87],[-.38,.01,-2.17,.26,1.66,-1.86],[-.39,.01,-2.17,.25,1.66,-1.83],[-.38,.01,-2.18,.25,1.66,-1.79],[-.37,.01,-2.18,.26,1.66,-1.77],[-.38,.01,-2.18,.26,1.66,-1.77],[-.38,.01,-2.17,.26,1.65,-1.77],[-.38,.01,-2.17,.26,1.65,-1.75],[-.38,.01,-2.17,.26,1.64,-1.69],[-.38,.01,-2.17,.26,1.62,-1.53],[-.38,.01,-2.17,.27,1.61,-1.56],[-.39,.01,-2.17,.27,1.61,-1.69],[-.41,0,-2.17,.26,1.62,-1.8]]},ddraw:{frames:929,grid:[92,156],win:[330,80,6],src:[1088,1136],vid:[552,936],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[[-.32,.01,-2.45,.41,1.49,-1.92],[-.32,.01,-2.44,.41,1.49,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.45,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.43,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.43,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.43,.41,1.51,-1.92],[-.32,.01,-2.43,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.91],[-.32,.01,-2.44,.41,1.5,-1.91],[-.32,.01,-2.43,.41,1.5,-1.91],[-.32,.01,-2.43,.41,1.5,-1.91],[-.32,.01,-2.43,.41,1.5,-1.91],[-.32,.01,-2.43,.41,1.5,-1.91],[-.32,.01,-2.44,.41,1.5,-1.91],[-.32,.01,-2.44,.41,1.5,-1.91],[-.32,.01,-2.44,.41,1.51,-1.91],[-.32,.01,-2.44,.41,1.51,-1.91],[-.32,.01,-2.44,.4,1.5,-1.91],[-.32,.01,-2.43,.4,1.5,-1.91],[-.33,.01,-2.41,.36,1.45,-1.91],[-.34,.01,-2.42,.36,1.45,-1.91],[-.34,.01,-2.43,.36,1.49,-1.92],[-.34,.01,-2.42,.34,1.53,-1.93],[-.34,.01,-2.43,.34,1.55,-1.93],[-.34,.01,-2.43,.33,1.57,-1.92],[-.34,.01,-2.43,.33,1.59,-1.92],[-.34,.01,-2.44,.33,1.58,-1.92],[-.34,.01,-2.44,.33,1.59,-1.92],[-.34,.01,-2.43,.32,1.59,-1.92],[-.34,.01,-2.43,.32,1.6,-1.93],[-.34,.01,-2.42,.32,1.62,-1.93],[-.34,.01,-2.4,.32,1.63,-1.95],[-.34,.01,-2.4,.32,1.64,-1.95],[-.34,.01,-2.39,.33,1.64,-1.96],[-.33,.02,-2.39,.33,1.64,-1.95],[-.33,.02,-2.39,.33,1.64,-1.94],[-.33,.01,-2.4,.33,1.63,-1.93],[-.33,.01,-2.41,.33,1.63,-1.93],[-.32,.02,-2.41,.33,1.63,-1.93],[-.33,.01,-2.4,.31,1.58,-1.91],[-.33,.01,-2.44,.31,1.51,-1.89],[-.33,.01,-2.47,.31,1.53,-1.9],[-.33,.01,-2.46,.31,1.58,-1.91],[-.32,.01,-2.46,.31,1.6,-1.93],[-.32,.01,-2.47,.33,1.63,-1.94],[-.32,.02,-2.48,.34,1.64,-1.95],[-.32,.01,-2.47,.34,1.64,-1.96],[-.32,.01,-2.46,.34,1.64,-1.96],[-.32,.01,-2.46,.33,1.64,-1.95],[-.32,.01,-2.46,.33,1.64,-1.95],[-.32,.01,-2.45,.34,1.64,-1.95],[-.32,.01,-2.44,.34,1.64,-1.95],[-.32,.02,-2.45,.34,1.64,-1.95],[-.32,.02,-2.45,.34,1.64,-1.95],[-.32,.02,-2.45,.34,1.64,-1.95],[-.32,.02,-2.45,.34,1.64,-1.95],[-.32,.02,-2.37,.34,1.64,-1.95],[-.32,.01,-2.34,.33,1.64,-1.96],[-.33,.02,-2.3,.36,1.63,-1.99],[-.31,.02,-2.33,.4,1.63,-2.03],[-.24,.05,-2.41,.39,1.64,-2.08],[-.23,.02,-2.55,.39,1.61,-2.11],[-.24,.02,-2.63,.36,1.58,-2],[-.25,.02,-2.63,.36,1.56,-2],[-.25,.01,-2.62,.37,1.56,-1.94],[-.25,.01,-2.62,.36,1.56,-1.98],[-.26,.01,-2.62,.36,1.58,-2.08],[-.26,.01,-2.64,.36,1.61,-2.17],[-.28,.01,-2.67,.36,1.61,-2.18],[-.28,.01,-2.66,.36,1.62,-2.15],[-.28,.02,-2.66,.36,1.62,-2.2],[-.28,.02,-2.66,.36,1.62,-2.19],[-.27,.02,-2.65,.35,1.62,-2.19],[-.25,.02,-2.61,.35,1.63,-2.2],[-.22,.03,-2.57,.38,1.66,-2.19],[-.12,.05,-2.47,.46,1.68,-2.15],[-.05,.03,-2.38,.44,1.69,-2.12],[-.07,.02,-2.35,.43,1.69,-2.06],[-.09,.01,-2.35,.42,1.69,-2.05],[-.13,.01,-2.34,.38,1.68,-1.95],[-.19,.02,-2.35,.33,1.68,-1.93],[-.21,.03,-2.26,.3,1.68,-1.87],[-.23,.01,-2.25,.29,1.68,-1.89],[-.23,.01,-2.33,.29,1.68,-1.82],[-.23,.01,-2.35,.32,1.68,-1.78],[-.24,.01,-2.33,.32,1.68,-1.9],[-.27,.01,-2.33,.3,1.69,-1.94],[-.27,.01,-2.34,.28,1.68,-1.97],[-.28,.01,-2.33,.31,1.67,-1.98],[-.28,.01,-2.31,.33,1.67,-1.99],[-.28,.01,-2.31,.32,1.67,-2],[-.28,.01,-2.31,.31,1.67,-2.01],[-.3,.01,-2.32,.29,1.66,-2],[-.33,.01,-2.35,.28,1.65,-1.99],[-.35,.01,-2.37,.28,1.65,-1.99],[-.36,.01,-2.37,.28,1.65,-1.99],[-.36,.01,-2.35,.28,1.65,-2],[-.36,.01,-2.35,.28,1.64,-2],[-.37,.01,-2.36,.29,1.64,-2],[-.37,.01,-2.37,.28,1.64,-2],[-.34,.01,-2.38,.28,1.65,-2.03],[-.32,.01,-2.37,.28,1.67,-2.03],[-.33,.01,-2.37,.29,1.67,-2.03],[-.32,.02,-2.38,.3,1.67,-1.99],[-.31,.04,-2.39,.27,1.67,-1.95],[-.32,.05,-2.42,.24,1.66,-1.97],[-.34,.02,-2.47,.27,1.66,-2.07],[-.37,.02,-2.52,.33,1.66,-2.13],[-.45,.02,-2.58,.38,1.65,-2.16],[-.45,.02,-2.62,.38,1.63,-2.19],[-.43,.04,-2.69,.37,1.63,-2.22],[-.43,.05,-2.73,.32,1.62,-2.23],[-.42,.05,-2.76,.28,1.62,-2.2],[-.37,.04,-2.81,.28,1.63,-2.17],[-.34,.04,-2.82,.24,1.63,-2.18],[-.33,.02,-2.82,.22,1.64,-2.16],[-.33,.01,-2.77,.19,1.65,-2.17],[-.36,.02,-2.71,.2,1.64,-2.17],[-.38,.02,-2.64,.21,1.64,-2.13],[-.4,.03,-2.59,.23,1.64,-2.19],[-.4,.04,-2.59,.29,1.65,-2.18],[-.37,.03,-2.59,.33,1.64,-2.2],[-.33,.03,-2.59,.33,1.65,-2.24],[-.28,.03,-2.6,.34,1.65,-2.29],[-.22,.02,-2.62,.37,1.65,-2.33],[-.21,.03,-2.63,.37,1.65,-2.35],[-.2,.03,-2.63,.38,1.66,-2.36],[-.2,.03,-2.63,.38,1.64,-2.36],[-.19,.02,-2.63,.38,1.65,-2.36],[-.17,.02,-2.63,.38,1.66,-2.37],[-.15,.02,-2.63,.38,1.66,-2.37],[-.15,.02,-2.63,.35,1.65,-2.32],[-.14,.02,-2.64,.33,1.64,-2.33],[-.14,.02,-2.64,.34,1.64,-2.34],[-.14,.02,-2.64,.34,1.64,-2.34],[-.14,.02,-2.64,.34,1.65,-2.35],[-.14,.04,-2.64,.34,1.63,-2.36],[-.14,.05,-2.65,.35,1.62,-2.33],[-.13,.06,-2.66,.35,1.61,-2.31],[-.13,.07,-2.65,.35,1.6,-2.3],[-.13,.07,-2.65,.36,1.6,-2.3],[-.13,.07,-2.63,.37,1.61,-2.32],[-.11,.07,-2.63,.37,1.62,-2.35],[-.1,.07,-2.64,.37,1.63,-2.4],[-.11,.07,-2.67,.36,1.65,-2.44],[-.12,.05,-2.84,.33,1.65,-2.49],[-.15,.03,-3.01,.3,1.65,-2.53],[-.21,.03,-3.08,.26,1.65,-2.56],[-.26,.04,-3.14,.22,1.64,-2.61],[-.27,.07,-3.16,.2,1.64,-2.71],[-.3,.05,-3.17,.23,1.64,-2.8],[-.31,.04,-3.19,.29,1.64,-2.87],[-.31,.05,-3.35,.26,1.65,-2.92],[-.27,.06,-3.55,.23,1.65,-2.96],[-.23,.05,-3.6,.19,1.65,-3],[-.2,.03,-3.5,.19,1.64,-3.14],[-.18,.07,-3.54,.25,1.67,-3.23],[-.17,.06,-3.71,.26,1.66,-3.32],[-.15,.04,-3.84,.34,1.66,-3.36],[-.09,.07,-3.89,.55,1.64,-3.41],[-.05,.06,-4.01,.58,1.62,-3.55],[0,.04,-4.08,.54,1.6,-3.64],[.05,.04,-4.1,.63,1.6,-3.72],[.19,.08,-4.13,.73,1.61,-3.76],[.34,.06,-4.18,.8,1.63,-3.79],[.41,.06,-4.28,.87,1.63,-3.83]]},dgood:{frames:530,grid:[102,180],win:[378,158,4],src:[1088,1136],vid:[408,720],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[[-.28,.02,-3.25,.03,1.62,-2.32],[-.3,.03,-3.27,.07,1.55,-2.48],[-.3,.03,-3.43,.08,1.46,-2.61],[-.38,.12,-3.48,.11,1.41,-2.82],[-.48,.02,-3.5,.25,1.21,-2.98],[-.52,-.01,-3.69,.23,.82,-2.9],[-.56,0,-3.77,.3,.61,-2.92],[-.54,.01,-3.88,.33,.6,-3],[-.56,.03,-3.95,.29,.6,-2.98],[-.58,.05,-3.99,.29,.61,-2.94],[-.53,.04,-3.99,.32,.58,-2.88],[-.52,.04,-4.01,.37,.54,-2.88],[-.48,.04,-4.01,.38,.55,-2.87],[-.48,.04,-3.99,.39,.57,-2.88],[-.47,.03,-3.96,.4,.58,-2.9],[-.49,.03,-3.93,.38,.6,-2.9],[-.49,.03,-3.9,.37,.61,-2.88],[-.5,.02,-3.84,.35,.63,-2.88],[-.5,.02,-3.8,.32,.63,-2.9],[-.51,-0,-3.76,.29,.62,-2.88],[-.53,-.01,-3.73,.29,.59,-2.85],[-.55,-.01,-3.72,.3,.57,-2.85],[-.57,-.02,-3.7,.3,.55,-2.85],[-.59,-.01,-3.71,.3,.54,-2.84],[-.61,-.01,-3.7,.3,.53,-2.85],[-.6,-.01,-3.68,.31,.52,-2.84],[-.59,-.01,-3.68,.31,.51,-2.83],[-.58,-.01,-3.68,.32,.52,-2.83],[-.57,-.01,-3.69,.32,.53,-2.83],[-.55,-.01,-3.7,.31,.55,-2.83],[-.54,-.01,-3.71,.32,.56,-2.82],[-.52,-.01,-3.72,.32,.58,-2.83],[-.5,-.01,-3.72,.32,.59,-2.83],[-.48,-.01,-3.72,.33,.59,-2.83],[-.48,-.01,-3.72,.33,.59,-2.82],[-.48,-.01,-3.73,.33,.59,-2.82],[-.47,-0,-3.75,.34,.58,-2.82],[-.49,-0,-3.79,.34,.56,-2.82],[-.51,-0,-3.84,.34,.52,-2.82],[-.55,-0,-3.91,.35,.47,-2.82],[-.56,.01,-4.02,.35,.45,-2.84],[-.57,.01,-4.06,.36,.44,-2.85],[-.56,.01,-4.07,.37,.44,-2.85],[-.58,.01,-4.06,.37,.43,-2.82],[-.57,.01,-4.04,.37,.44,-2.79],[-.57,.01,-4.04,.37,.44,-2.77],[-.58,.01,-4.06,.36,.43,-2.8],[-.61,0,-4.12,.36,.4,-2.8],[-.61,-.01,-4.21,.35,.39,-2.65],[-.61,-.01,-4.1,.35,.39,-2.6],[-.59,-.01,-4.12,.35,.38,-2.6],[-.61,-.01,-4.12,.35,.38,-2.6],[-.61,-.01,-4.13,.34,.38,-2.6],[-.61,-.01,-4.13,.34,.38,-2.6],[-.6,-.01,-4.13,.35,.38,-2.6],[-.61,-.01,-4.13,.35,.38,-2.6],[-.6,-.01,-4.11,.35,.38,-2.6],[-.6,-.01,-4.12,.35,.38,-2.6],[-.6,-.01,-4.11,.35,.38,-2.6],[-.6,-.01,-4.12,.35,.38,-2.61],[-.6,-.01,-4.12,.35,.38,-2.61],[-.6,-.01,-4.14,.36,.38,-2.6],[-.6,-.01,-4.14,.36,.38,-2.61],[-.6,-.01,-4.13,.35,.38,-2.6],[-.6,-.01,-4.15,.36,.38,-2.6],[-.6,-.01,-4.14,.36,.38,-2.61],[-.6,-.01,-4.15,.36,.38,-2.6],[-.6,-.01,-4.16,.36,.38,-2.61],[-.59,-.01,-4.16,.36,.38,-2.61],[-.59,-.01,-4.15,.36,.39,-2.6],[-.6,-.01,-4.14,.36,.38,-2.61],[-.59,-.01,-4.16,.36,.38,-2.6],[-.6,-.01,-4.15,.36,.38,-2.6],[-.59,-.01,-4.15,.36,.38,-2.6],[-.6,-.01,-4.12,.36,.38,-2.61],[-.6,-.01,-4.11,.36,.38,-2.6],[-.6,-.01,-4.12,.36,.38,-2.6],[-.6,-.01,-4.11,.36,.38,-2.6],[-.6,-.01,-4.14,.36,.38,-2.61],[-.51,-.01,-4.15,.36,.38,-2.61],[-.44,-.01,-4.14,.36,.38,-2.61],[-.37,-.01,-4.13,.36,.38,-2.6],[-.31,-.01,-4.13,.36,.38,-2.6],[-.27,-.01,-4.13,.36,.39,-2.6],[-.25,-.01,-4.12,.36,.39,-2.6],[-.23,-.01,-4.1,.36,.39,-2.6],[-.22,-.01,-4.1,.36,.4,-2.6],[-.22,-.01,-4.1,.36,.39,-2.6],[-.22,-.01,-4.08,.36,.39,-2.6],[-.22,-.01,-4.09,.36,.39,-2.6],[-.22,-.01,-4.09,.36,.39,-2.6],[-.22,-.01,-4.08,.36,.39,-2.6],[-.22,-.01,-4.08,.36,.39,-2.6],[-.22,-.01,-4.08,.36,.39,-2.59],[-.23,-.01,-4.09,.36,.39,-2.6],[-.27,-.01,-4.12,.36,.38,-2.59],[-.51,-.01,-4.16,.36,.38,-2.6],[-.57,-.01,-4.14,.36,.38,-2.6],[-.57,-.01,-4.18,.37,.38,-2.61],[-.53,-.01,-4.15,.37,.38,-2.6],[-.52,-.01,-4.16,.37,.38,-2.6],[-.52,-.01,-4.18,.37,.38,-2.6],[-.52,-.01,-4.18,.37,.38,-2.6],[-.53,-.01,-4.17,.37,.38,-2.6],[-.52,-.01,-4.15,.37,.38,-2.6],[-.52,-.01,-4.17,.37,.38,-2.6]]},dshoot:{frames:511,grid:[108,228],win:[374,146,4],src:[1088,1136],vid:[432,912],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[[-.38,.02,-2.61,.29,1.57,-2.04],[-.38,.02,-2.61,.29,1.57,-2.04],[-.38,.02,-2.61,.29,1.57,-2.04],[-.38,.02,-2.61,.29,1.57,-2.04],[-.38,.02,-2.61,.29,1.56,-2.04],[-.38,.02,-2.61,.29,1.57,-2.04],[-.37,.02,-2.61,.3,1.56,-2.04],[-.31,.02,-2.59,.3,1.55,-2.04],[-.35,.02,-2.57,.3,1.53,-2.06],[-.41,.02,-2.55,.26,1.55,-2.06],[-.41,.07,-2.66,.2,1.56,-2.14],[-.35,.04,-2.82,.21,1.59,-2.31],[-.31,.03,-3.02,.15,1.59,-2.11],[-.31,.03,-3.15,.05,1.6,-1.99],[-.33,.04,-3.02,0,1.59,-2.09],[-.34,.03,-3.19,0,1.57,-2.21],[-.3,.02,-3.23,0,1.57,-2.26],[-.29,.02,-3.23,.01,1.58,-2.26],[-.29,.02,-3.21,.01,1.58,-2.24],[-.28,.02,-3.2,.02,1.57,-2.24],[-.28,.02,-3.2,.02,1.57,-2.24],[-.28,.02,-3.2,.02,1.57,-2.27],[-.28,.02,-3.24,.01,1.58,-2.28],[-.27,.02,-3.25,.02,1.58,-2.35],[-.27,.02,-3.22,.02,1.6,-2.43],[-.29,.02,-3.21,.02,1.59,-2.43],[-.3,.03,-3.19,.03,1.59,-2.49],[-.3,.03,-3.18,.03,1.59,-2.55],[-.32,.02,-3.19,.03,1.59,-2.58],[-.34,.02,-3.44,.04,1.59,-2.61],[-.34,.02,-3.43,.05,1.6,-2.61],[-.34,.02,-3.42,.05,1.62,-2.65],[-.35,.02,-3.42,.06,1.62,-2.65],[-.35,.02,-3.4,.08,1.63,-2.68],[-.36,.02,-3.37,.1,1.62,-2.69],[-.34,.02,-3.35,.09,1.62,-2.69],[-.34,.02,-3.32,.09,1.62,-2.69],[-.34,.02,-3.31,.09,1.62,-2.67],[-.33,.02,-3.3,.1,1.62,-2.68],[-.35,.02,-3.31,.11,1.63,-2.7],[-.35,.02,-3.31,.11,1.63,-2.7],[-.36,.02,-3.33,.11,1.63,-2.7],[-.35,.02,-3.35,.11,1.63,-2.7],[-.34,.02,-3.36,.11,1.63,-2.7],[-.35,.02,-3.36,.11,1.63,-2.7],[-.36,.02,-3.36,.09,1.62,-2.69],[-.36,.02,-3.36,.09,1.62,-2.7],[-.36,.02,-3.36,.11,1.62,-2.7],[-.37,.02,-3.37,.11,1.61,-2.7],[-.39,.02,-3.36,.11,1.6,-2.7],[-.43,.02,-3.37,.11,1.6,-2.7],[-.45,.02,-3.36,.12,1.59,-2.71],[-.44,.03,-3.35,.11,1.59,-2.7],[-.45,.03,-3.34,.11,1.6,-2.7],[-.46,.02,-3.35,.11,1.6,-2.71],[-.42,.02,-3.35,.11,1.61,-2.7],[-.44,.02,-3.33,.12,1.62,-2.7],[-.43,.02,-3.33,.14,1.62,-2.7],[-.4,.02,-3.35,.16,1.61,-2.7],[-.37,.02,-3.34,.14,1.62,-2.7],[-.39,.02,-3.32,.13,1.61,-2.7],[-.39,.02,-3.33,.11,1.61,-2.7],[-.39,.02,-3.33,.11,1.6,-2.69],[-.4,.02,-3.32,.12,1.59,-2.7],[-.4,.02,-3.32,.12,1.59,-2.7],[-.39,.02,-3.31,.13,1.59,-2.7],[-.38,.02,-3.31,.15,1.57,-2.7],[-.38,.02,-3.31,.18,1.55,-2.7],[-.39,.02,-3.3,.19,1.54,-2.7],[-.39,.02,-3.29,.2,1.54,-2.7],[-.39,.02,-3.29,.19,1.54,-2.7],[-.39,.02,-3.29,.19,1.53,-2.7],[-.4,.02,-3.29,.19,1.54,-2.69],[-.39,.02,-3.29,.13,1.55,-2.69],[-.38,.02,-3.28,.04,1.58,-2.7],[-.38,.02,-3.29,.03,1.59,-2.7],[-.39,.02,-3.3,.03,1.6,-2.69],[-.39,.02,-3.31,.04,1.61,-2.69],[-.41,.02,-3.3,.04,1.61,-2.7],[-.48,.02,-3.34,.05,1.62,-2.7],[-.51,.03,-3.43,.08,1.63,-2.71],[-.5,.03,-3.44,.08,1.63,-2.71],[-.49,.02,-3.42,.09,1.63,-2.7],[-.5,.03,-3.42,.11,1.63,-2.7],[-.49,.03,-3.42,.09,1.63,-2.71],[-.49,.03,-3.42,.09,1.63,-2.71],[-.49,.03,-3.41,.09,1.63,-2.71],[-.49,.02,-3.4,.09,1.63,-2.7],[-.49,.02,-3.4,.08,1.62,-2.71],[-.49,.02,-3.4,.08,1.62,-2.71],[-.49,.03,-3.4,.08,1.62,-2.71],[-.49,.03,-3.39,.08,1.61,-2.7],[-.47,.02,-3.4,.09,1.61,-2.71],[-.43,.02,-3.41,.07,1.62,-2.7],[-.34,.02,-3.43,.05,1.62,-2.67],[-.32,.02,-3.44,.04,1.62,-2.63],[-.33,.02,-3.43,.03,1.62,-2.63],[-.34,.02,-3.43,.03,1.63,-2.64],[-.37,.02,-3.42,.03,1.63,-2.69],[-.46,.02,-3.42,.04,1.62,-2.7],[-.53,.02,-3.41,.04,1.61,-2.7],[-.53,.02,-3.4,.06,1.61,-2.7],[-.44,.02,-3.41,.06,1.62,-2.71]]},j:{frames:218,grid:[92,136],win:[786,438,6],src:[2048,1536],vid:[552,816],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[null,[-.78,.9,-4.03,-.69,1.46,-3.86],[-.78,.87,-4.02,-.63,1.65,-3.87],[-.8,.74,-4.05,-.59,1.63,-3.91],[-.8,.66,-4.06,-.52,1.61,-3.88],[-.79,.68,-4.05,-.41,1.69,-3.85],[-.77,.69,-3.97,-.29,1.78,-3.52],[-.72,.56,-3.92,-.11,1.82,-3.24],[-.47,.2,-3.81,.09,1.64,-3.36],[-.32,-.01,-3.69,.39,1.28,-3.21],[-.2,-.01,-3.66,.46,1.1,-3.15],[-.18,-.01,-3.69,.5,1.1,-3.15],[-.17,0,-3.69,.52,1.15,-3.14],[-.14,.02,-3.73,.52,1.19,-3.17],[-.15,.01,-3.79,.47,1.21,-3.22],[-.17,.01,-3.85,.44,1.23,-3.13],[-.17,.01,-3.88,.43,1.25,-3.1],[-.17,.01,-3.9,.43,1.24,-3.11],[-.17,.01,-3.9,.45,1.23,-3.13],[-.16,.02,-3.9,.45,1.26,-3.2],[-.17,.02,-3.88,.46,1.22,-3.35],[-.17,.02,-3.87,.46,1.21,-3.36],[-.17,.01,-3.87,.46,1.22,-3.35],[-.17,.02,-3.86,.46,1.22,-3.29],[-.17,.01,-3.86,.46,1.29,-3.38],[-.12,.04,-3.82,.47,1.4,-3.33],[-.07,.05,-3.76,.53,1.5,-3.37],[-.03,.08,-3.68,.61,1.57,-3.32],[-.01,.01,-3.63,.65,1.59,-3.28],[-.03,.05,-3.56,.64,1.59,-3.14],[-.06,.02,-3.53,.53,1.59,-3.01],[-.13,.03,-3.43,.46,1.62,-2.92],[-.19,.04,-3.19,.42,1.65,-2.83],[-.21,.03,-3.02,.38,1.66,-2.71],[-.2,.03,-2.99,.41,1.65,-2.61],[-.17,.01,-2.96,.48,1.66,-2.52],[-.12,.02,-2.91,.57,1.68,-2.44],[-.08,.03,-2.84,.61,1.66,-2.36],[-.07,.02,-2.75,.59,1.66,-2.31],[-.05,0,-2.69,.57,1.67,-2.3],[-.04,0,-2.66,.56,1.66,-2.31],[-.03,-0,-2.67,.55,1.65,-2.3],[-.03,-0,-2.68,.54,1.65,-2.3],[-.04,-0,-2.68,.55,1.66,-2.31]]},jd:{frames:117,grid:[120,132],win:[790,598,4],src:[2048,1536],vid:[480,528],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.14,.02,-3.83,.56,1.31,-3.29],[-.09,.05,-3.89,.62,1.28,-3.35],[-0,.03,-3.81,.67,1.15,-3.17],[-.12,0,-3.85,.71,.91,-3],[-.11,.03,-3.84,.59,.79,-3.07],[-.11,.05,-3.8,.68,.93,-3.08],[-.66,.03,-3.84,.68,1.03,-3.1],[-.68,.01,-3.86,.67,1.03,-3.13],[-.12,.01,-3.86,.67,.93,-3.12],[-.12,.01,-3.85,.66,.92,-3.12],[-.11,.01,-3.84,.67,.91,-3.13],[-.12,.01,-3.83,.67,.92,-3.13],[-.11,.01,-3.81,.67,.91,-3.12],[-.11,.01,-3.8,.68,.91,-3.13],[-.1,.01,-3.79,.68,.9,-3.13],[-.1,.01,-3.79,.68,.9,-3.13],[-.1,.01,-3.77,.67,.92,-3.12],[-.1,.01,-3.76,.67,.85,-3.11],[-.1,.01,-3.86,.62,.81,-3.11],[-.1,.01,-3.91,.63,.78,-3.11],[-.09,.01,-3.87,.62,.77,-3.12],[-.09,.01,-3.84,.63,.67,-3.11],[-.1,.01,-3.82,.64,.64,-3.11],[-.1,.01,-3.8,.64,.67,-3.1]]},l1:{frames:113,grid:[90,150],win:[894,486,4],src:[2048,1536],vid:[360,600],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.17,.14,-3.87,.53,.94,-3.44],[-.16,.15,-3.87,.53,.94,-3.46],[-.16,.15,-3.87,.51,.95,-3.44],[-.17,.15,-3.87,.49,.95,-3.49],[-.18,.15,-3.88,.48,.97,-3.51],[-.18,.15,-3.92,.5,1.08,-3.56],[-.21,.17,-3.97,.57,1.31,-3.71],[-.25,.18,-4,.58,1.51,-3.75],[-.15,.2,-4.02,.66,1.55,-3.75],[-.09,.25,-3.94,.69,1.62,-3.61],[-.05,.42,-3.94,.67,1.64,-3.5],[-.15,.18,-3.9,.59,1.55,-3.42],[-.16,.04,-3.87,.54,1.36,-3.44],[-.13,.03,-3.91,.6,1.34,-3.4],[-.12,.03,-3.94,.56,1.39,-3.24],[-.12,.06,-3.89,.53,1.41,-3.24],[-.1,.03,-3.83,.53,1.37,-3.24],[-.12,.04,-3.81,.53,1.38,-3.26],[-.13,.04,-3.81,.54,1.41,-3.26],[-.11,.04,-3.79,.58,1.48,-3.31],[-.14,.05,-3.77,.58,1.56,-3.4],[-.1,.06,-3.79,.58,1.59,-3.48],[-.03,.07,-3.83,.6,1.62,-3.56]]},l1a:{frames:100,grid:[102,126],win:[798,514,4],src:[2048,1536],vid:[408,504],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.75,.46,-4.01,-.53,1.62,-3.85],[-.75,.46,-4.01,-.53,1.62,-3.85],[-.75,.45,-4.01,-.52,1.62,-3.85],[-.75,.46,-4.01,-.51,1.62,-3.85],[-.74,.44,-4.02,-.41,1.58,-3.83],[-.73,.24,-4.02,-.27,1.54,-3.75],[-.71,.28,-4.03,-.1,1.46,-3.72],[-.7,.26,-3.92,.17,1.4,-3.56],[-.65,.16,-3.92,.3,1.31,-3.43],[-.61,.11,-3.94,.41,1.22,-3.69],[-.3,.16,-3.95,.51,1.18,-3.67],[-.21,.17,-3.93,.55,1.07,-3.69],[-.18,.16,-3.89,.53,.99,-3.65],[-.16,.15,-3.89,.54,.97,-3.52],[-.15,.16,-3.89,.54,.97,-3.51],[-.15,.14,-3.88,.54,.97,-3.47],[-.16,.15,-3.88,.54,.96,-3.47],[-.16,.14,-3.87,.54,.96,-3.48],[-.16,.14,-3.87,.53,.96,-3.46],[-.17,.16,-3.88,.53,.94,-3.46]]},l1d:{frames:125,grid:[126,132],win:[776,664,4],src:[2048,1536],vid:[504,528],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.04,.07,-3.84,.49,1.11,-3.3],[-.13,.08,-3.8,.51,1.03,-3.32],[-.22,.08,-3.8,.53,.88,-3.36],[-.2,.02,-3.8,.52,.75,-3.25],[-.22,0,-3.77,.55,.65,-3.22],[-.25,0,-3.79,.68,.53,-3.19],[-.23,0,-3.75,.71,.51,-3.17],[-.23,.01,-3.71,.69,.5,-3.12],[-.23,0,-3.72,.69,.5,-3.1],[-.23,0,-3.72,.69,.51,-3.1],[-.23,0,-3.72,.7,.52,-3.12],[-.24,-.01,-3.71,.69,.55,-3.12],[-.28,0,-3.72,.69,.67,-3.1],[-.35,.01,-3.72,.7,.74,-3.03],[-.39,0,-3.72,.7,.75,-3],[-.43,0,-3.72,.69,.66,-3.01],[-.48,-.01,-3.74,.69,.43,-2.79],[-.57,0,-3.75,.61,.39,-2.79],[-.57,0,-3.73,.52,.33,-2.78],[-.56,0,-3.73,.52,.3,-2.78],[-.56,0,-3.73,.55,.3,-2.78],[-.57,0,-3.73,.59,.26,-2.77],[-.57,0,-3.73,.61,.27,-2.77],[-.57,0,-3.73,.6,.27,-2.77],[-.57,0,-3.73,.61,.27,-2.77]]},l2:{frames:202,grid:[132,198],win:[790,450,4],src:[2048,1536],vid:[528,792],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.26,.01,-3.82,.91,.61,-3.25],[-.28,.01,-3.81,.9,.59,-3.28],[-.32,.02,-3.78,.88,.58,-3.33],[-.33,.02,-3.81,.88,.55,-3.38],[-.32,.02,-3.8,.89,.54,-3.44],[-.32,.02,-3.84,.89,.54,-3.46],[-.36,.02,-3.85,.87,.52,-3.46],[-.48,.03,-3.85,.8,.52,-3.44],[-.54,.03,-3.86,.7,.57,-3.39],[-.56,.04,-3.84,.63,.64,-3.36],[-.57,.02,-3.83,.65,.66,-3.36],[-.57,.01,-3.82,.63,.7,-3.36],[-.58,0,-3.77,.61,.74,-3.33],[-.57,-0,-3.66,.55,.75,-3.27],[-.55,0,-3.59,.53,.78,-3.21],[-.58,-.01,-3.54,.52,.85,-3.11],[-.57,-.01,-3.53,.53,.88,-3.03],[-.46,-0,-3.4,.49,.92,-2.94],[-.37,.02,-3.36,.42,1.04,-2.72],[-.37,-0,-3.36,.34,1.15,-2.64],[-.36,-0,-3.35,.3,1.2,-2.62],[-.38,-0,-3.33,.27,1.2,-2.61],[-.38,-.01,-3.36,.26,1.2,-2.61],[-.38,-0,-3.35,.25,1.21,-2.6],[-.39,0,-3.36,.2,1.21,-2.61],[-.41,.01,-3.39,.17,1.19,-2.65],[-.4,0,-3.4,.15,1.21,-2.63],[-.45,.01,-3.23,.21,1.34,-2.61],[-.41,.08,-3.15,.27,1.5,-2.58],[-.32,.12,-3.05,.29,1.61,-2.55],[-.31,.07,-2.88,.27,1.67,-2.46],[-.34,.02,-2.99,.29,1.68,-2.47],[-.29,.02,-2.98,.3,1.69,-2.56],[-.24,.02,-2.99,.32,1.69,-2.61],[-.23,.02,-3,.36,1.69,-2.59],[-.24,.02,-2.99,.36,1.69,-2.63],[-.23,.02,-2.99,.35,1.69,-2.64],[-.25,.02,-2.99,.34,1.68,-2.64],[-.26,.02,-2.99,.32,1.68,-2.63],[-.31,.02,-2.97,.31,1.68,-2.62],[-.41,.02,-2.97,.29,1.67,-2.6]]},l2a:{frames:107,grid:[132,126],win:[796,572,4],src:[2048,1536],vid:[528,504],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.72,.02,-3.9,-.3,1.39,-3.66],[-.71,.02,-3.91,-.28,1.4,-3.6],[-.71,.04,-3.76,-.14,1.38,-3.55],[-.7,-0,-3.73,-.09,1.27,-3.16],[-.64,0,-3.78,.05,1.09,-3.14],[-.62,-0,-3.75,.22,.9,-3.13],[-.65,.02,-3.8,.45,.74,-3.29],[-.59,.03,-3.83,.72,.58,-3.29],[-.54,.05,-3.81,.92,.59,-3.33],[-.44,.03,-3.84,.96,.68,-3.29],[-.36,.03,-3.85,.94,.72,-3.24],[-.15,.02,-3.84,.93,.73,-3.25],[-.2,.02,-3.84,.92,.7,-3.25],[-.24,.01,-3.83,.92,.67,-3.24],[-.27,.01,-3.8,.91,.63,-3.24],[-.27,.01,-3.81,.91,.62,-3.24],[-.27,.01,-3.82,.9,.63,-3.24],[-.27,.01,-3.81,.9,.63,-3.24],[-.28,.01,-3.81,.9,.62,-3.24],[-.29,.01,-3.81,.9,.62,-3.25],[-.27,.01,-3.81,.9,.62,-3.24],[-.26,.01,-3.82,.9,.61,-3.25]]},l2d:{frames:106,grid:[132,78],win:[822,786,4],src:[2048,1536],vid:[528,312],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.24,.01,-3.89,.95,.6,-3.47],[-.24,0,-3.88,.94,.58,-3.53],[-.22,-0,-3.87,.92,.56,-3.56],[-.25,-0,-3.88,.92,.59,-3.51],[-.36,-0,-3.87,.97,.55,-3.52],[-.54,-0,-3.83,1.03,.39,-3.49],[-.5,-.02,-3.82,1.03,.32,-3.41],[-.5,-.01,-3.82,1.03,.33,-3.4],[-.54,-.01,-3.81,1.03,.32,-3.41],[-.5,-.01,-3.81,1.03,.32,-3.41],[-.48,-.01,-3.81,1.03,.32,-3.38],[-.49,-.01,-3.82,1.03,.33,-3.41],[-.5,-.01,-3.81,1.03,.32,-3.38],[-.48,-.01,-3.82,1.03,.33,-3.4],[-.48,-.01,-3.82,1.03,.33,-3.41],[-.49,-.01,-3.81,1.02,.33,-3.4],[-.49,-.01,-3.82,1.02,.33,-3.38],[-.49,-.01,-3.81,1.02,.33,-3.39],[-.48,-.01,-3.81,1.02,.33,-3.38],[-.49,-.01,-3.81,1.03,.33,-3.39],[-.49,-.01,-3.81,1.03,.33,-3.39],[-.48,-.01,-3.81,1.02,.33,-3.39]]},mdies:{frames:654,grid:[104,152],win:[0,32,6],src:[640,944],vid:[624,912],f:[917.02,917.25,371.4,424.59],floor:[.009,.264,-1.456],box:[[-.36,.03,-2.47,.29,1.56,-1.82],[-.35,.03,-2.46,.31,1.51,-1.83],[-.34,.02,-2.48,.31,1.48,-1.84],[-.34,.02,-2.48,.31,1.47,-1.87],[-.34,.03,-2.45,.31,1.47,-1.83],[-.33,.03,-2.42,.31,1.45,-1.82],[-.34,.03,-2.4,.3,1.43,-1.81],[-.34,.03,-2.38,.29,1.41,-1.8],[-.34,.03,-2.37,.28,1.39,-1.77],[-.34,.03,-2.36,.27,1.37,-1.77],[-.36,.03,-2.34,.27,1.36,-1.75],[-.46,.01,-2.29,.27,1.27,-1.74],[-.48,.03,-2.26,.28,1.2,-1.82],[-.48,.03,-2.27,.28,1.19,-1.81],[-.48,.03,-2.28,.28,1.19,-1.82],[-.48,.03,-2.29,.28,1.2,-1.84],[-.48,.03,-2.3,.29,1.19,-1.87],[-.48,.03,-2.3,.29,1.19,-1.88],[-.48,.03,-2.32,.29,1.21,-1.91],[-.48,.03,-2.33,.28,1.29,-1.96],[-.48,.03,-2.35,.28,1.32,-1.99],[-.48,.03,-2.36,.28,1.33,-1.98],[-.48,.03,-2.36,.28,1.34,-1.97],[-.48,.03,-2.35,.28,1.35,-1.98],[-.48,.03,-2.35,.28,1.35,-1.98],[-.48,.03,-2.34,.28,1.34,-1.98],[-.48,.03,-2.33,.28,1.33,-1.99],[-.48,.03,-2.33,.28,1.32,-1.99],[-.48,.03,-2.34,.28,1.3,-1.99],[-.48,.03,-2.34,.29,1.26,-1.98],[-.49,.03,-2.34,.29,1.24,-1.97],[-.49,.03,-2.33,.29,1.23,-1.96],[-.49,.03,-2.32,.3,1.22,-1.95],[-.49,.03,-2.32,.33,1.22,-1.95],[-.46,.03,-2.32,.38,1.21,-1.95],[-.29,.05,-2.38,.4,1.2,-1.98],[-.18,.06,-2.35,.41,1.13,-2.01],[-.19,.01,-2.32,.35,.96,-2.02],[-.32,.03,-2.28,.32,.83,-1.88],[-.35,.02,-2.3,.32,.82,-1.87],[-.37,.02,-2.3,.33,.83,-1.87],[-.4,.02,-2.29,.33,.82,-1.86],[-.41,.02,-2.28,.34,.83,-1.86],[-.42,.02,-2.29,.33,.83,-1.86],[-.41,.02,-2.31,.34,.82,-1.89],[-.41,.02,-2.32,.33,.83,-1.95],[-.41,.02,-2.34,.33,.85,-2.02],[-.41,.02,-2.37,.33,.87,-2.08],[-.41,.03,-2.39,.33,.88,-2.11],[-.41,.02,-2.4,.33,.88,-2.12],[-.42,.02,-2.38,.33,.89,-2.12],[-.42,.02,-2.38,.33,.9,-2.11],[-.42,.02,-2.41,.33,.9,-2.1],[-.42,.02,-2.41,.33,.89,-2.1],[-.42,.02,-2.38,.33,.89,-2.1],[-.41,.02,-2.4,.33,.89,-2.1],[-.42,.02,-2.41,.34,.91,-2.09],[-.42,.02,-2.37,.34,.91,-2.1],[-.41,.02,-2.38,.33,.92,-2.11],[-.43,.03,-2.41,.33,.94,-2.13],[-.47,.03,-2.42,.33,.95,-2.16],[-.5,.03,-2.41,.33,.94,-2.15],[-.51,.02,-2.41,.33,.94,-2.15],[-.51,.03,-2.39,.33,.94,-2.16],[-.5,.02,-2.39,.33,.93,-2.17],[-.5,.02,-2.4,.33,.94,-2.17],[-.5,.02,-2.4,.33,.94,-2.17],[-.5,.02,-2.4,.33,.94,-2.17],[-.5,.02,-2.4,.33,.93,-2.17],[-.5,.02,-2.4,.33,.93,-2.16],[-.5,.02,-2.4,.33,.93,-2.16],[-.5,.02,-2.4,.33,.94,-2.15],[-.49,.02,-2.41,.33,.93,-2.16],[-.49,.02,-2.43,.33,.93,-2.16],[-.49,.02,-2.45,.33,.93,-2.19],[-.49,.02,-2.46,.33,.93,-2.19],[-.49,.02,-2.45,.33,.94,-2.19],[-.49,.02,-2.43,.33,.94,-2.19],[-.5,.02,-2.41,.33,.93,-2.19],[-.5,.02,-2.39,.33,.92,-2.18],[-.5,.02,-2.37,.33,.92,-2.17],[-.5,.02,-2.36,.33,.92,-2.16],[-.5,.02,-2.35,.33,.93,-2.16],[-.5,.02,-2.35,.33,.93,-2.16],[-.5,.02,-2.34,.33,.92,-2.15],[-.5,.02,-2.34,.33,.91,-2.13],[-.5,.02,-2.34,.34,.91,-2.1],[-.5,.02,-2.34,.34,.91,-2.09],[-.5,.02,-2.33,.34,.92,-2.08],[-.5,.02,-2.33,.34,.91,-2.07],[-.5,.02,-2.33,.34,.91,-2.06],[-.5,.02,-2.33,.33,.91,-2.07],[-.49,.02,-2.34,.33,.91,-2.11],[-.49,.02,-2.36,.34,.91,-2.15],[-.48,.02,-2.38,.33,.92,-2.17],[-.48,.02,-2.39,.33,.93,-2.18],[-.48,.02,-2.41,.33,.94,-2.18],[-.47,.02,-2.42,.33,.94,-2.19],[-.47,.02,-2.43,.34,.94,-2.19],[-.47,.02,-2.44,.34,.95,-2.19],[-.47,.02,-2.44,.34,.95,-2.19],[-.47,.02,-2.43,.34,.95,-2.19],[-.47,.02,-2.42,.34,.95,-2.19],[-.47,.02,-2.42,.34,.95,-2.19],[-.47,.02,-2.42,.34,.96,-2.19],[-.47,.02,-2.43,.34,.96,-2.19],[-.46,.02,-2.46,.34,.95,-2.19],[-.47,.03,-2.48,.34,.94,-2.19],[-.47,.02,-2.47,.34,.93,-2.2],[-.47,.01,-2.43,.34,.93,-2.2],[-.48,.01,-2.38,.34,.89,-2.16],[-.5,.01,-2.35,.34,.88,-2.11],[-.51,.01,-2.35,.34,.86,-2.05],[-.51,.01,-2.34,.34,.83,-1.99],[-.52,.01,-2.33,.34,.81,-1.93],[-.54,0,-2.34,.35,.69,-1.88],[-.65,-.02,-2.4,.4,.55,-1.82],[-.71,.01,-2.46,.35,.41,-1.77],[-.71,.01,-2.49,.16,.41,-1.78],[-.7,0,-2.49,.17,.39,-1.79],[-.71,0,-2.48,.17,.38,-1.79],[-.71,0,-2.47,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.47,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79]]},mdraw:{frames:528,grid:[104,164],win:[106,0,6],src:[784,992],vid:[624,984],f:[917.02,917.25,402.36,472.49],floor:[.0088,.1604,-1.2456],box:[[-.47,.02,-2.13,.26,1.54,-1.78],[-.47,.02,-2.13,.27,1.53,-1.78],[-.46,.02,-2.13,.27,1.52,-1.77],[-.45,.02,-2.14,.28,1.53,-1.77],[-.43,.01,-2.14,.3,1.53,-1.76],[-.41,.01,-2.16,.33,1.52,-1.76],[-.39,.01,-2.17,.35,1.52,-1.77],[-.38,.01,-2.19,.37,1.53,-1.78],[-.36,.01,-2.19,.4,1.54,-1.77],[-.31,.03,-2.2,.43,1.54,-1.77],[-.3,.02,-2.24,.42,1.53,-1.8],[-.33,.02,-2.26,.36,1.53,-1.83],[-.37,.02,-2.28,.31,1.54,-1.85],[-.41,.02,-2.29,.29,1.54,-1.87],[-.44,.02,-2.29,.28,1.56,-1.88],[-.4,.03,-2.27,.31,1.55,-1.85],[-.34,.04,-2.24,.37,1.55,-1.8],[-.3,.06,-2.24,.4,1.54,-1.79],[-.32,.05,-2.24,.39,1.53,-1.81],[-.36,.05,-2.25,.37,1.51,-1.82],[-.35,.06,-2.25,.36,1.49,-1.82],[-.34,.05,-2.26,.36,1.48,-1.82],[-.34,.05,-2.27,.36,1.49,-1.83],[-.34,.05,-2.27,.36,1.49,-1.83],[-.35,.05,-2.27,.36,1.49,-1.83],[-.34,.05,-2.26,.37,1.49,-1.82],[-.33,.05,-2.26,.38,1.49,-1.82],[-.33,.05,-2.26,.38,1.49,-1.83],[-.33,.05,-2.27,.36,1.5,-1.83],[-.33,.05,-2.27,.36,1.5,-1.83],[-.34,.05,-2.27,.36,1.5,-1.83],[-.33,.05,-2.27,.36,1.5,-1.83],[-.33,.05,-2.27,.36,1.5,-1.83],[-.34,.05,-2.27,.35,1.5,-1.83],[-.34,.05,-2.27,.35,1.49,-1.83],[-.34,.05,-2.27,.34,1.49,-1.83],[-.34,.05,-2.27,.34,1.5,-1.84],[-.34,.05,-2.27,.34,1.5,-1.84],[-.34,.05,-2.27,.34,1.5,-1.84],[-.34,.05,-2.26,.35,1.49,-1.84],[-.34,.05,-2.27,.35,1.5,-1.84],[-.34,.05,-2.27,.35,1.51,-1.84],[-.34,.05,-2.27,.34,1.51,-1.84],[-.33,.05,-2.27,.34,1.51,-1.84],[-.27,.05,-2.26,.34,1.5,-1.85],[-.37,.05,-2.23,.3,1.5,-1.86],[-.34,.05,-2.22,.25,1.51,-1.79],[-.29,.04,-2.27,.25,1.5,-1.51],[-.36,.03,-2.32,.26,1.47,-1.58],[-.37,.03,-2.37,.25,1.46,-1.51],[-.38,.04,-2.28,.23,1.46,-1.48],[-.39,.04,-2.28,.22,1.46,-1.48],[-.38,.04,-2.31,.23,1.47,-1.47],[-.38,.03,-2.31,.23,1.47,-1.47],[-.37,.04,-2.31,.23,1.47,-1.47],[-.37,.03,-2.31,.23,1.47,-1.47],[-.36,.03,-2.31,.23,1.47,-1.47],[-.36,.04,-2.31,.23,1.47,-1.47],[-.36,.03,-2.31,.23,1.47,-1.47],[-.36,.03,-2.29,.23,1.47,-1.49],[-.36,.03,-2.35,.24,1.46,-1.52],[-.35,.03,-2.37,.24,1.48,-1.75],[-.35,.04,-2.37,.24,1.51,-1.79],[-.36,.04,-2.32,.24,1.53,-1.82],[-.34,.05,-2.3,.25,1.55,-1.85],[-.32,.05,-2.27,.26,1.57,-1.87],[-.29,.06,-2.24,.28,1.6,-1.84],[-.22,.07,-2.2,.36,1.63,-1.78],[-.18,.06,-2.07,.42,1.64,-1.7],[-.18,.05,-1.97,.4,1.65,-1.65],[-.2,.03,-1.97,.37,1.65,-1.64],[-.25,.03,-1.99,.3,1.65,-1.66],[-.31,.03,-2.02,.24,1.63,-1.69],[-.37,.04,-2.02,.23,1.64,-1.69],[-.39,.04,-2.02,.23,1.64,-1.61],[-.39,.04,-2.05,.2,1.64,-1.6],[-.38,.02,-2.11,.18,1.63,-1.61],[-.33,.02,-2.12,.22,1.64,-1.7],[-.28,.01,-2.12,.26,1.64,-1.82],[-.24,.01,-2.15,.3,1.64,-1.82],[-.21,.01,-2.16,.35,1.63,-1.87],[-.18,.02,-2.17,.39,1.64,-1.87],[-.18,.02,-2.17,.41,1.64,-1.88],[-.17,.02,-2.17,.41,1.64,-1.86],[-.17,.01,-2.17,.4,1.64,-1.86],[-.17,.01,-2.17,.39,1.64,-1.89],[-.17,.01,-2.16,.4,1.64,-1.89],[-.18,.01,-2.16,.42,1.64,-1.87],[-.17,.01,-2.15,.41,1.64,-1.87],[-.2,.02,-2.16,.39,1.64,-1.89],[-.24,.02,-2.17,.36,1.63,-1.89],[-.25,.02,-2.16,.32,1.63,-1.87],[-.26,.02,-2.15,.3,1.63,-1.86],[-.31,.02,-2.14,.29,1.63,-1.85],[-.36,.02,-2.13,.27,1.63,-1.84],[-.39,.02,-2.09,.25,1.62,-1.81],[-.42,.03,-2.04,.22,1.62,-1.78],[-.41,.02,-2.04,.22,1.63,-1.78],[-.36,.01,-2.09,.26,1.63,-1.77],[-.29,.01,-2.08,.34,1.64,-1.76],[-.17,.01,-2.07,.39,1.64,-1.75],[-.14,.03,-2.06,.43,1.65,-1.74],[-.13,.02,-2.07,.48,1.64,-1.79],[-.18,.03,-2.08,.48,1.63,-1.82],[-.18,.02,-2.15,.49,1.62,-1.78],[-.23,.03,-2.13,.46,1.61,-1.75]]},mfast:{frames:98,grid:[150,138],win:[0,392,4],src:[640,944],vid:[600,552],f:[917.02,917.25,371.4,424.59],floor:[.009,.264,-1.456],box:[[-.49,.02,-2.34,.33,.87,-2.1],[-.51,.02,-2.33,.33,.85,-2.04],[-.51,.02,-2.32,.33,.83,-1.97],[-.52,.02,-2.31,.33,.8,-1.9],[-.54,.01,-2.34,.34,.67,-1.85],[-.65,-0,-2.38,.39,.52,-1.78],[-.71,.02,-2.47,.3,.4,-1.76],[-.7,.01,-2.48,.13,.41,-1.78],[-.7,.01,-2.47,.16,.39,-1.79],[-.7,.01,-2.46,.16,.39,-1.78],[-.7,.01,-2.46,.16,.39,-1.78],[-.7,.01,-2.46,.16,.39,-1.78],[-.7,.01,-2.46,.16,.38,-1.78],[-.7,.01,-2.47,.16,.38,-1.78],[-.7,.01,-2.47,.16,.38,-1.78],[-.7,.01,-2.47,.16,.38,-1.78],[-.7,.01,-2.46,.16,.38,-1.78],[-.7,.01,-2.46,.16,.38,-1.78],[-.7,.01,-2.46,.16,.38,-1.78],[-.7,.01,-2.47,.16,.38,-1.78]]},mhello:{frames:539,grid:[128,168],win:[0,0,6],src:[768,1008],vid:[768,1008],f:[917.02,917.25,394.62,481.2],floor:[.0117,.1563,-1.253],box:[[-.75,-.04,-2.05,-.57,.21,-1.76],[-.76,-.03,-1.87,-.49,.23,-1.77],[-.75,-.01,-1.99,-.48,1.13,-1.77],[-.71,0,-2.03,-.37,1.58,-1.6],[-.7,.01,-2.2,-.28,1.65,-1.62],[-.68,.02,-2.26,-.12,1.6,-1.64],[-.6,.01,-2.25,-.05,1.6,-1.71],[-.49,.01,-2.25,.05,1.63,-1.83],[-.46,.01,-2.35,.26,1.65,-1.85],[-.42,.05,-2.25,.37,1.64,-1.87],[-.39,.06,-2.16,.33,1.64,-1.84],[-.35,.07,-2.08,.2,1.65,-1.77],[-.31,.08,-2.11,.19,1.65,-1.61],[-.28,.06,-2.02,.27,1.65,-1.5],[-.25,.05,-1.9,.36,1.64,-1.54],[-.21,.05,-1.93,.41,1.65,-1.66],[-.15,.05,-1.95,.53,1.65,-1.64],[-.12,.03,-2.06,.54,1.65,-1.63],[-.12,.03,-2.01,.48,1.65,-1.56],[-.13,.02,-2.08,.45,1.64,-1.69],[-.19,.02,-2.09,.4,1.64,-1.66],[-.27,.02,-2.1,.36,1.62,-1.73],[-.35,.02,-2.12,.34,1.62,-1.78],[-.39,.03,-2.12,.31,1.64,-1.81],[-.4,.02,-2.13,.29,1.63,-1.82],[-.37,.02,-2.1,.29,1.64,-1.82],[-.32,.02,-2.09,.29,1.64,-1.79],[-.27,.02,-2.07,.34,1.64,-1.76],[-.26,.02,-2.07,.38,1.65,-1.72],[-.27,.02,-2.06,.37,1.65,-1.7],[-.28,.02,-2.07,.31,1.65,-1.7],[-.3,.02,-2.07,.29,1.64,-1.71],[-.32,.02,-2.07,.28,1.65,-1.74],[-.33,.02,-2.08,.3,1.65,-1.76],[-.33,.02,-2.08,.33,1.65,-1.78],[-.31,.02,-2.08,.33,1.65,-1.79],[-.3,.02,-2.08,.32,1.66,-1.78],[-.3,.02,-2.08,.3,1.65,-1.77],[-.3,.01,-2.08,.3,1.63,-1.74],[-.32,.01,-2.07,.31,1.61,-1.7],[-.34,.01,-2.08,.31,1.59,-1.68],[-.36,.01,-2.1,.3,1.57,-1.66],[-.35,.01,-2.11,.3,1.56,-1.66],[-.33,.01,-2.08,.3,1.61,-1.72],[-.32,.02,-2.09,.3,1.65,-1.8],[-.29,.02,-2.09,.31,1.64,-1.78],[-.24,.02,-2.09,.37,1.63,-1.77],[-.18,.02,-2.06,.46,1.64,-1.75],[-.12,.03,-1.99,.53,1.65,-1.72],[-.14,.02,-1.94,.53,1.64,-1.68],[-.21,.04,-1.93,.45,1.64,-1.65],[-.26,.04,-1.92,.36,1.63,-1.64],[-.32,.04,-1.91,.29,1.65,-1.64],[-.37,.04,-1.92,.28,1.63,-1.61],[-.42,.04,-1.9,.24,1.63,-1.59],[-.46,.05,-1.95,.16,1.62,-1.6],[-.56,.05,-2.04,.13,1.62,-1.61],[-.56,.04,-2.09,.14,1.61,-1.61],[-.46,.03,-2.12,.15,1.6,-1.64],[-.37,.03,-2.13,.19,1.6,-1.67],[-.37,.03,-2.14,.2,1.62,-1.69],[-.4,.03,-2.14,.18,1.63,-1.7],[-.44,.03,-2.13,.15,1.64,-1.7],[-.47,.03,-2.11,.13,1.64,-1.68],[-.45,.04,-2.09,.12,1.64,-1.63],[-.4,.03,-2.06,.13,1.64,-1.63],[-.37,.03,-2.06,.15,1.64,-1.6],[-.33,.03,-2.09,.17,1.65,-1.63],[-.31,.03,-2.1,.19,1.65,-1.67],[-.35,.03,-2.11,.2,1.65,-1.75],[-.38,.04,-2.11,.21,1.65,-1.76],[-.37,.04,-2.11,.2,1.65,-1.76],[-.37,.04,-2.11,.17,1.64,-1.71],[-.4,.04,-2.09,.17,1.63,-1.68],[-.44,.04,-2.09,.16,1.63,-1.66],[-.47,.04,-2.09,.15,1.62,-1.64],[-.46,.04,-2.09,.13,1.63,-1.65],[-.42,.04,-2.09,.15,1.64,-1.67],[-.39,.04,-2.09,.18,1.65,-1.71],[-.39,.04,-2.1,.21,1.65,-1.76],[-.38,.04,-2.11,.24,1.64,-1.78],[-.37,.04,-2.11,.25,1.64,-1.78],[-.34,.04,-2.11,.25,1.64,-1.78],[-.3,.04,-2.11,.24,1.65,-1.73],[-.33,.04,-2.1,.21,1.65,-1.71],[-.43,.04,-2.08,.2,1.65,-1.74],[-.46,.04,-2.07,.25,1.6,-1.73],[-.42,.03,-2.08,.32,1.57,-1.71],[-.41,.01,-2.1,.31,1.59,-1.73],[-.44,.01,-2.09,.26,1.59,-1.73],[-.47,.01,-2.09,.24,1.59,-1.72],[-.48,.01,-2.09,.23,1.6,-1.73],[-.49,.01,-2.09,.23,1.6,-1.73],[-.48,.01,-2.09,.23,1.61,-1.74],[-.48,.01,-2.09,.23,1.62,-1.75],[-.48,.01,-2.09,.24,1.62,-1.75],[-.49,.01,-2.09,.24,1.61,-1.76],[-.48,.01,-2.09,.26,1.57,-1.75],[-.48,.01,-2.09,.25,1.54,-1.73],[-.48,.01,-2.1,.24,1.55,-1.73],[-.48,.01,-2.1,.23,1.55,-1.73],[-.48,.01,-2.11,.23,1.56,-1.73],[-.48,.01,-2.11,.23,1.56,-1.73],[-.49,.01,-2.11,.23,1.56,-1.73],[-.49,.01,-2.11,.22,1.56,-1.74],[-.49,.01,-2.12,.22,1.56,-1.74],[-.49,.01,-2.12,.22,1.56,-1.74],[-.49,.01,-2.12,.22,1.56,-1.74]]},mmad:{frames:327,grid:[116,152],win:[40,160,6],src:[736,1072],vid:[696,912],f:[917.02,917.25,371.4,553.06],floor:[.007,.1829,-1.2665],box:[[-.45,-0,-2.36,.23,1.53,-2.01],[-.43,0,-2.4,.25,1.5,-2.01],[-.4,.04,-2.48,.27,1.49,-2.05],[-.43,.01,-2.54,.24,1.47,-2.11],[-.45,.02,-2.62,.28,1.41,-2.14],[-.4,.02,-2.66,.33,1.43,-2.17],[-.34,.03,-2.67,.35,1.43,-2.15],[-.31,.03,-2.62,.37,1.41,-2.12],[-.29,.03,-2.61,.38,1.44,-2.14],[-.29,.03,-2.6,.37,1.49,-2.19],[-.31,.03,-2.6,.36,1.49,-2.2],[-.32,.03,-2.6,.35,1.48,-2.19],[-.33,.03,-2.6,.34,1.48,-2.18],[-.32,.02,-2.57,.33,1.5,-2.16],[-.33,.02,-2.53,.33,1.51,-2.14],[-.36,.03,-2.47,.32,1.5,-2.13],[-.37,.03,-2.48,.32,1.48,-2.15],[-.36,.03,-2.48,.32,1.48,-2.14],[-.35,.02,-2.47,.32,1.46,-2.13],[-.35,.02,-2.44,.31,1.44,-2.1],[-.37,.03,-2.4,.31,1.39,-2.07],[-.44,.02,-2.36,.3,1.31,-2.01],[-.52,-0,-2.37,.3,1.17,-1.95],[-.48,-.01,-2.31,.29,1.12,-1.9],[-.4,.02,-2.25,.29,1.12,-1.83],[-.4,.02,-2.23,.29,1.13,-1.81],[-.42,.02,-2.23,.29,1.1,-1.87],[-.44,.02,-2.23,.3,1.07,-1.89],[-.45,.02,-2.27,.3,1.04,-1.94],[-.46,.02,-2.31,.3,1.02,-1.99],[-.48,.02,-2.36,.31,1,-2],[-.47,.02,-2.4,.31,.99,-1.99],[-.45,.02,-2.39,.31,1,-1.94],[-.43,.02,-2.33,.31,.99,-1.89],[-.42,.02,-2.27,.31,.99,-1.83],[-.42,.02,-2.23,.3,.98,-1.76],[-.42,.02,-2.21,.3,.97,-1.72],[-.44,.03,-2.24,.32,1,-1.69],[-.44,.03,-2.25,.31,1.01,-1.67],[-.44,.06,-2.36,.26,1.01,-1.66],[-.43,.05,-2.22,.13,1.01,-1.66],[-.38,.04,-2.19,.11,1,-1.66],[-.31,.02,-2.21,.15,.98,-1.68],[-.29,.02,-2.24,.18,.96,-1.69],[-.36,.02,-2.44,.2,.95,-1.73],[-.37,.02,-2.45,.2,.92,-1.81],[-.38,.01,-2.48,.2,.89,-1.92],[-.39,.01,-2.51,.19,.87,-2.01],[-.35,.02,-2.54,.2,.89,-2.09],[-.3,.02,-2.56,.23,.89,-2.15],[-.3,.02,-2.56,.29,.88,-2.18],[-.24,.04,-2.55,.36,.86,-2.18],[-.21,.03,-2.43,.41,.8,-2.17],[-.19,-.03,-2.35,.41,.69,-2.02],[-.15,-.02,-2.4,.47,.55,-1.86],[-.09,-.02,-2.43,.67,.43,-1.78],[-.02,.02,-2.44,.76,.42,-1.68],[-0,.02,-2.43,.75,.43,-1.66],[-.03,-0,-2.39,.75,.42,-1.69],[-.03,-.01,-2.37,.74,.4,-1.75],[-.07,-.01,-2.35,.71,.4,-1.76],[-.03,-.01,-2.34,.71,.4,-1.76],[-.01,-0,-2.34,.73,.4,-1.76],[-.01,-0,-2.35,.73,.4,-1.76],[-.01,-0,-2.34,.73,.4,-1.76],[-.01,-0,-2.34,.73,.4,-1.76]]},msad:{frames:248,grid:[124,168],win:[56,0,6],src:[800,1024],vid:[744,1008],f:[917.02,917.25,402.36,502.97],floor:[.0094,.195,-1.3147],box:[[-.44,.02,-2.21,.35,1.55,-1.92],[-.41,.02,-2.27,.33,1.54,-1.9],[-.39,.02,-2.21,.36,1.51,-1.67],[-.26,.04,-2.24,.44,1.57,-1.57],[-.14,.05,-2.2,.49,1.6,-1.58],[-.13,.04,-2.19,.49,1.59,-1.59],[-.2,.03,-2.16,.46,1.58,-1.61],[-.27,.02,-2.19,.43,1.56,-1.85],[-.32,.03,-2.14,.39,1.57,-1.81],[-.32,.02,-2.18,.35,1.56,-1.55],[-.3,.02,-2.13,.31,1.56,-1.25],[-.33,.01,-2.12,.32,1.56,-1.28],[-.33,.01,-2.13,.32,1.57,-1.28],[-.32,.01,-2.13,.32,1.58,-1.3],[-.31,.01,-2.14,.32,1.57,-1.33],[-.31,.01,-2.14,.33,1.56,-1.29],[-.31,.01,-2.14,.33,1.56,-1.29],[-.31,.01,-2.14,.33,1.56,-1.29],[-.31,.01,-2.14,.33,1.56,-1.29],[-.31,.01,-2.14,.33,1.57,-1.45],[-.3,.01,-2.14,.33,1.56,-1.5],[-.3,.01,-2.14,.32,1.56,-1.48],[-.31,.01,-2.15,.32,1.57,-1.51],[-.31,.01,-2.14,.31,1.62,-1.73],[-.32,.02,-2.14,.31,1.63,-1.83],[-.31,.02,-2.14,.31,1.61,-1.85],[-.27,.02,-2.15,.34,1.61,-1.86],[-.22,.02,-2.17,.43,1.63,-1.88],[-.14,.03,-2.15,.49,1.66,-1.93],[-.1,.02,-2.14,.51,1.67,-1.95],[-.13,.02,-2.15,.49,1.67,-1.94],[-.17,.02,-2.13,.45,1.66,-1.9],[-.21,.03,-2.11,.42,1.64,-1.85],[-.19,.03,-2.1,.41,1.65,-1.81],[-.17,.03,-2.09,.44,1.64,-1.79],[-.1,.04,-2.07,.5,1.66,-1.72],[-.09,.04,-2.06,.54,1.66,-1.68],[-.04,.04,-2.06,.55,1.66,-1.66],[-.04,.06,-2.06,.54,1.66,-1.68],[-.04,.04,-2.06,.52,1.66,-1.7],[-.04,.04,-2.07,.48,1.66,-1.72],[-.1,.04,-2.08,.44,1.65,-1.74],[-.15,.03,-2.09,.39,1.65,-1.8],[-.22,.03,-2.11,.35,1.64,-1.83],[-.26,.02,-2.13,.29,1.65,-1.81],[-.27,.03,-2.15,.27,1.66,-1.8],[-.28,.05,-2.17,.23,1.67,-1.81],[-.29,.05,-2.16,.19,1.65,-1.78],[-.3,.05,-2.03,.14,1.65,-1.71],[-.41,.05,-2.06,.06,1.6,-1.61]]},v:{frames:51,grid:[126,204],win:[790,552,4],src:[2048,1536],vid:[504,816],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.71,.17,-3.92,-.23,1.41,-3.63],[-.69,.14,-3.93,-.19,1.37,-3.61],[-.62,.16,-3.84,-.03,1.44,-3.45],[-.55,.21,-3.71,.08,1.45,-3.1],[-.4,.05,-3.48,.39,1.31,-2.88],[-.38,-0,-3.27,.55,1.01,-2.32],[-.41,0,-2.89,.48,.73,-2.17],[-.24,.04,-3.24,.38,.59,-2.1],[-.23,.03,-3.14,.35,.65,-1.85],[-.23,.04,-2.56,.39,.71,-1.84],[-.24,0,-2.85,.49,.71,-1.79]]},vd:{frames:63,grid:[138,114],win:[814,896,4],src:[2048,1536],vid:[552,456],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.24,-0,-2.74,.49,.71,-1.8],[-.25,0,-2.72,.45,.69,-2.08],[-.29,.03,-2.71,.41,.65,-2.1],[-.3,.04,-2.82,.44,.58,-2.12],[-.35,.02,-2.92,.43,.57,-2.1],[-.37,.03,-3.21,.4,.57,-2.05],[-.37,.02,-3.27,.45,.43,-1.98],[-.36,.02,-3.11,.4,.44,-1.95],[-.32,.01,-3.06,.43,.38,-2.01],[-.28,.01,-3.02,.43,.36,-2.04],[-.28,.01,-3.01,.43,.35,-2.05],[-.29,.01,-3.03,.42,.35,-2.05],[-.29,.01,-3.07,.43,.35,-2.05]]},vx:{frames:138,grid:[126,216],win:[842,494,4],src:[2048,1536],vid:[504,864],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.18,.01,-3.25,.62,.58,-1.74],[-.19,0,-3.22,.61,.59,-1.84],[-.19,0,-3.22,.62,.62,-1.89],[-.19,-0,-3.17,.62,.63,-1.89],[-.19,-0,-3.21,.62,.6,-1.87],[-.19,-0,-3.22,.62,.59,-1.86],[-.19,-0,-3.22,.62,.59,-1.85],[-.19,-0,-3.21,.62,.59,-1.84],[-.19,-0,-3.2,.62,.59,-1.87],[-.19,-0,-3.16,.62,.59,-1.9],[-.19,0,-3.11,.61,.61,-2.05],[-.19,0,-3.11,.61,.62,-2.1],[-.24,.02,-2.8,.59,.68,-2.11],[-.27,.03,-2.88,.61,.72,-2.13],[-.27,.02,-2.97,.56,.78,-2.36],[-.25,-0,-3.11,.58,.79,-2.54],[-.23,-.01,-3.13,.47,.86,-2.54],[-.27,-.01,-3.03,.48,.9,-2.47],[-.34,-.01,-3.02,.34,.92,-2.45],[-.19,-.01,-2.97,.34,.95,-2.47],[-.16,-.01,-2.95,.42,.98,-2.5],[-.12,.01,-2.99,.55,1,-2.53],[-.1,.04,-3.07,.61,1.13,-2.52],[-.08,.03,-3.11,.66,1.26,-2.65],[-.07,.06,-3.11,.6,1.39,-2.69],[-.11,.04,-3.11,.46,1.51,-2.66],[-.18,.04,-3.22,.4,1.58,-2.7],[-.26,.06,-3.33,.35,1.59,-2.85]]},sintro:{frames:1437,grid:[104,168],win:[672,368,6],src:[2048,1536],vid:[624,1008],lo:1.5,f:[978.15,978.4,1019.67,781.96],floor:[.0632,.2071,-1.533],box:[[.16,.28,-4.14,.56,1.65,-3.77],[.14,.23,-4.11,.53,1.63,-3.69],[.06,.25,-4.11,.48,1.58,-3.61],[-.04,.25,-3.89,.45,1.59,-3.47],[-.07,.12,-3.85,.47,1.63,-3.27],[-.1,.07,-3.66,.45,1.58,-2.98],[-.12,.06,-3.33,.37,1.59,-2.71],[-.16,.06,-3.04,.32,1.6,-2.47],[-.21,.1,-2.64,.32,1.55,-2.32],[-.18,.09,-2.54,.39,1.59,-2.16],[-.12,.04,-2.48,.42,1.57,-2.02],[-.07,.06,-2.42,.41,1.55,-1.93],[-.07,.05,-2.44,.4,1.56,-1.92],[-.12,.05,-2.47,.38,1.55,-1.99],[-.18,.08,-2.5,.36,1.56,-2.07],[-.18,.07,-2.57,.34,1.57,-2.13],[-.16,.06,-2.69,.37,1.58,-2.18],[-.13,.06,-2.88,.42,1.58,-2.25],[-.13,.08,-2.85,.46,1.59,-2.31],[-.16,.07,-2.93,.46,1.6,-2.37],[-.19,.05,-3.03,.43,1.59,-2.43],[-.2,.04,-3.05,.36,1.6,-2.48],[-.21,.05,-3.02,.3,1.62,-2.52],[-.24,.04,-3.14,.26,1.62,-2.56],[-.25,.04,-3.13,.26,1.62,-2.57],[-.25,.04,-3.11,.26,1.62,-2.57],[-.25,.04,-3.05,.27,1.61,-2.57],[-.24,.04,-3.04,.28,1.61,-2.55],[-.25,.03,-3.11,.28,1.61,-2.56],[-.27,.03,-3.13,.28,1.61,-2.52],[-.33,.04,-3.12,.25,1.63,-2.58],[-.33,.04,-3.2,.22,1.63,-2.66],[-.35,.05,-3.2,.19,1.63,-2.67],[-.34,.05,-3.23,.2,1.64,-2.67],[-.32,.03,-3.24,.25,1.63,-2.65],[-.28,.04,-3.17,.3,1.64,-2.62],[-.23,.05,-3.05,.35,1.64,-2.55],[-.22,.07,-3.03,.37,1.62,-2.48],[-.25,.06,-3.04,.35,1.62,-2.42],[-.33,.04,-3.03,.28,1.65,-2.41],[-.34,.07,-2.84,.23,1.65,-2.38],[-.35,.06,-2.95,.21,1.63,-2.34],[-.32,.05,-2.95,.21,1.6,-2.27],[-.26,.05,-2.94,.21,1.52,-2.2],[-.26,.06,-2.87,.24,1.49,-2.2],[-.28,.05,-2.9,.28,1.54,-2.24],[-.25,.06,-2.95,.33,1.59,-2.31],[-.23,.05,-2.94,.4,1.62,-2.38],[-.21,.05,-2.99,.45,1.62,-2.44],[-.2,.05,-2.99,.47,1.62,-2.48],[-.18,.05,-3.1,.46,1.62,-2.52],[-.17,.06,-3.1,.42,1.64,-2.56],[-.19,.04,-3.15,.38,1.64,-2.6],[-.24,.04,-3.18,.33,1.65,-2.64],[-.29,.03,-3.15,.28,1.65,-2.68],[-.32,.04,-3.23,.24,1.66,-2.7],[-.35,.04,-3.22,.22,1.66,-2.7],[-.34,.05,-3.22,.2,1.65,-2.71],[-.33,.05,-3.27,.2,1.66,-2.72],[-.33,.03,-3.26,.23,1.65,-2.7],[-.31,.05,-3.12,.26,1.65,-2.68],[-.26,.03,-3.2,.3,1.64,-2.65],[-.19,.04,-3.19,.35,1.63,-2.61],[-.13,.04,-3.15,.43,1.63,-2.56],[-.07,.04,-3.11,.5,1.64,-2.53],[-.06,.05,-3.04,.53,1.64,-2.49],[-.06,.04,-3.06,.52,1.63,-2.46],[-.11,.03,-3.11,.46,1.64,-2.45],[-.13,.04,-3.09,.41,1.64,-2.46],[-.17,.04,-3.06,.38,1.63,-2.49],[-.19,.07,-3,.36,1.65,-2.43],[-.18,.03,-3.03,.38,1.64,-2.41],[-.15,.05,-2.93,.41,1.63,-2.37],[-.12,.05,-2.98,.46,1.63,-2.31],[-.06,.04,-2.92,.49,1.62,-2.24],[-.03,.03,-2.89,.51,1.62,-2.2],[0,.04,-2.88,.5,1.63,-2.18],[0,.05,-2.77,.51,1.62,-2.19],[-.02,.05,-2.82,.5,1.62,-2.21],[-.05,.04,-2.88,.45,1.63,-2.24],[-.1,.04,-2.94,.42,1.64,-2.3],[-.17,.04,-2.88,.4,1.65,-2.34],[-.17,.03,-2.98,.38,1.64,-2.37],[-.18,.04,-2.9,.38,1.63,-2.4],[-.15,.04,-2.86,.38,1.65,-2.4],[-.14,.04,-2.92,.36,1.65,-2.38],[-.16,.04,-2.95,.35,1.62,-2.31],[-.15,.05,-2.92,.34,1.61,-2.34],[-.13,.06,-2.86,.34,1.61,-2.32],[-.1,.05,-2.84,.36,1.6,-2.28],[-.04,.03,-2.98,.39,1.62,-2.22],[-0,.05,-2.82,.41,1.66,-2.17],[.02,.02,-2.94,.44,1.68,-2.13],[.03,.04,-2.85,.48,1.62,-2.09],[.05,.04,-2.81,.49,1.53,-2],[.04,.03,-2.9,.48,1.52,-2.04],[.01,.03,-2.91,.48,1.54,-2.13],[-.02,.04,-2.75,.43,1.59,-2.18],[-.06,.04,-2.75,.39,1.63,-2.23],[-.1,.06,-2.73,.37,1.63,-2.26],[-.11,.06,-2.69,.36,1.64,-2.27],[-.09,.05,-2.69,.39,1.64,-2.26],[-.06,.04,-2.75,.42,1.64,-2.25],[-.02,.04,-2.8,.44,1.65,-2.23],[-0,.04,-2.72,.47,1.65,-2.23],[.04,.05,-2.72,.49,1.64,-2.21],[.06,.03,-2.81,.49,1.65,-2.2],[.06,.03,-2.77,.49,1.65,-2.2],[.06,.03,-2.78,.5,1.65,-2.2],[.07,.02,-2.86,.5,1.65,-2.2],[.07,.03,-2.85,.5,1.67,-2.19],[.07,.03,-2.83,.5,1.68,-2.18],[.04,.03,-2.79,.5,1.67,-2.19],[.03,.03,-2.8,.5,1.66,-2.19],[.03,.03,-2.78,.5,1.65,-2.19],[.02,.03,-2.77,.5,1.65,-2.19],[-.02,.04,-2.73,.46,1.65,-2.21],[-.13,.03,-2.84,.42,1.66,-2.24],[-.15,.05,-2.73,.38,1.67,-2.27],[-.16,.04,-2.84,.34,1.65,-2.3],[-.17,.06,-2.75,.32,1.65,-2.31],[-.17,.04,-2.78,.32,1.64,-2.32],[-.18,.04,-2.83,.32,1.64,-2.33],[-.18,.04,-2.8,.32,1.63,-2.34],[-.18,.04,-2.84,.32,1.63,-2.34],[-.17,.04,-2.85,.32,1.63,-2.34],[-.19,.05,-2.84,.32,1.62,-2.34],[-.2,.04,-2.89,.32,1.63,-2.35],[-.19,.04,-2.85,.32,1.63,-2.35],[-.2,.04,-2.79,.32,1.63,-2.35],[-.2,.05,-2.78,.32,1.63,-2.35],[-.19,.04,-2.79,.32,1.63,-2.35],[-.19,.04,-2.87,.32,1.63,-2.35],[-.19,.04,-2.79,.32,1.63,-2.35],[-.18,.04,-2.85,.32,1.63,-2.35],[-.18,.04,-2.8,.32,1.63,-2.35],[-.18,.04,-2.78,.32,1.63,-2.35],[-.19,.05,-2.77,.32,1.63,-2.35],[-.19,.04,-2.81,.32,1.63,-2.35],[-.18,.04,-2.79,.33,1.63,-2.35],[-.18,.04,-2.78,.33,1.63,-2.34],[-.17,.05,-2.77,.33,1.64,-2.34],[-.17,.04,-2.85,.33,1.64,-2.29],[-.17,.05,-2.78,.32,1.64,-2.19],[-.17,.05,-2.76,.32,1.64,-2.24],[-.16,.05,-2.68,.33,1.64,-2.27],[-.16,.05,-2.78,.4,1.64,-2.36],[-.17,.03,-2.88,.41,1.64,-2.37],[-.19,.04,-2.82,.38,1.64,-2.37],[-.18,.05,-2.8,.41,1.64,-2.37],[-.18,.05,-2.78,.43,1.64,-2.32],[-.15,.05,-2.79,.43,1.64,-2.28],[-.12,.05,-2.81,.45,1.64,-2.22],[-.1,.06,-2.73,.48,1.63,-2.15],[-.09,.05,-2.84,.47,1.6,-2.17],[-.09,.05,-2.76,.39,1.55,-2.14],[-.1,.05,-2.68,.38,1.56,-2.19],[-.09,.06,-2.62,.39,1.62,-2.19],[-.1,.06,-2.68,.4,1.64,-2.25],[-.11,.05,-2.8,.42,1.65,-2.29],[-.13,.04,-2.86,.42,1.65,-2.34],[-.13,.04,-2.85,.41,1.64,-2.35],[-.13,.04,-2.85,.41,1.63,-2.34],[-.12,.05,-2.8,.42,1.63,-2.32],[-.09,.06,-2.78,.44,1.63,-2.3],[-.05,.05,-2.79,.46,1.63,-2.26],[-.03,.05,-2.79,.48,1.63,-2.25],[-.02,.04,-2.79,.49,1.63,-2.22],[-0,.04,-2.77,.49,1.63,-2.16],[-.01,.03,-2.88,.48,1.61,-2.02],[-.02,.04,-2.78,.47,1.62,-1.99],[-.06,.06,-2.7,.41,1.67,-1.96],[-.05,.05,-2.79,.35,1.74,-2.05],[-.07,.05,-2.76,.3,1.79,-2.08],[-.1,.05,-2.77,.29,1.76,-2.09],[-.43,.01,-3.33,.29,1.52,-2.19],[-.31,.02,-2.78,.32,1.49,-2.17],[-.3,.02,-2.7,.36,1.55,-2.17],[-.33,.02,-2.67,.38,1.61,-2.16],[-.31,.02,-2.9,.42,1.63,-2.17],[-.31,.02,-2.73,.47,1.66,-2.17],[-.31,.02,-2.69,.46,1.67,-2.17],[-.31,.02,-2.63,.44,1.67,-2.17],[-.31,.03,-2.63,.38,1.66,-2.17],[-.31,.03,-2.6,.34,1.64,-2.17],[-.31,.02,-2.59,.35,1.64,-2.17],[-.31,.02,-2.61,.37,1.64,-2.16],[-.31,.02,-2.7,.38,1.64,-2.14],[-.31,.02,-2.68,.39,1.63,-2.14],[-.31,.02,-2.75,.39,1.64,-2.15],[-.31,.02,-2.72,.37,1.65,-2.17],[-.31,.02,-2.78,.36,1.65,-2.17],[-.32,.02,-2.76,.32,1.65,-2.16],[-.34,.03,-2.8,.28,1.65,-2.17],[-.35,.03,-2.85,.27,1.66,-2.17],[-.35,.02,-2.87,.28,1.65,-2.17],[-.35,.02,-2.88,.29,1.64,-2.16],[-.34,.02,-2.77,.31,1.64,-2.17],[-.33,.02,-2.82,.33,1.65,-2.17],[-.32,.02,-2.7,.34,1.65,-2.17],[-.31,.02,-2.81,.35,1.66,-2.17],[-.31,.02,-2.79,.35,1.66,-2.17],[-.32,.02,-2.83,.34,1.65,-2.17],[-.32,.02,-2.8,.33,1.65,-2.16],[-.32,.02,-2.76,.31,1.65,-2.17],[-.32,.02,-2.82,.3,1.65,-2.17],[-.32,.02,-2.85,.3,1.66,-2.17],[-.32,.02,-2.87,.31,1.66,-2.17],[-.32,.03,-2.85,.29,1.66,-2.17],[-.32,.03,-2.77,.28,1.67,-2.16],[-.32,.02,-2.8,.31,1.67,-2.16],[-.32,.02,-2.87,.35,1.68,-2.16],[-.33,.02,-2.86,.38,1.67,-2.16],[-.33,.02,-2.9,.39,1.67,-2.16],[-.33,.01,-2.92,.38,1.67,-2.16],[-.33,.01,-2.99,.36,1.67,-2.16],[-.33,.01,-2.99,.34,1.66,-2.16],[-.33,.01,-2.95,.33,1.64,-2.16],[-.33,.01,-3.02,.35,1.64,-2.16],[-.33,.01,-2.98,.35,1.64,-2.16],[-.33,.01,-3.01,.38,1.63,-2.16],[-.32,.01,-2.97,.43,1.63,-2.16],[-.32,.02,-2.9,.47,1.64,-2.17],[-.32,.02,-2.74,.48,1.66,-2.17],[-.31,.02,-2.76,.48,1.67,-2.17],[-.31,.02,-2.79,.48,1.67,-2.17],[-.31,.02,-2.85,.47,1.66,-2.17],[-.31,.02,-2.64,.46,1.64,-2.17],[-.31,.02,-2.75,.42,1.65,-2.17],[-.31,.02,-2.8,.38,1.66,-2.17],[-.32,.02,-2.86,.38,1.66,-2.17],[-.32,.01,-2.89,.37,1.66,-2.17],[-.32,.02,-2.75,.35,1.66,-2.16],[-.32,.02,-2.77,.3,1.65,-2.14],[-.33,.02,-2.79,.28,1.65,-2.12],[-.33,.02,-2.75,.29,1.65,-2.11],[-.32,.02,-2.69,.33,1.65,-2.09],[-.32,.02,-2.77,.38,1.65,-2.16],[-.31,.02,-2.82,.44,1.65,-2.17],[-.32,.02,-2.66,.47,1.65,-2.17],[-.32,.02,-2.72,.48,1.63,-2.16],[-.32,.02,-2.75,.48,1.6,-2.16],[-.32,.01,-2.95,.44,1.58,-2.16],[-.32,.01,-2.95,.39,1.59,-2.16],[-.33,.01,-2.99,.4,1.58,-2.16],[-.33,.01,-2.98,.41,1.59,-2.16],[-.33,.01,-2.98,.41,1.6,-2.16],[-.33,.01,-2.92,.39,1.6,-2.16],[-.33,.01,-2.92,.38,1.62,-2.16],[-.33,.01,-2.98,.39,1.62,-2.16],[-.33,.01,-2.98,.4,1.61,-2.16],[-.33,.01,-3,.4,1.62,-2.16],[-.33,.01,-2.98,.39,1.62,-2.16],[-.33,.01,-2.98,.39,1.62,-2.16],[-.33,.01,-3.02,.4,1.62,-2.16],[-.33,.01,-3.02,.41,1.61,-2.16],[-.33,.01,-2.99,.42,1.61,-2.16],[-.33,.01,-3,.41,1.61,-2.16],[-.33,.01,-2.99,.4,1.62,-2.16],[-.33,.01,-2.94,.39,1.62,-2.16],[-.33,.01,-2.97,.39,1.63,-2.16],[-.33,.01,-3.01,.39,1.63,-2.16],[-.33,.01,-2.98,.39,1.62,-2.16],[-.33,.01,-2.99,.39,1.63,-2.16],[-.33,.01,-2.98,.39,1.63,-2.16],[-.33,.01,-2.99,.39,1.63,-2.16],[-.33,.01,-2.82,.41,1.6,-2.16],[-.34,.01,-2.91,.4,1.54,-2.16],[-.34,.01,-2.99,.37,1.58,-2.16],[-.34,.02,-2.99,.36,1.59,-2.16],[-.34,.02,-3.01,.39,1.58,-2.16],[-.34,.01,-2.91,.42,1.58,-2.16],[-.34,.02,-2.99,.48,1.59,-2.16],[-.34,.02,-2.96,.51,1.58,-2.16],[-.34,.02,-3.04,.49,1.56,-2.16],[-.34,.01,-3.08,.44,1.53,-2.15],[-.34,.01,-3.09,.42,1.54,-2.15],[-.34,.01,-3.12,.42,1.54,-2.15],[-.34,.01,-3.09,.43,1.55,-2.15],[-.34,.01,-3.08,.43,1.56,-2.15],[-.34,.01,-3.04,.44,1.56,-2.16],[-.34,.01,-3.05,.45,1.56,-2.16],[-.34,.01,-3.05,.44,1.56,-2.16],[-.34,.01,-3.04,.43,1.56,-2.16],[-.34,.02,-3.07,.42,1.56,-2.16],[-.34,.01,-3.06,.42,1.55,-2.16],[-.34,.01,-3.08,.42,1.55,-2.16],[-.34,.01,-3.08,.41,1.55,-2.16]]},sdraw:{frames:411,grid:[104,168],win:[672,368,6],src:[2048,1536],vid:[624,1008],lo:1.5,f:[978.15,978.4,1019.67,781.96],floor:[.0632,.2071,-1.533],box:[[-.34,.01,-3.09,.41,1.55,-2.16],[-.34,.01,-3.08,.41,1.55,-2.16],[-.34,.01,-3.06,.41,1.55,-2.16],[-.34,.01,-3.05,.41,1.55,-2.16],[-.34,.01,-3.08,.42,1.56,-2.16],[-.34,.01,-3.08,.42,1.55,-2.16],[-.34,.01,-3.05,.42,1.55,-2.16],[-.34,.01,-3.06,.42,1.55,-2.16],[-.34,.01,-3.07,.42,1.55,-2.16],[-.34,.01,-3.05,.42,1.55,-2.16],[-.34,.01,-3.08,.42,1.56,-2.16],[-.34,.01,-3.06,.41,1.56,-2.15],[-.34,.01,-3.07,.39,1.56,-2.16],[-.34,.01,-3.08,.36,1.56,-2.16],[-.35,.01,-3.11,.33,1.56,-2.13],[-.35,0,-3.16,.34,1.54,-2.13],[-.35,.01,-3.11,.33,1.54,-2.13],[-.35,-0,-3.17,.34,1.55,-2.14],[-.35,0,-3.19,.33,1.55,-2.15],[-.35,.01,-3.17,.34,1.56,-2.15],[-.35,0,-3.17,.34,1.56,-2.15],[-.35,.01,-3.17,.34,1.56,-2.14],[-.35,0,-3.17,.34,1.57,-2.14],[-.35,.01,-3.16,.34,1.57,-2.15],[-.35,.01,-3.17,.34,1.57,-2.15],[-.35,.01,-3.13,.34,1.57,-2.15],[-.34,0,-3.11,.35,1.57,-2.16],[-.34,.01,-3.08,.35,1.57,-2.16],[-.34,0,-3.12,.35,1.57,-2.16],[-.34,.01,-3.04,.36,1.57,-2.16],[-.34,.02,-2.97,.4,1.56,-2.16],[-.33,.02,-2.98,.48,1.59,-2.16],[-.33,.02,-2.98,.53,1.61,-2.16],[-.33,.02,-2.95,.52,1.62,-2.16],[-.32,.02,-2.98,.5,1.62,-2.17],[-.32,.01,-3.01,.44,1.62,-2.17],[-.32,.02,-3,.39,1.62,-2.16],[-.32,.02,-2.96,.35,1.62,-2.16],[-.33,.02,-2.91,.34,1.62,-2.16],[-.32,.02,-2.97,.34,1.62,-2.16],[-.32,.02,-2.92,.35,1.62,-2.17],[-.32,.02,-2.98,.35,1.62,-2.17],[-.33,.02,-2.93,.36,1.62,-2.16],[-.33,.02,-3,.37,1.62,-2.16],[-.33,.02,-2.98,.37,1.6,-2.16],[-.33,.02,-2.99,.37,1.59,-2.16],[-.33,.01,-3.01,.37,1.58,-2.16],[-.33,.02,-3.01,.38,1.58,-2.16],[-.33,.01,-3.08,.39,1.58,-2.16],[-.33,.02,-3.04,.41,1.58,-2.16],[-.33,.02,-3.07,.44,1.59,-2.16],[-.33,.01,-3.13,.47,1.6,-2.16],[-.33,.01,-3.02,.5,1.59,-2.16],[-.33,0,-3.13,.51,1.58,-2.16],[-.33,.01,-3.06,.52,1.58,-2.16],[-.33,.01,-3.03,.5,1.56,-2.16],[-.33,.01,-2.99,.46,1.51,-2.16],[-.33,.02,-2.88,.41,1.39,-2.13],[-.34,.01,-2.81,.38,1.24,-2.09],[-.35,.01,-2.8,.36,1.14,-2.06],[-.36,.01,-2.8,.36,1.09,-2.05],[-.34,.01,-2.79,.36,1.09,-2.05],[-.21,.04,-2.81,.36,1.15,-2.05],[-.17,.06,-2.81,.38,1.24,-2.06],[-.16,.03,-3,.39,1.36,-2.1],[-.12,.03,-2.98,.4,1.47,-2.15],[-.09,.03,-3.01,.41,1.55,-2.21],[-.08,.03,-3.07,.41,1.59,-2.26],[-.07,.03,-3.01,.43,1.6,-2.29],[-.05,.03,-3.04,.47,1.6,-2.28],[-.02,.06,-2.98,.51,1.58,-2.26],[.01,.05,-2.96,.52,1.59,-2.29],[.01,.03,-3.03,.49,1.61,-2.36],[-.03,.02,-3.05,.44,1.61,-2.44],[-.07,.02,-3.05,.39,1.62,-2.52],[-.1,.02,-3.07,.37,1.63,-2.56],[-.1,.02,-3.13,.36,1.63,-2.58],[-.1,.01,-3.16,.37,1.63,-2.59],[-.09,.02,-3.09,.37,1.63,-2.58],[-.08,.02,-3.11,.38,1.63,-2.57],[-.07,.01,-3.12,.38,1.63,-2.56],[-.07,.01,-3.1,.39,1.63,-2.56],[-.07,.01,-3.15,.39,1.63,-2.56]]},sshot:{frames:402,grid:[104,168],win:[672,368,6],src:[2048,1536],vid:[624,1008],lo:1.5,f:[978.15,978.4,1019.67,781.96],floor:[.0632,.2071,-1.533],box:[[-.18,.03,-3.07,.36,1.59,-1.93],[-.16,.06,-2.85,.37,1.52,-2.23],[-.12,.06,-2.71,.37,1.39,-2.26],[-.22,.03,-3.07,.35,1.15,-2.13],[-.32,.01,-3.14,.29,.81,-2.11],[-.35,-.02,-3.34,.29,.58,-2.07],[-.4,-.05,-3.46,.27,.94,-2.15],[-.42,-.03,-3.46,.26,.96,-2.17],[-.42,-.03,-3.35,.26,.71,-2.16],[-.4,-.02,-3.42,.27,.45,-2.16],[-.41,-.03,-3.48,.27,.42,-2.16],[-.41,-.02,-3.45,.33,.43,-2.16],[-.4,-.04,-3.41,.39,.45,-2.15],[-.37,-.03,-3.38,.41,.49,-2.14],[-.35,-.04,-3.35,.41,.53,-2.11],[-.31,-.03,-3.33,.41,.55,-2.09],[-.31,-.01,-3.32,.4,.57,-2.07],[-.34,-.03,-3.31,.4,.58,-2.09],[-.35,-.02,-3.31,.4,.57,-2.1],[-.34,-.02,-3.32,.4,.56,-2.1],[-.34,-.03,-3.33,.41,.54,-2.1],[-.34,-.03,-3.35,.4,.53,-2.1],[-.34,-.02,-3.37,.41,.5,-2.1],[-.34,-.02,-3.4,.4,.47,-2.1],[-.36,-.03,-3.44,.41,.41,-2.09],[-.41,-.02,-3.54,.41,.34,-2.12],[-.4,-.03,-3.45,.41,.33,-2.14],[-.4,-.02,-3.44,.41,.32,-2.14],[-.4,-.03,-3.52,.42,.32,-2.13],[-.4,-.04,-3.51,.42,.32,-2.14],[-.39,-.03,-3.49,.42,.32,-2.14],[-.39,-.04,-3.56,.42,.32,-2.14],[-.4,-.05,-3.47,.42,.3,-2.13],[-.4,-.05,-3.47,.42,.29,-2.13],[-.4,-.04,-3.48,.42,.29,-2.14],[-.4,-.04,-3.59,.42,.29,-2.14],[-.4,-.04,-3.59,.42,.31,-2.14],[-.4,-.03,-3.6,.42,.31,-2.14],[-.4,-.04,-3.58,.43,.31,-2.14],[-.4,-.03,-3.58,.42,.31,-2.14],[-.4,-.02,-3.59,.42,.31,-2.14],[-.4,-.04,-3.58,.42,.31,-2.14],[-.4,-.04,-3.57,.42,.31,-2.14],[-.4,-.05,-3.6,.42,.3,-2.14],[-.39,-.04,-3.59,.42,.29,-2.13],[-.4,-.04,-3.44,.42,.28,-2.14],[-.4,-.04,-3.43,.42,.28,-2.14],[-.4,-.05,-3.44,.42,.27,-2.14],[-.4,-.04,-3.43,.42,.27,-2.14],[-.4,-.04,-3.43,.42,.28,-2.14],[-.4,-.05,-3.43,.42,.28,-2.14],[-.4,-.05,-3.43,.44,.27,-2.14],[-.4,-.03,-3.43,.47,.27,-2.15],[-.4,-.03,-3.44,.49,.26,-2.15],[-.39,-.05,-3.45,.51,.26,-2.15],[-.39,-.03,-3.44,.5,.26,-2.15],[-.39,-.02,-3.45,.49,.26,-2.15],[-.38,-.03,-3.59,.48,.28,-2.15],[-.36,-.03,-3.6,.47,.32,-2.15],[-.3,-.05,-3.53,.47,.41,-2.14],[-.26,-.07,-3.46,.46,.46,-2.09],[-.23,-.04,-3.41,.47,.48,-2.08],[-.27,-.02,-3.38,.53,.51,-2.08],[-.27,-.05,-3.39,.57,.47,-2.08],[-.3,-.03,-3.47,.57,.4,-2.06],[-.33,-.05,-3.54,.56,.36,-2.09],[-.24,-.05,-3.57,.54,.36,-2.1],[-.15,-.03,-3.54,.51,.39,-2.1],[-.12,-.03,-3.5,.51,.41,-2.1],[-.11,-.03,-3.5,.51,.4,-2.1],[-.1,-.02,-3.49,.51,.41,-2.1],[-.09,-.05,-3.47,.52,.42,-2.09],[-.09,-.04,-3.48,.51,.42,-2.09],[-.1,-.02,-3.48,.5,.42,-2.1],[-.16,-.04,-3.54,.5,.32,-2.08],[-.32,-.04,-3.42,.5,.28,-2.1],[-.35,-.04,-3.48,.5,.26,-2.1],[-.35,-.03,-3.45,.5,.26,-2.09],[-.36,-.04,-3.53,.51,.24,-2.08],[-.36,-.04,-3.51,.51,.23,-2.08],[-.35,-.04,-3.46,.51,.24,-2.08]]}};var mr={mhello:{who:"mad",clip:"mhello",early:[0,18.08,"mmad","msad"],next:[17.95,"mdraw"],back:["mhello",13.4]},mdraw:{who:"mad",clip:"mdraw",early:[0,7.97,"mmad","msad"],hit:[7.97,10,"mdies"],die:10},mdies:{who:"mad",clip:"mdies",hit:[.6,20.95,"mfast"],next:[20.95,"sintro"],down:1},mfast:{who:"mad",clip:"mfast",next:[3,"sintro"],down:1},mmad:{who:"mad",clip:"mmad",sign:"CHEAT!",hit:[.6,10.62,"mfast"],next:[10.62,"sintro"],down:1},msad:{who:"mad",clip:"msad",sign:"MISSED!",hit:[.4,3.43,"mmad"],die:3.43},sintro:{who:"sheriff",clip:"sintro",door:"sheriff",early:[0,46.1,"sshot","sdraw"],next:[46.1,"sdraw"],back:["sintro",42.8]},sdraw:{who:"sheriff",clip:"sdraw",hit:[.5,2.783,"sshot"],die:2.783},sshot:{who:"sheriff",clip:"sshot",next:[12.9,"ambush1"],down:1},c1:{who:"c1",clip:"c1",hit:[0,6,"c1d"],die:6,then:[6,"c1x"],say:[[0,"creak"],[1.05,"overhere"],[6.8,"gothim"]]},c1d:{who:"c1",clip:"c1d",say:[[.3,"nevermind"]],next:[7.03,"b1"],gone:1},c2:{who:"c2",clip:"c2",door:"c2",hit:[0,6,"c2d"],die:6,hold:[2.92,6],say:[[0,"creak"],[.4,"overhere"],[7.23,"gothim"]]},c2d:{who:"c2",clip:"c2d",next:[4.03,"b2"],down:1},b1:{who:"b1",clip:"b1",door:"b1",hit:[0,5.02,"b1d"],die:5.02,hold:[1.83,5.02],say:[[0,"creak"],[.2,"overhere"]]},b1d:{who:"b1",clip:"b1d",next:[4.57,"j"],down:1},b2:{who:"b2",clip:"b2",door:"b2",hit:[0,5.52,"b2d"],die:5.52,hold:[2.4,5.52],say:[[0,"creak"]]},b2d:{who:"b2",clip:"b2d",next:[4.53,"j"],down:1},j:{who:"j",clip:"j",door:"j",hit:[0,6.02,"jd"],die:6.02,hold:[2.98,6.02],say:[[0,"creak"],[.4,"aintlookin"],[6.6,"igothim"]]},jd:{who:"j",clip:"jd",next:[4.17,"ambush4"],down:1},l1:{who:"l1",clip:"l1a",hit:[0,6,"l1d"],die:6,then:[6,"l1"],say:[[.72,"gonow"],[6.8,"gothim"]]},l1d:{who:"l1",clip:"l1d",say:[[.3,"nevermind"]],next:[7.03,"v"],down:1},l2:{who:"l2",clip:"l2a",door:"l2",hit:[0,6,"l2d"],die:6,then:[6,"l2"],say:[[0,"creak"],[1.05,"overhere"],[6.8,"gothim"]]},l2d:{who:"l2",clip:"l2d",say:[[.3,"nevermind"]],next:[7.03,"v"],down:1},v:{who:"v",clip:"v",door:"v",hit:[0,8.48,"vd"],die:8.48,then:[8.48,"vx"],say:[[0,"creak"],[.05,"gonow"],[9.32,"gothim"]]},vd:{who:"v",clip:"vd",next:[3.05,"bad"],down:1},dcheat:{who:"bad",clip:"dcheat",door:"bad",next:[56.2,"ddraw"],back:["ddraw",0]},dcalm:{who:"bad",clip:"dcalm",door:"bad",next:[6.3,"dclean"],back:["ddraw",0]},dclean:{who:"bad",clip:"dclean",next:[27.9,"ddraw"],back:["ddraw",0]},ddraw:{who:"bad",clip:"ddraw",early:[0,12.62,"dgood","dshoot"],hit:[12.62,13.94,"dgood"],die:13.94,back:["ddraw",0]},dgood:{who:"bad",clip:"dgood",next:[18.5,"end"],down:1},dshoot:{who:"bad",clip:"dshoot",sign:"MISSED!",hit:[.4,3.43,"dgood"],die:3.43}},Z0=[["mhello","mdraw","mmad","msad","mdies","mfast"],["sintro","sdraw","sshot"],["c1","c1x","c1d","c2","c2d"],["b1","b1d","b2","b2d"],["j","jd"],["l1a","l1","l1d","l2a","l2","l2d"],["v","vx","vd"],["dcheat","dcalm","dclean","ddraw","dgood","dshoot"]],Xo={mad:[5,4],sheriff:[5.4,-5],c1:[7.9,-129],c2:[4.4,-109.3],b1:[7.9,-146.8],b2:[7.7,153],j:[2.2,145],l1:[9.4,-36.3],l2:[5.6,-56.2],v:[5.8,37],bad:[5.4,53]},J0={mhello:[[.4,2,"Hey there, Ranger!"],[2.8,5.6,"I hear you come to town looking for Mad Dog McGee."],[6.3,8.2,"Well\u2026"],[9,10.9,"My name\u2019s Mad Dog McGee."],[11.6,13.1,"And your name is dead!"],[13.6,17.4,"Now snag that smoke wagon and let\u2019s dance, hombre!"]],mdraw:[[12.2,14.8,"Too fast for you, hombre."],[16.7,17.6,"Maybe next time."]],mdies:[[1.3,2,"Damn it!"],[4.4,6.3,"No good, dirty, rotten\u2026"],[9.7,11.6,"You may have beat me, Ranger, but\u2026"],[12.4,19.8,"Now you\u2019re gonna have to deal with my kin. And they\u2019re gonna tear you limb from limb."]],mmad:[[2.1,4.4,"You damn dirty cheat!"],[5.3,7.3,"I\u2019ll see you in hell."]],msad:[[2,3.3,"You damn cheat!"],[5.3,8.2,"I thought you rangers were supposed to be honorable."]],dcalm:[[.1,1.2,"Ranger?"],[4.9,6.3,"I\u2019m calling you out, boy."]],dclean:[[.1,6.2,"Name\u2019s Big Dog McGee. You just killed my little brother."],[7.8,9,"And\u2026"],[9.5,11.8,"about a dozen of my kin."],[12.7,14,"But you know what?"],[15.1,16.1,"They was dirt."],[16.9,18.2,"They was worse than dirt."],[18.6,20.9,"They was dogs!"],[21.4,22.2,"But you?"],[22.7,25,"You put them down good."],[25.5,27.9,"You put \u2019em down fair."]],dcheat:[[7.6,9.5,"I\u2019m calling you out, Ranger!"],[12,13.6,"Name\u2019s Big Dog."],[15.1,18.5,"You just killed my little brother."],[19,20,"But you know what?"],[21.1,22,"He was dirt."],[22.4,26,"He was worse than dirt. He was a dog."],[26.5,27.5,"But you\u2026"],[29.2,30.3,"You\u2019re a cheat."],[30.7,36,"You shot him dead like a dog before he even drew on you."],[37,41.2,"That boy wasn\u2019t right in the head, but he was right about one thing!"],[41.9,43.7,"All lawmen is bastards!"],[44.8,47.6,"And I\u2019m gonna put you in the ground, you bastard."],[48.4,53,"Now you best get ready to die, and don\u2019t you dare think about cheating!"],[53.4,56.2,"Or I swear I\u2019ll put a bullet in your brain faster than you can blink."]],ddraw:[[.4,1.6,"Get ready to draw."],[19.2,20.3,"Sorry, Ranger."],[21.1,24.3,"Can\u2019t say it ever feels good to put down a dog, but\u2026"],[25.3,28.4,"But you, one bad dog."]],dgood:[[.3,2.2,"Oh, damn it!"],[5.3,7,"Whoo! You got me, Ranger."],[12.8,16.3,"You\u2019re pretty good."]],dshoot:[[6.6,8.1,"Too fast for you, Ranger!"],[10.1,13.2,"Can\u2019t say it ever feels good to put down a dog, but\u2026"],[13.7,15.2,"He\u2019s one bad dog."]],sintro:[[0,3.4,"Holy hellfire! Ranger!"],[5.7,9,"You just shot my dog McGee!"],[11.2,14.4,"You know, 20 men tried to take him."],[15.1,17.4,"And 20 men made the slip."],[18.3,20.4,"But not you, Ranger!"],[22.4,26.6,"That boy was vicious. He was a killer."],[27.6,32.2,"But god damn it, he was my kin, and he was only 24."],[34,36,"Now I\u2019m sorry, Ranger."],[36.8,40.1,"But my auntie\u2019d never forgive me if I let you walk out this town"],[40.1,42.3,"without answering for what you just done."],[43.4,46.1,"Now get ready to draw."]],sdraw:[[5.3,7.4,"I\u2019m sorry, Ranger."],[8.4,12,"God forgive me for what I\u2019ve done."]],sshot:[[5,7,"Oh, he got me."],[8.3,11,"But you ain\u2019t got us!"],[11,13.4,"Get him, boys!"]],overhere:"Over here, Ranger!",gothim:"Hoo-wee! Looks like I got him!",nevermind:"Oh damn, never mind!",gonow:"Go now, quick, while he ain\u2019t lookin\u2019!",aintlookin:"He ain\u2019t lookin\u2019!",igothim:"Woo-hoo! I got him!"};var gt=n=>document.querySelector(n),Nn=new ir,it=new kt(60,1,.05,300),$t=new Fe,rl=1.6;$t.add(it);Nn.add($t);it.position.y=rl;it.rotation.order="YXZ";var vt=new nr({antialias:!0});vt.setPixelRatio(Math.min(devicePixelRatio,2));vt.shadowMap.enabled=!0;vt.shadowMap.type=N0;vt.xr.enabled=!0;vt.autoClear=!1;document.body.prepend(vt.domElement);navigator.xr?.isSessionSupported("immersive-vr").then(n=>{if(!n)return;let e=Ts.createButton(vt);document.body.append(e),setTimeout(()=>{e.style.left="auto",e.style.right="16px"},200)}).catch(()=>{});var{solids:I2,doors:D2,sun:$0}=Ch(Nn),ol=matchMedia("(pointer: coarse)").matches,vr=matchMedia("(prefers-reduced-motion: reduce)").matches,Er=()=>vt.xr.isPresenting,wr=(n,e,t)=>Er()?t:ol?e:n,Oh=()=>wr("Empty. Press R to reload","Empty. Tap reload","Empty. Squeeze the grip to reload"),Tr=[],Lt={},al="media/maddog/",Fh={sintro:"sheriff-intro",sdraw:"sheriff-draw",sshot:"sheriff-shot"},Qe,ea=!1,kh=n=>{!Qe||n.wire||(n.wire=Qe.createPanner(),Object.assign(n.wire,{panningModel:"HRTF",refDistance:4,rolloffFactor:.6}),Qe.createMediaElementSource(n).connect(n.wire).connect(Qe.destination))},Vh=()=>{let n=document.createElement("video");return n.playsInline=!0,n.preload="auto",Qe&&kh(n),n};for(let n=0;n<9;n++)Tr.push(Vh());var Is={};for(let[n,e]of Object.entries(mr))for(let t of[e.clip,e.then?.[1]])t&&(Is[t]=e.who);var Rs=n=>n*Math.PI/180;function Jo(n){if(Lt[n])return Lt[n].ready;let e=Wo[n],[t,i,s,r]=e.f,[o,a]=e.src,[l,c,h]=e.floor,u=Fh[n]?"media/"+Fh[n]:al+n,d=new Ho({...e,video:u+".mp4",depth:u+".bin",muted:!ea,lo:e.lo??1,step:.003,cut:.5,cam:[[t/o,0,-s/o,0],[0,i/a,r/a-1,0],[0,0,-1,0]],shift:[0,-h,0],floor:[-l,1,c]},Tr.pop()||Vh()),[f,_]=Xo[Is[n]],g=Rs(_),m=new Fe;return m.position.set(Math.sin(g)*f,0,-Math.cos(g)*f),m.rotation.y=-g,m.add(d),Nn.add(m),d.home=m,Lt[n]=d,d.video.load(),d.ready=d.load().then(()=>d.ok=!0).catch(p=>{console.error("clip",n,p),d.failed=!0}),d.ready}var ll=n=>{let e=Lt[n];if(!e)return;let t=e.dispose();t&&(t.muted=!0,Tr.push(t)),e.home.removeFromParent(),delete Lt[n]},At={},Ds=[],cl=n=>Z0.findIndex(e=>e.includes(n)),yr=n=>(Z0[n]||[]).filter(e=>n===2?e.startsWith(At.first):n===3?e.startsWith(At.second):n===5?e.startsWith(At.fourth):n===7?At.cheat?e!=="dcalm"&&e!=="dclean":e!=="dcheat":!0);function Gh(n){for(let e of Object.keys(Lt)){let t=cl(e);(t<n||t>n+1)&&!Ds.includes(e)&&e!==j.clip&&ll(e)}for(let e of yr(n))Jo(e);Promise.all(yr(n).map(e=>Lt[e]?.ready)).then(()=>{if(j.part===n)for(let e of yr(n+1))Jo(e)})}var sn=(n,e,t,i,s)=>{if(!Qe)return;let r=Qe.createBuffer(1,Qe.sampleRate*n,Qe.sampleRate),o=r.getChannelData(0);for(let h=0;h<o.length;h++)o[h]=(Math.random()*2-1)*Math.exp(-h/o.length*i);let a=Qe.createBufferSource(),l=Qe.createBiquadFilter(),c=Qe.createGain();a.buffer=r,l.type="lowpass",l.frequency.value=e,c.gain.value=t,a.connect(l).connect(c).connect(s||Qe.destination),a.start()},gr=(n,e,t,i,s,r="triangle")=>{if(!Qe)return;let o=Qe.createOscillator(),a=Qe.createGain(),l=Qe.currentTime;o.type=r,o.frequency.setValueAtTime(n,l),o.frequency.exponentialRampToValueAtTime(e,l+t),a.gain.setValueAtTime(i,l),a.gain.exponentialRampToValueAtTime(.001,l+t),o.connect(a).connect(s||Qe.destination),o.start(),o.stop(l+t)},Us=n=>{if(!Qe)return;let e=Qe.createPanner();return Object.assign(e,{panningModel:"HRTF",refDistance:4,rolloffFactor:.6}),e.positionX.value=n.x,e.positionY.value=n.y,e.positionZ.value=n.z,e.connect(Qe.destination),e},rn={bang(){sn(.5,2600,.6,9),sn(.9,420,.7,6)},boom(n){sn(1.3,900,1.6,6,n),sn(1.4,200,1.6,4,n)},dry(){sn(.04,5e3,.35,8)},shell(){sn(.05,3400,.4,9),gr(1900,1300,.07,.08)},cock(){sn(.03,4200,.2,9)},creak(n){for(let e=0;e<9;e++)setTimeout(()=>gr(150+e*26+Math.random()*60,120+e*34,.09,.5,n,"sawtooth"),e*62);sn(.2,700,.9,7,n)},glass(n){for(let e=0;e<6;e++)setTimeout(()=>gr(2400+Math.random()*3200,1800,.12,.3,n,"sine"),e*22);sn(.18,8e3,.5,6,n)},coin(){gr(990,990,.08,.18,null,"square"),setTimeout(()=>gr(1320,1320,.35,.18,null,"square"),80)}},Cs,el=!1,U2=()=>fetch(al+"johnny.mp3").then(n=>n.arrayBuffer()).then(n=>Qe.decodeAudioData(n)).then(n=>{let e=Qe.createBufferSource();e.buffer=n,e.loop=!0,e.loopStart=.05,e.loopEnd=38.621,Cs=Qe.createGain(),Cs.gain.value=0,e.connect(Cs).connect(Qe.destination),e.start()}).catch(()=>{}),N2={intro:.55,mhello:.13,dcheat:.1,dcalm:.1,dclean:.1},O2=()=>{Cs&&Cs.gain.setTargetAtTime(el?0:ze==="title"||ze==="end"?.5:ze==="play"&&N2[j.beat]||0,Qe.currentTime,.35)},qo={},F2=()=>{for(let n of["overhere","gothim","nevermind","gonow","aintlookin","igothim"])fetch(al+n+".mp3").then(e=>e.arrayBuffer()).then(e=>Qe.decodeAudioData(e)).then(e=>qo[n]=e).catch(()=>{})},ta=n=>{let e=n&&qh(n),t=new R(...e?[(e[0]+e[3])/2,(e[1]+e[4])/2+.2,(e[2]+e[5])/2]:[0,1.3,-3]);return(n?n.home:Nn).localToWorld(t)};function B2(n,e){let t=ta(e);if(n==="creak")return rn.creak(Us(t));if(qo[n]){let i=Qe.createBufferSource(),s=Qe.createGain();s.gain.value=1.8,i.buffer=qo[n],i.connect(s).connect(Us(t)),i.start()}zi=[j.t,qo[n]?.duration||2,J0[n]]}var na=document.createElement("canvas");na.width=1024;na.height=320;var Kn=na.getContext("2d"),hl=new di(na);hl.colorSpace=ut;var Bi=new Be(new Zn(1.6,.5),new Et({map:hl,transparent:!0,depthTest:!1,fog:!1}));Bi.renderOrder=9;Bi.visible=!1;Nn.add(Bi);var In="",yt="",An="",zi=null,Bh="",hn=(n,e="")=>{In=n,yt=e};function z2(){let n=[In,yt,An].join("|");if(n===Bh)return;Bh=n,gt("#big").textContent=In,gt("#small").textContent=yt,gt("#line").textContent=An,gt("#line").hidden=!An,Kn.clearRect(0,0,1024,320),Kn.textAlign="center",Kn.lineJoin="round",Kn.strokeStyle="#3a1710",Kn.fillStyle="#fff1cf";let e=(t,i,s,r)=>{Kn.font=s,Kn.lineWidth=r,Kn.strokeText(t,512,i,990),Kn.fillText(t,512,i,990)};if(In&&e(In,110,"900 104px Rockwell, Georgia, serif",18),yt&&e(yt,180,"700 44px system-ui, sans-serif",12),An){let t=An.split(" "),i="",s="";for(let r of t)(i+r).length<44&&!s?i+=r+" ":s+=r+" ";e(i,240,"600 40px system-ui, sans-serif",11),s&&e(s,292,"600 40px system-ui, sans-serif",11)}hl.needsUpdate=!0}var Wh=gt("#ammo");for(let n=0;n<6;n++)Wh.append(document.createElement("i"));var Bt=0,Tt=0,Mt=6,un=!1,Yo=0,_r=0,Hi=0,gi=0,ki=1,Dn=!1,tl=0,Vi=new se,pi={},_n=As();_n.root.position.set(.2,-.17,-.6);var ia=new ir,ul=new kt(50,1,.01,5);ia.add(ul,_n.root,new Ui("#fff0d8","#9a5a3c",2.4));{let n=new Ni("#ffe2b8",2.2);n.position.set(-1,2,.6),ia.add(n)}var re={on:!1,slide:0,sway:0,view:0,wait:0,back:0,auto:!1,free:!1,id:0,t:0},$o={mhello:13.4,mdraw:0,sintro:42.8,ddraw:0},xr=Nh(),Zo=Uh();ia.add(xr.root,Zo);var rt={y:0,p:0,vy:0,vp:0},Sr=n=>Math.atan2(Math.sin(n),Math.cos(n)),Wi=()=>wr("Flick the mouse up to draw",wt.on?"Flick the phone up, or swipe, to draw":"Swipe up to draw","Reach for your hip and squeeze"),dl=()=>j.beat==="sdraw"||$o[j.beat]!==void 0&&j.t>=$o[j.beat],Mr=()=>j.beat==="sdraw"||j.d?.early&&j.d.hit&&j.t>=j.d.hit[0];function fl(){ze==="play"&&!re.on&&!un&&(nl(),re.wait=.2)}function nl(n){st.a=st.v=0,Jt.on=!1,Object.assign(re,{free:!dl(),on:!0,slide:0,sway:0,wait:.45,back:0,auto:!1,t:0}),re.id=j.id,un=!1,xi=0,!re.free&&Mt<6&&(Mt=6,rn.shell()),sn(.16,1300,.35,6),yt=n||Wi();for(let e of $t.guns)e.g.root.visible=!1}function pl(n,e){if(!re.on||re.wait>0||re.auto||(re.sway=Math.max(-1,Math.min(1,re.sway+n*.006)),Math.abs(n)>Math.abs(e)*2))return;let t=re.slide;re.held=.14,re.slide=Math.max(0,re.slide-e*.0085),!t&&re.slide&&sn(.09,2100,.25,5),re.slide>=1&&ml()}function ml(n){if(re.on=!1,re.slide=0,re.auto=!1,re.back=Mr()||!dl()?0:1.4,sn(.12,3600,.4,4),rn.cock(),yt="",n)return sl(n);re.view=Math.min(re.view,.55),Tt=-.1,re.free||(Bt+=(Math.random()-.5)*.16),Object.assign(rt,{y:Bt-.45,p:-1.25,vy:3,vp:10})}function H2(n){let e=xn()?.video,t=ze==="play"&&j.d?.hit&&($o[j.beat]!==void 0||j.beat==="sdraw")&&Mr(),i=t&&j.beat==="ddraw"?.6:1;e&&e.playbackRate!==i&&(e.playbackRate=i),re.clock=t?(re.clock||0)+n:0;let s=$o[j.beat],r=j.d,o=dl()&&s!==void 0&&ze==="play"&&j.live&&!Mr();if(re.on&&re.free&&(o||j.beat==="sdraw")&&(re.free=!1,re.id=j.id,Mt=6,yt=Wi()),re.on&&(ze!=="play"||!re.free&&s===void 0&&j.beat!=="sdraw")&&(re.on=!1,yt=""),o&&!re.on&&re.back<=0&&re.id!==j.id&&j.t>=s&&nl(),re.back>0&&!re.on&&(re.back=Mr()||s===void 0?0:re.back-n,o&&re.back<=0&&nl("Not yet. Wait for it")),!!re.on){if(re.t+=n,re.wait-=n,re.t>2.2&&yt.startsWith("Not")&&(yt=Wi()),re.free&&re.t>2.5&&yt===Wi()&&(yt=""),re.auto&&(re.slide+=n*5)>=1)return ml();if(re.held-=n,!re.auto&&!(re.held>0)&&(re.slide=Math.max(0,re.slide-n*3)),re.sway*=Math.exp(-n*7),re.free)Tt*=Math.exp(-n*7);else if(!Er()&&xn()){let a=ta(xn()),l=Math.atan2(-a.x,-a.z)+.1;Bt+=Sr(l-Bt)*(1-Math.exp(-n*7)),Tt+=(0-Tt)*(1-Math.exp(-n*7))}}}var st={a:0,v:0},sa=n=>{ze!=="play"||re.on||un||(st.v=Math.max(-34,Math.min(34,st.v+n)))};function k2(n){let e=Math.max(1,Math.ceil(n/.008)),t=n/e,i=Math.PI*2,s=Math.floor(st.a/Math.PI+.5);for(let r=0;r<e;r++)Math.abs(st.v)>6?st.v*=Math.exp(-1.3*t):st.v+=((Math.round((st.a+st.v*.3)/i)*i-st.a)*70-st.v*8)*t,st.a+=st.v*t;Math.floor(st.a/Math.PI+.5)!==s&&sn(.035,1500+Math.abs(st.v)*60,.16,8),Math.abs(st.a)>i*4&&Math.abs(st.v)<.01&&(st.a=0),_n.twirl.rotation.x=st.a;for(let r of $t.guns)r.g.twirl.rotation.x=r===$t.last?st.a:0}var Jt={on:!1,t:0,shot:!1},mi=new R,V2=new R,Xh=(n,e)=>V2.set(-Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e));function G2(n){let e=Bt,t=Tt;(Dn&&!Fs()&&!ol||Jt.on)&&(mi.set(Jt.on?Jt.x:Vi.x,Jt.on?Jt.y:Vi.y,.5).unproject(it).sub(it.position),e=Math.atan2(-mi.x,-mi.z),t=Math.atan2(mi.y,Math.hypot(mi.x,mi.z)));let s=vr?900:112+Hi*170,r=vr?60:8.4+Hi*14,o=Math.max(1,Math.ceil(n/.008)),a=n/o;for(let l=0;l<o;l++)rt.vy+=(Sr(e-rt.y)*s-rt.vy*r)*a,rt.vp+=((t-rt.p)*s-rt.vp*r)*a,rt.y+=rt.vy*a,rt.p+=rt.vp*a;rt.off=Math.hypot(Sr(e-rt.y),t-rt.p),Jt.on&&(Jt.t+=n,!Jt.shot&&(rt.off<.025&&Math.hypot(rt.vy,rt.vp)<1.5||Jt.t>.45)?(Jt.shot=!0,Jt.t=0,$h()):Jt.shot&&Jt.t>.3&&(Jt.on=!1))}var Ko=new Do("#ffd08a",0,16);Nn.add(Ko);var il=[...Array(60)].map(()=>{let n=new Be(new Co(.035),new Et({color:"#fff"}));return n.visible=!1,n.v=new R,Nn.add(n),n}),W2=0,K0=(n,e,t,i)=>{for(let s=0;s<t;s++){let r=il[W2++%il.length];r.position.copy(n),r.material.color.set(e),r.v.set(Math.random()-.5,Math.random()*.9+.1,Math.random()-.5).multiplyScalar(i),r.life=.7,r.visible=!0}},j={beat:"title",t:0,part:0},ze="title",br=[],Gi=null,_i=null;window.game=j;var xn=()=>Lt[j.clip],qh=n=>{if(!n)return;let e=Wo[Object.keys(Lt).find(i=>Lt[i]===n)];if(!e)return;let t=Math.min(e.box.length-1,Math.max(0,Math.round(n.frame/5)));return e.box[t]};function gl(n,e=0,t){let i=j.clip,s=Lt[n];if(j.clip=n,_i=s?.ok?null:n,j.shift=null,s||Jo(n),_i)return Lt[n].ready.then(()=>{j.clip===n&&_i===n&&gl(n,e,t)});let r=s.video;if(r.muted=!1,r.wire){let l=Xo[Is[n]],c=Rs(l[1]);r.wire.positionX.value=Math.sin(c)*(l[0]+2.4),r.wire.positionY.value=1.5,r.wire.positionZ.value=-Math.cos(c)*(l[0]+2.4)}j.from=e,j.live=!1;let o=!1,a=()=>{o||(o=!0,j.clip===n&&(j.live=!0),i&&i!==n&&Lt[i]&&X2(i))};s.play(e,a),setTimeout(()=>{!o&&j.clip===n&&r.currentTime>e&&a()},900)}function X2(n){let e=Lt[n];if(!e)return;Object.values(mr).find(i=>i.clip===n)?.down&&ze==="play"&&Is[n]!==Is[j.clip]?(e.video&&Tr.push(e.freeze()),Ds.push(n)):e.stop()}var q2=n=>n==="ambush1"?At.first:n==="ambush4"?At.fourth:n==="bad"?At.cheat?"dcheat":"dcalm":n;function Ns(n,e=0){if(n=q2(n),n==="end")return Q2();let t=mr[n],i=cl(t.clip);j.beat=n,j.t=e,j.d=t,j.id=(j.id||0)+1,j.swapped=!1,j.paused=!1,br=(t.say||[]).filter(s=>s[0]>=e).slice(),zi=null,ze="play",(i!==j.part||!yr(i).every(s=>Lt[s]))&&(j.part=i,Gh(i)),(!t.down&&!t.gone&&!t.sign&&t.who!==Gi?.who||t.back)&&(Gi={who:t.who,beat:t.back?.[0]||n,from:t.back?.[1]||0,cheat:Gi?.who===t.who?Gi.cheat:At.cheat}),hn(t.sign||""),j.signed=t.sign?2.6:0,gl(t.clip,e),t.door&&Os.open(t.door)}var Os=Ph(D2,(n,e)=>{(n==="bad"||n==="sheriff")&&rn.creak(Us(e.clone().setY(1.2)))},(n,e)=>sn(.09,900,Math.min(.5,e*.09),7,Us(n.clone().setY(1.2)))),Y2=new R,Z2=()=>{let n=xn(),e=Wo[j.clip];if(!n?.visible||!e)return;let t=Math.max(0,n.frame/5),i=e.box[Math.min(e.box.length-1,t|0)],s=e.box[Math.min(e.box.length-1,(t|0)+1)]||i,r=t%1;if(!i)return;let o=(a,l)=>((i[a]+i[l])*(1-r)+(s[a]+s[l])*r)/2;return n.home.localToWorld(Y2.set(o(0,3),0,o(2,5))).setY(0)},Yh=innerWidth>innerHeight,Ps=Yh?Y0(["MAD DOG 2021"],7.4):Y0(["MAD DOG","2021"],2.7),Ln=-1;{let n=1.5*Math.PI/180;Ps.position.set(Math.sin(n)*5.7,Yh?.97:1.05,-Math.cos(n)*5.7),Ps.rotation.y=-n,Nn.add(Ps)}function J2(){ze="play",j.beat="intro",j.t=0,j.d={who:"mad"},j.clip=null,j.live=!1,j.part=0,_i=null,br=[],zi=null,Ln=0,hn("");for(let n of yr(0))Jo(n)}function $2(){At={first:Math.random()<.5?"c1":"c2",fourth:Math.random()<.5?"l1":"l2",cheat:!1},At.second=At.first==="c1"?"b1":"b2";let n=new URLSearchParams(location.search).get("at");ki=1,Mt=6,gi=0,Gi=null;for(let e of[...Ds])ll(e);Ds=[],Os.shut(),Ln=-1,n?.startsWith("c")&&(At.first=n,At.second=n==="c1"?"b1":"b2"),n?.startsWith("l")&&(At.fourth=n),n?.startsWith("b")&&n!=="bad"&&(At.second=n),mr[n]||n==="bad"?Ns(n):J2()}function K2(){ze="dead",j.dead=0,rn.boom(Us(ta(xn()))),gt("#veil").classList.add("on"),un=!1,hn("YOU\u2019RE DEAD")}function j2(){ze="play",ki++,rn.coin(),gi=0,gt("#veil").classList.remove("on"),At.cheat=Gi.cheat,Mt=6;let n=Gi;Ns(n.beat,n.from),n.beat==="ddraw"&&(j.t=0)}function Q2(){ze="end",j.beat="end",j.t=0,An="",hn(""),rn.coin(),Er()&&(hn("MAD DOG","Written, performed and built by Julian Rojas"),j.outro=`${ki===1?"One quarter":ki+" quarters"}${At.cheat?", and you cheated.":", and you never cheated."} Mad Dog McGee will return. Pull the trigger to play again.`),gt("#credits").hidden=!1,gt("#score").textContent=`You cleaned up the town with ${ki===1?"one quarter":ki+" quarters"}${At.cheat?", and you cheated":" and never cheated"}.`,document.pointerLockElement&&document.exitPointerLock()}function _l(){re.on||Mt>=6||un||ze!=="play"||(un=!0,Yo=.3,st.a=st.v=0)}var jn=new No,j0=new Yn,zh=new R,Q0=new xs;function e3(){let n=xn(),e=qh(n);if(!n?.visible||!e)return;let t=n.home.matrixWorld.clone().invert();Q0.copy(jn.ray).applyMatrix4(t);let i=.06+Xo[Is[j.clip]][0]*.009;return j0.min.set(e[0]-i,e[1]-i,e[2]-i),j0.max.set(e[3]+i,e[4]+i,e[5]+i),Q0.intersectBox(j0,zh)?zh.distanceTo(Q0.origin):void 0}function Zh(){if(performance.now()<_r||!window.ready)return;if(_r=performance.now()+400,ea||Jh(),ze==="title")return rn.bang(),_n.fire(),$2();if(ze==="end"){Er()&&j.t>3&&(gt("#credits").hidden=!0,Ar());return}if(ze==="dead"){j.dead>1.4?j2():_r=0;return}if(re.on){_r=0,re.sway=Math.random()<.5?.5:-.5,yt=Wi(),re.t=0;return}if(un&&(un=!1,!Mt)){_r=0;return}if(!Mt){rn.dry(),_n.dry(),hn(In,Oh());return}Mt--,rn.bang(),setTimeout(rn.cock,230),_n.fire(),tl=1,rt.vp+=5.5,rt.vy+=(Math.random()-.5)*5,Ko.position.copy(jn.ray.origin).addScaledVector(jn.ray.direction,.8),Ko.intensity=30,Mt||setTimeout(()=>{!Mt&&ze==="play"&&(yt=Oh())},350);let n=jn.intersectObjects(I2,!1)[0],e=e3(),t=e!==void 0&&(!n||n.distance>e-.5),i=j.d,s=j.t;if(!t&&n){let r=n.object.userData.bottle;r?.visible?(r.visible=!1,K0(n.point,r.material.color,14,3),rn.glass(Us(n.point)),setTimeout(()=>r.visible=!0,25e3)):r||K0(n.point,n.object.name==="dirt"?"#e7b583":"#c99a66",7,1.6)}if(!(_i||!j.live)){if(i.early&&s>=i.early[0]&&s<i.early[1]){if(n?.object.userData.bottle&&!t)return;At.cheat=!0,j.fast=t,Ns(t?i.early[2]:i.early[3]),In||(hn(t?"CHEAT!":"MISSED!",t?"You fired before the draw":""),j.signed=2.6);return}if(t&&i.hit&&s>=i.hit[0]&&s<i.hit[1]){K0(jn.ray.at(e,new R),"#fff1cf",8,1.8);let r=!i.down&&!i.sign,o=re.clock||s-i.hit[0];Ns(i.hit[2]),r&&(hn(["NICE SHOT","GOT HIM","YEEHAW"][Math.random()*3|0],`${Math.max(.01,o).toFixed(2)} seconds`),j.signed=2)}}}function Jh(){ea=!0,Qe=new(window.AudioContext||window.webkitAudioContext);for(let n of[...Tr,...Object.values(Lt).map(e=>e.video)])n&&(kh(n),n.muted=!1,n.src?n.play().then(()=>{n!==xn()?.video&&(n.pause(),n.currentTime=0)}).catch(()=>{}):n.play().catch(()=>{}));F2(),U2()}var Ls=vt.domElement,jo=(n,e)=>{let t=.0023*(1-Hi*.6);Bt-=n*t,Tt=Math.max(-1.2,Math.min(1.2,Tt-e*t))},Fs=()=>document.pointerLockElement===Ls,$h=()=>{jn.ray.origin.copy(it.position),jn.ray.direction.copy(Xh(rt.y,rt.p+st.a)),Zh()},Qo=(n,e,t)=>{t&&ze==="play"&&!re.on?Object.assign(Jt,{on:!0,x:n,y:e,t:0,shot:!1}):$h()};addEventListener("mousemove",n=>{re.on?(re.free&&jo(n.movementX,0),pl(n.movementX,n.movementY)):Fs()?jo(n.movementX,n.movementY):Dn&&Vi.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2)});var t3=!1;Ls.addEventListener("pointerdown",n=>{if(n.pointerType==="touch"){en={id:n.pointerId,x:n.clientX,y:n.clientY,d:0,t:performance.now()};return}if(n.button===2){xi=1;return}if(!n.button){if(!Fs()&&!Dn&&ze!=="end"){let e=Ls.requestPointerLock?.();if(!e&&!Ls.requestPointerLock&&(Dn=!0),e?.catch?.(()=>{Dn=!0}),ze!=="title"){t3=!0;return}}Dn&&!Fs()?Qo(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2):Qo(0,0)}});document.addEventListener("pointerlockerror",()=>{Dn=!0});addEventListener("contextmenu",n=>{n.target===Ls&&n.preventDefault()});var en=null,xi=0;addEventListener("pointerup",n=>{n.button===2&&(xi=0),en?.id===n.pointerId&&(en.d<12&&performance.now()-en.t<400&&Qo(en.x/innerWidth*2-1,1-en.y/innerHeight*2,!0),en=null)});addEventListener("pointermove",n=>{if(en?.id!==n.pointerId)return;let e=n.clientX-en.x,t=n.clientY-en.y;en.d+=Math.hypot(e,t),en.x=n.clientX,en.y=n.clientY,re.on?(re.free&&jo(-e*2.4,0),pl(e*1.5,t*1.5)):jo(-e*2.4,-t*2.4)});addEventListener("pointercancel",()=>en=null);addEventListener("keydown",n=>{n.target?.closest?.("a,button")&&n.key!=="r"||n.ctrlKey||n.metaKey||(pi[n.key]=!0,!n.repeat&&((n.key==="r"||n.key==="R")&&_l(),(n.key==="h"||n.key==="H")&&fl(),(n.key==="q"||n.key==="Q")&&sa(16),(n.key==="m"||n.key==="M")&&(el=!el),(n.key===" "||n.key==="Enter")&&(n.preventDefault(),re.on?re.auto=!0:Qo(0,0)),n.key==="Shift"&&(xi=1),n.key.startsWith("Arrow")&&n.preventDefault()))});addEventListener("keyup",n=>{pi[n.key]=!1,n.key==="Shift"&&(xi=0)});var wt={on:!1,y:null,p:0,q:new mn,e:new vs,f:new R},n3=new mn(-Math.SQRT1_2,0,0,Math.SQRT1_2),i3=new R(0,0,1),s3=new mn,Hh=n=>{if(!wt.on||n.alpha===null)return;wt.e.set(Rs(n.beta),Rs(n.alpha),-Rs(n.gamma),"YXZ"),wt.q.setFromEuler(wt.e).multiply(n3).multiply(s3.setFromAxisAngle(i3,-Rs(screen.orientation?.angle||0))),wt.f.set(0,0,-1).applyQuaternion(wt.q);let e=Math.atan2(-wt.f.x,-wt.f.z),t=Math.asin(Math.max(-1,Math.min(1,wt.f.y)));if(wt.y!==null){let i=Sr(e-wt.y),s=t-wt.p;re.on?(re.free&&(Bt+=i),pl(-i*200,-s*420)):ze==="play"&&(Bt+=i,Tt=Math.max(-1.2,Math.min(1.2,Tt+s)))}wt.y=e,wt.p=t};gt("#tilt").hidden=!window.DeviceOrientationEvent;gt("#tilt").onclick=async()=>{if(wt.on)removeEventListener("deviceorientation",Hh);else{try{if(DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=="granted")return}catch{return}addEventListener("deviceorientation",Hh),wt.y=null}wt.on=!wt.on,gt("#tilt").textContent=wt.on?"Tilt: on":"Tilt to aim",re.on&&(yt=Wi())};Ls.addEventListener("wheel",n=>{if(n.ctrlKey)return;n.preventDefault();let e=n.deltaMode?n.deltaY*33:n.deltaY;sa(-Math.max(-1,Math.min(1,e/100))*9)},{passive:!1});gt("#holster").onclick=fl;gt("#spin").onclick=()=>sa(18);gt("#reload").onclick=_l;gt("#zoom").onclick=()=>xi=xi?0:1;gt("#replay").onclick=()=>{gt("#credits").hidden=!0,Ar()};var cn=new R;$t.guns=[0,1].map(n=>{let e=vt.xr.getController(n),t=As();t.root.visible=!1,t.root.position.set(0,-.035,.02),e.add(t.root),e.g=t,$t.add(e),e.addEventListener("connected",s=>{e.src=s.data,(!$t.guns.some(r=>r!==e&&r.g.root.visible)||s.data.handedness==="right")&&sl(e)}),e.addEventListener("disconnected",()=>{t.root.visible=!1,e.src=null});let i=()=>re.on?(e.getWorldPosition(cn).distanceTo(Un.root.getWorldPosition(mi))<.32?(ml(e),e.src?.gamepad?.hapticActuators?.[0]?.pulse?.(1,60)):yt=Wi(),!0):!1;return e.addEventListener("selectstart",()=>{if(ze==="play"&&i())return;sl(e),e.updateWorldMatrix(!0,!1),jn.ray.origin.setFromMatrixPosition(e.matrixWorld),jn.ray.direction.set(0,Math.sin(st.a),-Math.cos(st.a)).transformDirection(e.matrixWorld);let s=Mt,r=ze==="title";Zh(),(Mt<s||r)&&t.fire(),e.src?.gamepad?.hapticActuators?.[0]?.pulse?.(.8,80)}),e.addEventListener("squeezestart",()=>{if(ze==="play"){if(i())return;if(e===$t.last&&e.getWorldPosition(cn).distanceTo(Un.root.getWorldPosition(mi))<.24)return fl()}_l()}),e});var Un=As();Un.hand.visible=!1;Un.root.visible=!1;Un.root.rotation.order="YXZ";$t.add(Un.root);function sl(n){if($t.last=n,!re.on)for(let e of $t.guns)e.g.root.visible=e===n}var Xi=new Be(new wn(.4,12,8),new Et({color:"#a3200f",transparent:!0,opacity:0,side:mt,depthTest:!1,fog:!1}));Xi.renderOrder=8;Xi.visible=!1;it.add(Xi);vt.xr.setFoveation?.(1);vt.xr.addEventListener("sessionstart",()=>{ea||Jh(),document.pointerLockElement&&document.exitPointerLock(),$0.shadow.mapSize.set(1024,1024),$0.shadow.map?.dispose(),$0.shadow.map=null,Bt=Tt=0,ze==="title"&&window.ready&&Ar()});vt.xr.addEventListener("sessionend",()=>{it.position.set(0,rl,0),Xi.visible=!1,xl(),ze==="title"&&window.ready&&Ar()});Nn.add(new Ui("#fff","#a66",.001));var xl=()=>{it.aspect=ul.aspect=innerWidth/innerHeight,vt.setSize(innerWidth,innerHeight)};addEventListener("resize",xl);xl();function Ar(){ze="title",j.beat="title",j.clip=null,An="";for(let n of Object.keys(Lt))cl(n)>0&&ll(n);Ds=[],Bt=Tt=0,gi=0,j.part=0,Os.shut(),Ln=-1,Gh(0),hn("",wr("Click to start","Tap to start","Pull the trigger to start"))}var r3=new Uo;function o3(n){if(j.beat==="intro"&&(j.t+=n)>=q0&&Ns("mhello"),Ln>=0&&Ln<X0+1?(Ln+=n,j.live||(Ln=Math.min(Ln,q0+.1)),Ps.set(Ln)):Ps.visible=!1,ze==="play"||ze==="dead"){let e=xn(),t=j.d,i=e?.video;if(j.live&&!_i&&i){let o=j.swapped?t.then[0]:0,a=o+(t.hold&&j.resumed?t.hold[1]-t.hold[0]:0)+i.currentTime;t.hold&&!j.resumed&&!j.paused&&i.currentTime>=t.hold[0]&&(i.pause(),j.paused=!0,j.t=t.hold[0]),j.t=j.paused||i.ended?j.t+n:Math.max(j.t,a),j.paused&&j.t>=t.hold[1]&&(j.paused=!1,j.resumed=!0,i.play().catch(()=>{})),ze==="play"&&(t.then&&!j.swapped&&j.t>=t.then[0]&&(j.swapped=!0,gl(t.then[1])),t.die&&j.t>=t.die?K2():t.next&&j.t>=t.next[0]&&Ns(t.next[1]))}for(;br.length&&j.t>=br[0][0]&&j.live;)B2(br.shift()[1],e);j.signed&&(j.signed-=n)<=0&&ze==="play"&&(j.signed=0,hn("")),!In&&j.d.hit&&!j.d.down&&(j.d.early||j.beat==="sdraw")&&j.t>=j.d.hit[0]&&ze==="play"&&hn("DRAW!");let s=J0[j.clip],r=s&&i?s.find(o=>i.currentTime>=o[0]&&i.currentTime<o[1])?.[2]:"";An=zi&&j.t<zi[0]+zi[1]?zi[2]:r||(_i?"Loading\u2026":"")}ze==="end"&&(j.t+=n,An=Er()?j.outro:""),ze==="dead"&&(j.dead+=n,gi=Math.min(1,gi+n*1.7),j.dead>1.4&&(yt=wr("Shoot to put in another quarter","Tap to put in another quarter","Pull the trigger to put in another quarter")),j.dead>.4&&gt("#veil").classList.remove("on")),un&&(Yo-=n,Yo<=0&&(Mt++,rn.shell(),_n.insert(),$t.guns.forEach(e=>e.g.insert()),Yo=.42,yt="",Mt>=6&&(un=!1,rn.cock())))}vt.setAnimationLoop(()=>{let n=Math.min(r3.getDelta(),.1);o3(n),H2(n),k2(n),z2(),O2(),j.d&&xn()&&xn().home.updateMatrixWorld(),Os.update(n,Z2(),j.live&&(ze==="play"||ze==="dead"));let e=re.on&&!re.free?0:n*1.6;if((pi.ArrowLeft||pi.a)&&(Bt+=e),(pi.ArrowRight||pi.d)&&(Bt-=e),pi.ArrowUp&&(Tt=Math.min(1.2,Tt+e)),pi.ArrowDown&&(Tt=Math.max(-1.2,Tt-e)),Dn&&!Fs()&&!en&&!ol&&(!re.on||re.free)&&ze==="play"){let s=Math.max(0,Math.abs(Vi.x)-.45)/.55;Bt-=Math.sign(Vi.x)*s*s*n*3.2;let r=Math.max(0,Math.abs(Vi.y)-.6)/.4;Tt=Math.max(-1,Math.min(1,Tt+Math.sign(Vi.y)*r*r*n*1.2))}Hi+=(xi-Hi)*(1-Math.exp(-n*14)),tl*=Math.exp(-n*12);let t=vt.xr.isPresenting,i=gi*gi*(3-2*gi)*(vr?.15:1);if(t)it.getWorldDirection(cn),cn.y=0,cn.normalize(),Bi.position.copy(it.getWorldPosition(new R)).addScaledVector(cn,2.4),Bi.position.y+=.35,Bi.lookAt(it.getWorldPosition(new R));else{it.fov=(it.aspect<1?72:60)*(1-Hi*.58),it.updateProjectionMatrix(),re.view+=((re.on?1:0)-re.view)*(1-Math.exp(-n*(re.on?9:26)));let s=re.view,r=Math.sin(Bt),o=Math.cos(Bt);it.position.set(o*.16*s+r*.3*s,rl-i*1.25-.66*s,-r*.16*s+o*.3*s),it.rotation.set(Tt+(vr?0:tl*.02)+i*.25,Bt,i*1.1-.035*s),it.updateMatrixWorld(),G2(n)}if(Bi.visible=t&&!!(In||yt||An),Xi.material.opacity=ze==="dead"?Math.max(0,.75-j.dead*.5):0,Xi.visible=t&&Xi.material.opacity>0,Qe){let s=Qe.listener,r=it.getWorldPosition(cn),o=it.getWorldDirection(new R);s.positionX?(s.positionX.value=r.x,s.positionY.value=r.y,s.positionZ.value=r.z,s.forwardX.value=o.x,s.forwardY.value=o.y,s.forwardZ.value=o.z):(s.setPosition(r.x,r.y,r.z),s.setOrientation(o.x,o.y,o.z,0,1,0))}Ko.intensity*=Math.exp(-n*22);for(let s of il)s.visible&&(s.life-=n,s.v.y-=n*5,s.position.addScaledVector(s.v,n),s.rotation.x+=n*9,s.scale.setScalar(Math.max(.01,s.life*1.6)),s.life<=0&&(s.visible=!1));if(_n.update(n,Mt,un),$t.guns.forEach(s=>s.g.update(n,Mt,un)),[...Wh.children].forEach((s,r)=>s.className=r<Mt?"full":""),document.body.dataset.state=ze,document.body.classList.toggle("free",Dn&&!Fs()),!t){cn.copy(it.position).addScaledVector(Xh(rt.y,rt.p+st.a),12).project(it);let s=cn.z<1&&!re.on;gt("#cross").style.opacity=s?"":0,s&&(gt("#cross").style.transform=`translate(${cn.x*innerWidth/2}px,${-cn.y*innerHeight/2}px)`)}if(t){Un.root.visible=re.on;let s=$t.last?.src?.gamepad?.axes?.[3]||0;Math.abs(s)>.5&&sa(-s*n*55);{let r=$t.last?.src?.handedness==="left"?-1:1,o=Math.atan2(-it.getWorldDirection(cn).x,-cn.z);Un.root.position.set(it.position.x+Math.cos(o)*.24*r,Math.max(.5,it.position.y-.7),it.position.z-Math.sin(o)*.24*r),Un.root.rotation.set(-Math.PI/2,o,0),Un.update(n,Mt,!1)}}else{let s=Math.max(-1.1,Math.min(1.1,Sr(rt.y-Bt))),r=Math.max(-1.4,Math.min(1.1,rt.p-Tt)),o=it.aspect<1,a=ze!=="end"&&ze!=="dead",l=re.view>.5;_n.root.rotation.set(.04+r,.2+s,vr?0:Math.max(-.7,Math.min(.7,rt.vy*.05))),_n.root.position.set((o?.08:.2)-s*.75,-.17-Hi*.03+r*.6+Math.sin(performance.now()/900)*.002,-.86+Math.abs(s)*.2),_n.root.visible=Zo.visible=a&&!l,xr.root.visible=a&&l,Zo.visible&&Zo.follow(n,_n.root,o),l&&(xr.root.position.x=o?.07:-.02,xr.root.scale.setScalar(o?.8:1),xr.update(n,re.slide,re.sway,Mr(),Mt))}vt.clear(),vt.render(Nn,it),t||(vt.clearDepth(),vt.render(ia,ul))});Object.assign(window,{cast:Lt,look:(n,e=0)=>{Bt=n,Tt=e},renderer:vt,hip:re,twirl:st,barrel:rt,hinge:Os,letters:Ps,facts:()=>({titleT:Ln,doors:Os.leaves.map(n=>n.key+":"+(n.a*57.3|0)).join(" "),tune:Cs?.gain.value,state:ze,ammo:Mt,loading:un,quarters:ki,run:At,waiting:_i,free:Dn,bodies:Ds,chest:xn()&&ta(xn()).toArray(),clip:j.clip,t:j.t,beat:j.beat,big:In,small:yt,line:An})});Ar();hn("MAD DOG 2021","Loading\u2026");Lt.mhello.ready.then(()=>{window.ready=!0,hn("",wr("Click to start","Tap to start","Pull the trigger to start"))});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
