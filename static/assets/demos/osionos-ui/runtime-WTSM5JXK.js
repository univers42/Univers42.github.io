import"./chunk-SQE76S5B.js";function z(l,g,{omega:t,zeta:w},b){let i=l.x-g;if(w>.9995){let E=l.v+t*i,S=Math.exp(-t*b);l.x=g+(i+E*b)*S,l.v=(l.v-t*E*b)*S}else{let E=t*Math.sqrt(1-w*w),S=(l.v+w*t*i)/E,y=Math.exp(-w*t*b),C=Math.cos(E*b),M=Math.sin(E*b),v=(i*C+S*M)*y;l.x=g+v,l.v=y*E*(S*C-i*M)-w*t*v}let c=Math.max(1,Math.abs(g)),T=Math.abs(l.x-g)<5e-4*c&&Math.abs(l.v)<.005*c;return T&&(l.x=g,l.v=0),!T}var x={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},X=new WeakSet;var Y={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function K(l){let g=l.replace("#",""),t=parseInt(g.length===3?g.replace(/./g,"$&$&"):g.slice(0,6),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}var te=8,ae=2.27;function se(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var ne=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),re=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,ie=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
  vec2 uSize;
  float uUnit;
  vec2 uCenter;
  vec2 uStretch;
  vec2 uHalf;
  float uRadius;
  float uBevel;
  float uRefract;
  vec2 uShift;
  float uMag;
  float uDisp;
  float uBlurC;
  float uBlurE;
  float uBlurShift;
  vec3 uSurface;
  float uTopRefl;
  vec3 uFrostCenter;
  vec3 uFrostEdge;
  float uFrost;
  float uInner;
  vec2 uLightDir;
  float uLightMix;
  float uDevicePx;
  float uRim;
  float uCaustic;
  vec4 uLight;
  float uLensOn;
  float uFgHide;
  float uShSoft;
  float uShOff;
  float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfSlope;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
  px = ( vec2( vUv.x, ( 1.0 - vUv.y ) ) * uSize );
  p = ( px / vec2( uUnit ) );
  st = vec2( vUv.x, vUv.y );
  stBack = st;
  baseTexel = texture( uBack, stBack );
  base = baseTexel;

  // The lens: this pixel from its centre, and how far outside its edge (negative inside)
  local = ( ( p - uCenter ) / uStretch );
  q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );

  // Surface normal from the bevel height field (0 at the rim, 1 across the flat middle)
  qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
  qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
  depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
  edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
  qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  // On the diagonal of a box's flat middle a step to either side leaves the distance as it was:
  // the slope is ( 0, 0 ), and normalize() of that is not a number, which some GPUs draw as a
  // stray pixel. There the glass is flat, so it faces nowhere. Every other pixel is as it was.
  sdfSlope = vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) );
  sdfDir = ( dot( sdfSlope, sdfSlope ) > 0.0 ) ? normalize( sdfSlope ) : vec2( 0.0 );

  // Refraction with chromatic dispersion; the layers are read where nothing was drawn as the
  // surface the control sits on
  refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
  origin = ( uCenter + uShift );
  magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
  atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
  uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  disp = ( uDisp * 0.35 );
  atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
  uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stR = uvR;
  lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
  texelR = textureLod( uBack, stR, lod );
  uvGreen = uvG;
  stG = uvGreen;
  texelG = textureLod( uBack, stG, lod );
  atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
  uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stB = uvB;
  texelB = textureLod( uBack, stB, lod );
  glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );

  // Top reflection
  nx = ( local.x / uHalf.x );
  glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );

  // Frosted resting state
  glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );

  // Inner shading
  up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
  left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
  right = clamp( sdfDir.x, 0.0, 1.0 );
  down = clamp( sdfDir.y, 0.0, 1.0 );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( abs( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );

  // Rim light + fresnel. With a pointer on the page the rim faces the cursor instead: a bright
  // lit side and a faint cool bounce on the far side, so the highlight drifts a little as the
  // cursor moves. Only lean the fixed studio lighting toward the cursor (0.4): a full swing
  // reads as fake.
  lightCos = dot( sdfDir, uLightDir );
  facing = clamp( lightCos, 0.0, 1.0 );
  rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
  away = clamp( ( - lightCos ), 0.0, 1.0 );
  lean = ( uLightMix * 0.4 );
  rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
  rimW = max( ( uDevicePx * 1.1 ), 1.0 );
  glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( abs( ( local.y / 30.0 ) ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );

  // Caustic
  glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );

  // Pointer light (LIGHT in engine.ts): white laid over the glass, strongest under the
  // pointer and falling off evenly to nothing at its radius.
  glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );

  // The edge of the lens, one pixel soft
  aa = max( fwidth( dist ), 0.0001 );
  mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );

  // Foreground layer on top (optionally hidden inside the clear lens)
  stFg = vec2( vUv.x, vUv.y );
  stFront = stFg;
  fgTexel = texture( uFront, stFront );
  fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );

  // Glass drop shadow (tight + ambient), kept close to the glass and faded at the canvas border
  qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
  qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
  keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );

  // Outside the lens the backdrop under its shadow, inside it the glass, and the foreground over both
  col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
  outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`,$=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function j(){let l=document.createElement("canvas");return l.width=2,l.height=2,l}function Q(l){let g=l.closest("[data-theme]")?.getAttribute("data-theme");return g?g==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function k(l,g){let[t,w,b]=K(g);l[0]=t,l[1]=w,l[2]=b}async function oe(){let l=document.createElement("canvas"),g=l.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!g)throw new Error("WebGL2 is not available");let t=g,w=0,b=0,i,c=new Float32Array(0),T=!1;function E(){let e=(d,f)=>{let s=t.createShader(d);return t.shaderSource(s,f),t.compileShader(s),s},a=e(t.VERTEX_SHADER,re),o=e(t.FRAGMENT_SHADER,ie),n=t.createProgram();if(t.attachShader(n,a),t.attachShader(n,o),t.bindAttribLocation(n,0,"aPos"),t.bindAttribLocation(n,1,"aUv"),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS)){if(t.isContextLost())return!1;for(let d of[a,o])t.getShaderParameter(d,t.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",t.getShaderInfoLog(d));throw new Error("The glass shader did not link")}t.useProgram(n),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,ne,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,2,t.FLOAT,!1,16,8);let u=t.getUniformBlockIndex(n,"Lens");t.uniformBlockBinding(n,u,0);let h=t.getActiveUniforms(n,t.getUniformIndices(n,[...$]),t.UNIFORM_OFFSET);return i=Object.fromEntries($.map((d,f)=>[d,h[f]/4])),c=new Float32Array(t.getActiveUniformBlockParameter(n,u,t.UNIFORM_BLOCK_DATA_SIZE)/4),t.bindBufferBase(t.UNIFORM_BUFFER,0,t.createBuffer()),t.bufferData(t.UNIFORM_BUFFER,c.byteLength,t.DYNAMIC_DRAW),t.uniform1i(t.getUniformLocation(n,"uBack"),0),t.uniform1i(t.getUniformLocation(n,"uFront"),1),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),!0}T=E();function S(e,a,o,n){return t.activeTexture(t.TEXTURE0+a),e?t.bindTexture(t.TEXTURE_2D,e):(e=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,o),n&&t.generateMipmap(t.TEXTURE_2D),e}let y=new Set,C=window.matchMedia("(prefers-reduced-motion: reduce)"),M=0,v=()=>{M||(M=requestAnimationFrame(q))};l.addEventListener("webglcontextlost",e=>{e.preventDefault(),T=!1;for(let a of y)a.ctx.clearRect(0,0,a.devW,a.devH),a.spec().onPainted?.(!1)}),l.addEventListener("webglcontextrestored",()=>{for(let e of y)e.bgTex=e.fgTex=null,e.dirty=!0;w=l.width,b=l.height,T=E(),v()});let A=new IntersectionObserver(e=>{for(let a of e)for(let o of y)o.canvas===a.target&&(o.visible=a.isIntersecting,o.visible&&(o.dirty=!0));v()}),G=()=>{y.forEach(e=>e.dirty=!0),v()};new MutationObserver(G).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(G).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function P(e,a){let o=Math.min(window.devicePixelRatio||1,2),n=Math.max(2,Math.round(a.width*o)),u=Math.max(2,Math.round(a.height*o));if(!(n===e.devW&&u===e.devH&&o===e.dpr)){e.devW=n,e.devH=u,e.dpr=o,e.canvas.width=n,e.canvas.height=u;for(let h of[e.bgCanvas,e.fgCanvas])h.width=n,h.height=u;e.spec().onPainted?.(!1)}}let m={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",e=>{m.x=e.clientX,m.y=e.clientY,m.active=!0,m.moved=!0,v()},{passive:!0}),window.addEventListener("scroll",()=>{m.moved=!0,v()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{m.active=!1,m.moved=!0,v()});for(let e of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(e,v,{passive:!0,capture:!0});let p={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",e=>{!x.on||e.pointerId!==p.id||(p.x=e.clientX,p.y=e.clientY,p.over=e.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!x.on||e.button!==0||X.has(e)||(p.x=e.clientX,p.y=e.clientY,p.over=e.target,p.id=e.pointerId)},{passive:!0,capture:!0});let _=e=>{if(e.pointerId===p.id){p.id=-1;for(let a of y)a.light.press=!1}};window.addEventListener("pointerup",_,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_,{passive:!0,capture:!0});let O=e=>{if(e.key!==" "&&e.key!=="Enter")return;let a=e.type==="keydown";if(a&&(!x.on||e.repeat))return;let o=document.activeElement;for(let n of y){let u=n.canvas.parentElement,h=a&&!!o&&!!u&&(u.contains(o)||o.contains(u));h&&!n.light.key&&!n.light.press&&(n.light.x=n.light.y=0),n.light.key=h}v()};window.addEventListener("keydown",O,!0),window.addEventListener("keyup",O,!0),window.addEventListener("focusout",()=>{for(let e of y)e.light.key=!1;v()},!0);function J(e,a,o,n){let u=e.light,h=e.u.light;if(!x.on&&u.glow.x===0&&h[3]===0)return{changed:!1,moving:!1};if(x.on&&e.lensHx>0&&p.id!==-1&&!u.press){let L=e.canvas.getBoundingClientRect(),V=L.left+e.lensX*a.unit,W=L.top+e.lensY*a.unit,U=e.canvas.parentElement;Math.abs(p.x-V)<=e.lensHx*a.unit&&Math.abs(p.y-W)<=e.lensHy*a.unit&&U&&p.over instanceof Node&&U.contains(p.over)&&!U.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(u.press=!0,u.x=p.x-V,u.y=p.y-W)}let d=u.press||u.key,f=x.on&&d?x.press:0,s=!1;n?(u.glow.x=f,u.glow.v=0):s=z(u.glow,f,d?{omega:2*Math.PI/Math.max(x.rise,.01),zeta:Math.min(1,Math.max(.05,1-x.riseBounce))}:{omega:2*Math.PI/Math.max(x.fade,.01),zeta:1},o);let r=Math.min(1,Math.max(0,u.glow.x)),R=Q(e.canvas)==="dark"?x.strengthDark:x.strength,H=Math.min(Math.max(x.sizeMin,x.sizeMax),Math.max(x.sizeMin,x.size*2*Math.max(e.lensHx,e.lensHy)*a.unit)),D=r>0?[u.x/a.unit,u.y/a.unit,H/a.unit,r*Math.min(1,Math.max(0,R))]:[0,0,1,0],N=D[0]!==h[0]||D[1]!==h[1]||D[2]!==h[2]||D[3]!==h[3];if(N)for(let L=0;L<4;L++)h[L]=D[L];return{changed:N,moving:s}}function I(e,a){let o=e.canvas.getBoundingClientRect(),n=m.x-(o.left+e.lensX*a.unit),u=m.y-(o.top+e.lensY*a.unit),d=Math.hypot(n,u)>.5?Math.round(Math.atan2(u,n)*(360/Math.PI)):e.aim,f=a.cursorLight?m.mix:0,s=f===e.u.lightMix&&(f===0||d===e.aim);return d!==e.aim&&(e.aim=d,e.u.lightDir[0]=Math.cos(d*Math.PI/360),e.u.lightDir[1]=Math.sin(d*Math.PI/360)),e.u.lightMix=f,!s}function F(e){if(!T||!e.bgTex||!e.fgTex){e.spec().onPainted?.(!1);return}(w<e.devW||b<e.devH)&&(w=l.width=Math.max(w,e.devW),b=l.height=Math.max(b,e.devH)),t.viewport(0,b-e.devH,e.devW,e.devH),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e.bgTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,e.fgTex);let a=e.u;c.set(a.size,i.uSize),c[i.uUnit]=a.unit,c[i.uDevicePx]=a.devicePx,c[i.uBlurShift]=a.blurShift,c.set(a.center,i.uCenter),c.set(a.half,i.uHalf),c[i.uRadius]=a.radius,c[i.uBevel]=a.bevel,c[i.uRefract]=a.refract,c[i.uMag]=a.mag,c[i.uDisp]=a.disp,c[i.uBlurC]=a.blurC,c[i.uBlurE]=a.blurE,c[i.uFrost]=a.frost,c[i.uRim]=a.rim,c[i.uCaustic]=a.caustic,c[i.uInner]=a.inner,c[i.uTopRefl]=a.topRefl,c[i.uShOp]=a.shOp,c[i.uShSoft]=a.shSoft,c[i.uShOff]=a.shOff,c.set(a.stretch,i.uStretch),c.set(a.shift,i.uShift),c.set(a.frostCenter,i.uFrostCenter),c.set(a.frostEdge,i.uFrostEdge),c.set(a.surface,i.uSurface),c[i.uLensOn]=a.lensOn,c.set(a.lightDir,i.uLightDir),c[i.uLightMix]=a.lightMix,c.set(a.light,i.uLight),c[i.uFgHide]=a.fgHide,t.bufferSubData(t.UNIFORM_BUFFER,0,c),t.drawArrays(t.TRIANGLES,0,6),e.ctx.clearRect(0,0,e.devW,e.devH),e.ctx.drawImage(l,0,0,e.devW,e.devH,0,0,e.devW,e.devH),e.spec().onPainted?.(!0)}function ee(e,a){let o=performance.now(),n=e.spec();P(e,n);let u=Q(e.canvas),h=Y[u],d=e.bgCanvas.getContext("2d"),f=e.fgCanvas.getContext("2d");for(let R of[d,f])R.setTransform(1,0,0,1,0,0),R.clearRect(0,0,e.devW,e.devH),R.setTransform(e.dpr,0,0,e.dpr,0,0);let s=n.draw(d,f,h,u);T&&(e.bgTex=S(e.bgTex,0,e.bgCanvas,!0),e.fgTex=S(e.fgTex,1,e.fgCanvas,!1));let r=e.u;r.size[0]=e.devW,r.size[1]=e.devH,r.unit=n.unit*e.dpr,r.devicePx=1/(n.unit*e.dpr),r.blurShift=Math.log2(Math.max(n.unit*e.dpr/ae,.001)),r.center[0]=s.x,r.center[1]=s.y,r.half[0]=Math.max(s.hx,.5),r.half[1]=Math.max(s.hy,.5),r.radius=Math.max(0,Math.min(s.radius,Math.min(s.hx,s.hy)-.5)),r.bevel=Math.max(s.bevel,1),r.refract=s.refract,r.mag=s.mag,r.disp=s.disp,r.blurC=s.blurCenter,r.blurE=s.blurEdge,r.frost=s.frost,r.rim=s.rim,r.caustic=s.caustic,r.inner=s.inner,r.topRefl=s.topRefl,r.shOp=s.shadowOpacity,r.shSoft=s.shadowSoftness,r.shOff=s.shadowOffset,r.stretch[0]=s.stretchX,r.stretch[1]=s.stretchY,r.shift[0]=s.shiftX,r.shift[1]=0,k(r.frostCenter,s.frostCenter??h.frostCenter),k(r.frostEdge,s.frostEdge??h.frostEdge),(a||!e.surface)&&(e.surface=getComputedStyle(e.canvas).getPropertyValue("--glass-surface").trim()||h.surface),k(r.surface,e.surface.startsWith("#")?e.surface:h.surface),r.lensOn=s.visible===!1?0:1,r.fgHide=n.fgUnderLens??0,e.lensX=s.x,e.lensY=s.y,e.lensHx=s.visible===!1?0:s.hx*s.stretchX,e.lensHy=s.visible===!1?0:s.hy*s.stretchY,I(e,n),F(e),e.renders++,e.renderMs+=performance.now()-o}let B=0;function q(e){M=0;let a=performance.now(),o=B?Math.min((e-B)/1e3,1/30):1/60;B=e;let n=m.active?1:0,u=m.mix;m.mix=C.matches?n:m.mix+(n-m.mix)*Math.min(1,o*6),Math.abs(m.mix-n)<.002&&(m.mix=n);let h=m.moved||m.mix!==u;m.moved=!1;let d=m.mix!==n;for(let f of y){let s=f.spec(),r=s.step?.(o,C.matches)??!1;if(r&&(d=!0),!f.visible)continue;let R=J(f,s,o,C.matches);if(R.moving&&(d=!0),!r&&f.dirty&&performance.now()-a>te){d=!0;continue}if(r||f.dirty||s.alwaysRender){let H=f.dirty;f.dirty=!1,ee(f,H),s.alwaysRender&&(d=!0)}else if(h&&f.devW>0){let H=f.spec();(H.cursorLight&&I(f,H)||R.changed)&&F(f)}else R.changed&&f.devW>0&&F(f)}d?M=requestAnimationFrame(q):B=0}return v(),{async createView(e,a){let o={canvas:e,ctx:e.getContext("2d",{willReadFrequently:!1}),spec:a,bgCanvas:j(),fgCanvas:j(),bgTex:null,fgTex:null,u:se(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return y.add(o),A.observe(e),P(o,a()),v(),{invalidate:()=>{o.dirty=!0,v()},stats:()=>({renders:o.renders,ms:o.renderMs}),dispose:()=>{y.delete(o),A.unobserve(e),t.deleteTexture(o.bgTex),t.deleteTexture(o.fgTex)}}}}}var Z=null;function he(){return Z??=oe(),Z}export{he as getGlassRuntime};
