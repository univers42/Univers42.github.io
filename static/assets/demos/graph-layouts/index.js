var oo=["None","InvalidHandle","AllocFailed","FreeRefused","IngestInvalid","UnknownLayoutId","ParamsMustBeEmpty","HandlesExhausted","LayoutFailed","TamperedGeometry","NoGeometryYet","BuildSourceInvalid","IndexOutOfRange","PostFailed","ContractInvalid","InvalidSession","SessionParamsInvalid","SessionRefused","AnalysisFailed","IngestTooLarge","ParamOutOfRange","ParamsMalformed","ParamsNotAccepted","ColumnsInvalid"];function I(r){return oo[r]??`Unknown(${r})`}var B=class extends Error{name="GraphMotorError";code;codeName;constructor(e,t){super(e),this.code=t,this.codeName=t===void 0?void 0:I(t)}},fe=class extends B{name="BuildRefusedError"},Ne=class extends B{name="ContractRefusedError"},_e=class extends B{name="ColumnsRefusedError"},H=class extends B{name="RunRefusedError"},$=class extends B{name="InvalidHandleError"},pe=class extends B{name="PostRefusedError"},M=class extends B{name="AnalysisRefusedError"},xe=class extends B{name="TamperedGeometryError"},L=class extends B{name="AbiContractError"},Te=class extends B{name="AllocationFailedError"},De=class extends B{name="MotorTrapError";cause;constructor(e,t){super(`${e} trapped: ${String(t)}`),this.cause=t}},z=class extends B{name="WasmUnavailableError";reason;constructor(e,t){super(e),this.reason=t}},ue=class extends B{name="InvalidOptionsError"},te=class extends B{name="InvalidSessionError"},D=class extends B{name="ForceSessionRefusedError"},V=class extends B{name="GpuMeshRefusedError"};var so={memory:!0,gm_abi_version:!0,gm_alloc:!0,gm_free:!0,gm_layout_count:!0,gm_layout_id:!0,gm_layout_params:!0,gm_build:!0,gm_build_contract:!0,gm_build_columns:!0,gm_run:!0,gm_node_count:!0,gm_geometry_kind:!0,gm_edge_geometry_kind:!0,gm_dim:!0,gm_column_ptr:!0,gm_column_len:!0,gm_snapshot_json:!0,gm_snapshot_bytes:!0,gm_post_count:!0,gm_post_id:!0,gm_post_run:!0,gm_analysis_count:!0,gm_analysis_id:!0,gm_analysis_run:!0,gm_release:!0,gm_last_error:!0,gm_force_session_create:!0,gm_force_session_create_mesh:!0,gm_force_session_create_warm:!0,gm_force_session_set_params:!0,gm_force_session_params:!0,gm_force_session_tick:!0,gm_force_session_alpha:!0,gm_force_session_reheat:!0,gm_force_session_pin:!0,gm_force_session_unpin:!0,gm_force_session_unpin_all:!0,gm_force_session_column_ptr:!0,gm_force_session_column_len:!0,gm_force_session_velocity_ptr:!0,gm_force_session_velocity_len:!0,gm_force_session_edge_ptr:!0,gm_force_session_edge_len:!0,gm_force_session_release:!0,gm_graph_extend:!0,gm_graph_extend_columns:!0,gm_force_session_grow:!0},lt=2;function xr(r,e){let t=e===void 0?r.exports:{...r.exports,memory:e},n=Object.keys(so).filter(i=>!(i in t));if(n.length>0)throw new Error(`module lacks ${n.join(", ")}: it is older than this SDK; rebuild it`);let o=ao(t),s=o.gm_abi_version();if(s!==lt)throw new Error(`module speaks ABI version ${s}, this SDK speaks ${lt}: build both from one tree`);return o}var io=new Set(["memory","gm_force_session_alpha"]);function ao(r){let e={};for(let[t,n]of Object.entries(r)){let o=typeof n=="function"&&!io.has(t);e[t]=o?(...s)=>{let i=n(...s);return typeof i=="number"?i>>>0:i}:n}return e}var Fe=null,Oe=null,_r=null;function y(r){return r>>>0}function vr(){return globalThis.__GM_DISABLE_WASM__===!0}function ct(r){let e=WebAssembly.Module.imports(r);if(e.length>0)throw new Error(`module imports ${e.map(t=>`${t.module}.${t.name}`).join(", ")}`)}async function lo(r){if(typeof r=="string"||r instanceof URL){let e=await uo(r);if(e!==null)return ct(e.module),e.instance;let t=await fetch(r);return dt(await t.arrayBuffer())}return dt(r)}async function uo(r){if(typeof WebAssembly.instantiateStreaming!="function"||typeof fetch!="function")return null;try{let e=await WebAssembly.instantiateStreaming(fetch(r),{});return{instance:e.instance,module:e.module}}catch{return null}}async function dt(r){let e=await WebAssembly.compile(r);return ct(e),await WebAssembly.instantiate(e,{})}function co(r){return typeof r=="string"?r:r instanceof URL?r.href:r}function ut(r){return typeof r=="string"?`"${r}"`:`<${r.byteLength} bytes>`}async function mt(r){if(vr())throw new z("__GM_DISABLE_WASM__ is set: the motor will not load this session");if(_r!==null)throw new z("a previous load already failed this session; call resetForTests() to retry",_r);let e=co(r);if(Fe!==null){if(Oe===null||Object.is(Oe,e))return Fe;throw new z(`a different wasm module is already loaded this session: already loaded ${ut(Oe)}, asked for ${ut(e)}; call resetForTests() to load the new one`)}return Oe=e,Fe=lo(r).then(t=>xr(t)).catch(t=>{throw _r=t,Fe=null,console.error("graph-motor: wasm module failed to load; layout support is unavailable this session",t),new z("wasm module failed to load",t)}),Fe}var ft=4<<20,mo=1024,fo=65536,pt=2,po=5e3,yo=["gm_thread_block","gm_thread_count","gm_force_session_tick_threaded","__tls_size","__tls_align"];function go(r){let e=yo.filter(t=>!(t in r));if(e.length>0)throw new Error(`not the threads artifact: it lacks ${e.join(", ")}`);return r}function ho(r){let e=WebAssembly.Module.imports(r).map(t=>`${t.module}.${t.name}:${t.kind}`);if(e.length!==1||e[0]!=="env.memory:memory")throw new Error(`the threads artifact must import only env.memory, it imports ${e.join(", ")||"nothing"}`)}async function bo(r){if(typeof r=="string"||r instanceof URL){let e=await fetch(r);if(!e.ok)throw new Error(`${String(r)}: HTTP ${e.status}`);return WebAssembly.compile(await e.arrayBuffer())}return WebAssembly.compile(r)}function wo(r,e,t){if(Number(r.__tls_align.value)>16)throw new Error(`TLS alignment ${String(r.__tls_align.value)} exceeds gm_thread_block's 16`);let n=Math.max(Number(r.__tls_size.value),16),o=[];for(let s=0;s<t.helpers;s++){let i=r.gm_thread_block(ft)>>>0,a=r.gm_thread_block(n)>>>0;if(i===0||a===0)throw new Error("gm_thread_block refused a helper's stack or TLS");o.push({...e,stackTop:i+ft&-16,tls:a})}for(let s of o)t.spawn(s)}async function _o(r,e){for(let t=0;r.gm_thread_count()<e&&t<po;t+=pt)await new Promise(n=>setTimeout(n,pt))}async function yt(r,e){if(vr())throw new z("__GM_DISABLE_WASM__ is set: the motor will not load this session");try{let t=await bo(r);ho(t);let n=new WebAssembly.Memory({initial:mo,maximum:fo,shared:!0}),o=await WebAssembly.instantiate(t,{env:{memory:n}}),s=xr(o,n),i=go(o.exports);wo(i,{module:t,memory:n},e),await _o(i,e.helpers);let a=y(e.helpers+1),l=y(e.flags??0);return{...s,gm_force_session_tick:(m,c)=>i.gm_force_session_tick_threaded(m,c,a,l)>>>0}}catch(t){throw new z("the threads artifact failed to load",t)}}var C={NodeX:0,NodeY:1,NodeR:2,NodeW:3,NodeH:4,EdgeSource:5,EdgeTarget:6,NoteCode:7,NoteIndex:8,EdgeOffsets:9,EdgePts:10,EdgeCurveDegree:11,NodeZ:12},gt=["particle_mesh_gpu"];var xo=9,N=1,ht=10,X=15,bt=17,wt=16,Ar=new TextEncoder,We=new TextDecoder("utf-8",{fatal:!0});function w(r,e){try{return e()}catch(t){throw t instanceof WebAssembly.RuntimeError?new De(r,t):t}}function S(r){return w("gm_last_error",()=>r.gm_last_error())}function ce(r,e){let t=r.memory.buffer.byteLength;if(e<=0||e+4>t)throw new L(`a framed buffer at ${String(e)} does not fit in ${String(t)} bytes of linear memory`);let o=new DataView(r.memory.buffer).getUint32(e,!0);if(e+4+o>t)throw new L(`a framed buffer at ${String(e)} declares ${String(o)} bytes, past the end of ${String(t)}`);return new Uint8Array(r.memory.buffer,e+4,o).slice()}function He(r,e,t,n){let o=new Map,s=w(e,()=>r[e]());for(let i=0;i<s;i+=1){let a=w(t,()=>r[t](y(i)));if(a===0)throw n(`${t}(${i}) refused (${I(S(r))})`,S(r));o.set(We.decode(ce(r,a)),i)}return o}function kr(r,e,t){let n=w(e,()=>r[e](y(t)));if(n!==0)return n;let o=S(r);throw o===xo?new xe("a column view wrote a non-finite value since the last run",o):new H(`${e} refused (${I(o)})`,o)}var _t=0,xt=1,vt=0,At=1;function kt(r,e,t,n,o="position"){let s=`the ${o} column (axis ${String(n)})`;if(e===0)throw new L(`${s} answered address 0, which is never a column's address`);if(e%4!==0)throw new L(`${s} answered address ${String(e)}, which is not 4-aligned`);if(t<=0)throw new L(`${s} is empty, so there is nothing to read`);if(e+t*Float64Array.BYTES_PER_ELEMENT>r.byteLength)throw new L(`${s} answered (${String(e)}, ${String(t)}), past the end of ${String(r.byteLength)} bytes`);return new Float64Array(r,e,t)}function Pr(r,e){for(let t of e)for(let n=0;n<t.length;n+=1)if(!Number.isFinite(t[n]))throw new xe(`force session ${String(r)}: row ${String(n)} holds a non-finite position, written through the zero-copy view`)}function Sr(r,e){for(let t of e)for(let n=0;n<t.length;n+=1)if(!Number.isFinite(t[n]))throw new xe(`force session ${String(r)}: row ${String(n)} holds a non-finite velocity, written through the zero-copy view`)}var ze=class{#r;#t;#n=null;#e=null;constructor(e,t){this.#r=e,this.#t=t}read(){let{exports:e}=this.#r,t=this.#n;if(t!==null&&t.buffer===e.memory.buffer)return Pr(this.#t,[t.xs,t.ys]),{xs:t.xs,ys:t.ys};let n=this.#s(e,_t),o=this.#s(e,xt);return Pr(this.#t,[n,o]),this.#n={buffer:e.memory.buffer,xs:n,ys:o},{xs:n,ys:o}}readVelocities(){let{exports:e}=this.#r,t=this.#e;if(t!==null&&t.buffer===e.memory.buffer)return Sr(this.#t,[t.vxs,t.vys]),{vxs:t.vxs,vys:t.vys};let n=this.#o(e,vt),o=this.#o(e,At);return Sr(this.#t,[n,o]),this.#e={buffer:e.memory.buffer,vxs:n,vys:o},{vxs:n,vys:o}}assertFinite(){let{exports:e}=this.#r;Pr(this.#t,[this.#s(e,_t),this.#s(e,xt)]),Sr(this.#t,[this.#o(e,vt),this.#o(e,At)])}forget(){this.#n=null,this.#e=null}#s(e,t){let n=y(this.#t),o=w("gm_force_session_column_ptr",()=>e.gm_force_session_column_ptr(n,y(t))),s=w("gm_force_session_column_len",()=>e.gm_force_session_column_len(n,y(t)));if(o!==0&&s>0)return kt(e.memory.buffer,o,s,t);let i=S(e);throw i===X?new te(`force session ${String(this.#t)} is not live`,X):new D(`the position column (axis ${t}) is not readable (${I(i)})`,i)}#o(e,t){let n=y(this.#t),o=w("gm_force_session_velocity_ptr",()=>e.gm_force_session_velocity_ptr(n,y(t))),s=w("gm_force_session_velocity_len",()=>e.gm_force_session_velocity_len(n,y(t)));if(o!==0&&s>0)return kt(e.memory.buffer,o,s,t,"velocity");let i=S(e);throw i===X?new te(`force session ${String(this.#t)} is not live`,X):new D(`the velocity column (axis ${t}) is not readable (${I(i)})`,i)}};var vo=new Set(["gm_force_session_params","gm_force_session_release"]),je=class{#r;#t;#n=!0;#e=!1;#s=!1;constructor(e,t){this.#r=e,this.#t=t}get live(){return this.#n}get exports(){return this.#r.exports}get wireId(){return y(this.#t)}alpha(){this.requireLive();let{exports:e}=this.#r,t=w("gm_force_session_alpha",()=>e.gm_force_session_alpha(this.wireId));if(S(e)===X)throw this.dead();return t}call(e,t){if(this.requireLive(),this.#e&&!this.#s&&!vo.has(e))throw new V(`${e}: a GPU mesh drives this session; use its verbs, or release it first`);let n=w(e,()=>t(this.#r.exports));if(n!==0)return n;let o=S(this.#r.exports);throw o===X?this.dead():new D(`${e} refused (${I(o)})`,o)}requireLive(){if(!this.#n)throw this.dead()}dead(){return this.#n=!1,new te(`force session ${String(this.#t)} is not live (never issued, or released)`,X)}get driven(){return this.#e}drive(e){this.#e=e}lift(e){this.#s=!0;try{return e()}finally{this.#s=!1}}close(){this.#n=!1}};var Ye=["charge","theta","distance_min","distance_max","link_distance","link_strength_scale","collide_radius","center_strength","gravity","velocity_decay","alpha_decay","alpha_min","initial_alpha"],oe=Ye.length*8,Pt=4294967295;function Ao(r){return Number.isInteger(r)&&r>=0&&r<=Pt}function Er(r){let e=new Uint8Array(oe),t=new DataView(e.buffer);return Ye.forEach((n,o)=>t.setFloat64(o*8,r[n],!0)),e}function Ke(r){if(r.length!==oe)throw new D(`a parameter buffer is ${String(oe)} bytes, got ${String(r.length)}`,wt);let e=new DataView(r.buffer,r.byteOffset,r.byteLength),t={};return Ye.forEach((n,o)=>{t[n]=e.getFloat64(o*8,!0)}),t}function St(r,e){let t={...r};for(let n of Ye){let o=e[n];o!==void 0&&(t[n]=o)}return t}function Se(r,e){if(!Ao(r))throw new D(`${e} must be an integer in 0..${String(Pt)} (a u32), got ${String(r)}`,bt);return r}function Et(r,e,t){let n=Er(e),o=w("gm_alloc",()=>r.gm_alloc(oe));if(o===0)throw new Te("gm_alloc could not reserve the parameter buffer",S(r));new Uint8Array(r.memory.buffer,o,oe).set(n);try{t(o)}finally{w("gm_free",()=>r.gm_free(o,oe))}}function Rt(r,e,t){if(t.engine!==void 0&&gt.includes(t.engine))throw new V(`${t.engine} is not a session engine: start a particle_mesh session and call gpuMesh() on it`);let{exports:n}=r,o=t.engine==="particle_mesh"?1:0,s=t.seed==="layout",i=o===1?"gm_force_session_create_mesh":"gm_force_session_create",a=s?"gm_force_session_create_warm":i,l=w(a,()=>s?n.gm_force_session_create_warm(y(e),0,0,o):n[i](y(e),0,0));if(l!==0)return l;let d=S(n);throw d===N?new $(`graph handle ${String(e)} is not live`,d):new D(`${a} refused (${I(d)})`,d)}function Gt(r,e){try{r()}catch(t){try{e()}catch{}throw t}}var ko=0,Po=1,So=2;function Ft(r,e,t){let{address:n,len:o,size:s}=e;if(n===0)throw new L(`${t} answered address 0 with length ${String(o)}, which is never a column's address`);if(n%s!==0)throw new L(`${t} answered address ${String(n)}, which is not ${String(s)}-aligned`);let i=r.memory.buffer;if(n+o*s>i.byteLength)throw new L(`${t} answered (${String(n)}, ${String(o)}), past the end of ${String(i.byteLength)} bytes`);return i}function Ut(r,e){let{exports:t}=r,n=y(e),o=w("gm_force_session_edge_len",()=>t.gm_force_session_edge_len(n));if(o===0){let d=S(t);if(d===0)return{lo:new Uint32Array(0),hi:new Uint32Array(0),strength:new Float64Array(0)};throw d===X?new te(`force session ${String(e)} is not live`,X):new D(`the simple graph is not readable (${I(d)})`,d)}let s=d=>w("gm_force_session_edge_ptr",()=>t.gm_force_session_edge_ptr(n,y(d))),i=(d,m)=>{let c=s(d);return new Uint32Array(Ft(t,{address:c,len:o,size:4},m),c,o).slice()},a=s(So),l=new Float64Array(Ft(t,{address:a,len:o,size:8},"the strength column"),a,o);return{lo:i(ko,"the lo column"),hi:i(Po,"the hi column"),strength:l.slice()}}var J=`
struct Frame {
  n: u32,
  side: u32,
  bits: u32,
  cells: u32,
  scale: u32,
  blocks: u32,
  live: u32,
  mode: u32,
  inverse: u32,
  fault: u32,
  pad0: u32,
  h: f32,
  origin_x: f32,
  origin_y: f32,
  charge: f32,
  inv_scale: f32,
};

@group(0) @binding(0) var<uniform> frame: Frame;

// WGSL has no f32::MAX constant. The frame's own EMPTY box is this pair (frame.rs:27-30), and
// writing it as a bit pattern cannot drift from the value.
const F32_MAX: f32 = bitcast<f32>(0x7f7fffffu);
const F32_MIN: f32 = bitcast<f32>(0xff7fffffu);
`;var ye=`
@group(0) @binding(1) var<storage, read> nodes: array<vec2<f32>>;
`;var Ct=`${J}
@group(0) @binding(1) var<storage, read> gain: array<vec2<f32>>;
@group(0) @binding(2) var<storage, read> src: array<vec2<f32>>;
@group(0) @binding(3) var<storage, read_write> dst: array<vec2<f32>>;
@group(0) @binding(4) var<storage, read> twiddle: array<vec2<f32>>;

// The largest side a line can have, so the workgroup array can be sized at compile time:
// 1024 complex samples is 8 KB, inside both arms' workgroup storage (gpu-adapter.md:85, :120).
const MAX_SIDE: u32 = 1024u;

var<workgroup> line: array<vec2<f32>, 1024>;

// One complex sample's two words, the multiplication fft.rs:60-65 defines: re = a.re*b.re -
// a.im*b.im, im = a.re*b.im + a.im*b.re. Plain products, no fused form, because the CPU's are
// plain and a contraction would make the two arms differ by a rounding step per butterfly.
fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
  return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

// Pass 3's fused kernel multiply, and pass 1 and 4's plain copy, are both this load. mode 2 is
// the transpose fused into the read (fft/pass.rs:57-61): src[r + i*side] is input column r.
fn load(r: u32, i: u32) -> vec2<f32> {
  if (frame.mode == 2u) {
    return src[r + i * frame.side];
  }
  let at = r * frame.side + i;
  if (frame.mode == 1u) {
    return cmul(src[at], gain[at]);
  }
  return src[at];
}

// The twiddle for stage \`half\` tap \`j\`, conjugated when this pass is the inverse. The table
// is Plan::forward whole, narrowed to f32 once on upload, indexed exactly as the CPU does at
// fft.rs:148.
fn twiddle_at(half: u32, j: u32) -> vec2<f32> {
  var tap = j;
  // --break butterfly flips the low bit of the hi element's twiddle index. The plan's control:
  // a broken butterfly is off by O(1) in the field, far above any f32 bound
  // (gpu-force-tier.md:100-101), which is what makes it the control the record's gate names.
  if (frame.fault == 1u && half > 1u) {
    tap = j ^ 1u;
  }
  let w = twiddle[half + tap];
  if (frame.inverse != 0u) {
    return vec2<f32>(w.x, -w.y);
  }
  return w;
}

// One line of side samples: load, bit-reverse, then the stages. workgroupBarrier() sits between
// phases and never inside an i-dependent branch, because a barrier in non-uniform control flow
// is undefined in WGSL \u2014 hence the guards below are \`if (i < side)\`, not early returns.
@compute @workgroup_size(256)
fn fft_line(@builtin(workgroup_id) group: vec3<u32>,
            @builtin(local_invocation_id) lane: vec3<u32>) {
  let r = group.x;
  let side = frame.side;
  let t = lane.x;
  // A line at or past live is +0 in and +0 out (fft/pass.rs:44-47). The deposit never stored
  // input rows cells.. and no node reads output rows cells.., so this is the CPU's own
  // pruning and not a shortcut.
  //
  // The whole row is written, and it has to be: t is the lane index, 0..255, so a single
  // 't < side' store covers a quarter of a 1024-side line and leaves the rest of the row holding
  // whatever the buffer held before \u2014 uninitialized bytes on the first run, the first run's
  // leftovers on the second. That is a non-determinism, not a stale value: the two runs of the
  // repeat check disagree, and the disagreement is in the delta, which is the only column the
  // transform writes. The stride below is the load loop's and the store loop's, and the row is
  // 'side' entries whichever of the three writes it.
  if (r >= frame.live) {
    for (var i = t; i < side; i = i + 256u) {
      dst[r * side + i] = vec2<f32>(0.0, 0.0);
    }
    return;
  }
  for (var i = t; i < side; i = i + 256u) {
    line[i] = load(r, i);
  }
  workgroupBarrier();
  // The bit-reversal swaps, the CPU's enumeration: i over the whole line, swap only when the
  // reversed index is the larger one, so the pairs are the CPU's pairs. fft.rs:86-90, :135-137.
  for (var i = t; i < side; i = i + 256u) {
    let j = reverseBits(i) >> (32u - frame.bits);
    if (j > i) {
      let a = line[i];
      let b = line[j];
      line[i] = b;
      line[j] = a;
    }
  }
  workgroupBarrier();
  // half == 1: the first stage's twiddle is 1, so it is a plain sum and difference
  // (fft.rs:138-140). No multiply, and so no fault can touch it.
  for (var k = t; k * 2u + 1u < side; k = k + 256u) {
    let u = line[k * 2u];
    let v = line[k * 2u + 1u];
    line[k * 2u] = u + v;
    line[k * 2u + 1u] = u - v;
  }
  workgroupBarrier();
  // half = 2, 4, ... < side. A stage's butterflies are pairwise disjoint, so each output is one
  // add and one multiply on distinct inputs and no summation order is chosen. fft.rs:141-157.
  var half = 2u;
  loop {
    if (half >= side) {
      break;
    }
    let span = half * 2u;
    for (var k = t; k * 2u < side; k = k + 256u) {
      let j = k % half;
      let lo = (k / half) * span + j;
      let u = line[lo];
      let v = line[lo + half];
      let tv = cmul(v, twiddle_at(half, j));
      line[lo] = u + tv;
      line[lo + half] = u - tv;
    }
    workgroupBarrier();
    half = half * 2u;
  }
  for (var i = t; i < side; i = i + 256u) {
    dst[r * side + i] = line[i];
  }
}
`,Eo=1024,Rr=Eo*8;var v={MAP_READ:1,COPY_SRC:4,COPY_DST:8,STORAGE:128,UNIFORM:64},qe={READ:1};function Bt(r){return r.gpu??null}var R=class extends Error{constructor(e){super(e),this.name="Refusal"}};function Ro(r){return{powerPreference:"high-performance",forceFallbackAdapter:r==="software"}}async function Ve(r,e,t){let n=Bt(r);if(!n)throw new R("no navigator.gpu, so this browser has no WebGPU at all");let o=await n.requestAdapter(Ro(e));if(!o)throw new R("requestAdapter returned null, so there is no adapter of any kind");Go(o.limits,t);let s=await o.requestDevice();if(!s)throw new R("requestDevice returned nothing, so the adapter gave no device");return{device:s,adapter:o,marks:Fo(o),fallback:Gr(o)}}function Go(r,e){if(r.maxComputeInvocationsPerWorkgroup<256)throw new R(`maxComputeInvocationsPerWorkgroup is ${r.maxComputeInvocationsPerWorkgroup}, and every kernel is 256`);if(r.maxComputeWorkgroupStorageSize<Rr)throw new R(`maxComputeWorkgroupStorageSize is ${r.maxComputeWorkgroupStorageSize}, and the FFT needs ${Rr}`);let t=Math.ceil(e.n/256);if(r.maxComputeWorkgroupsPerDimension<t)throw new R(`maxComputeWorkgroupsPerDimension is ${r.maxComputeWorkgroupsPerDimension}, and n=${e.n} needs ${t}`);let n=8*1024*1024*Math.max(1,Math.ceil(e.n/1e6));if(r.maxStorageBufferBindingSize<n)throw new R(`maxStorageBufferBindingSize is ${r.maxStorageBufferBindingSize}, and n=${e.n} needs ${n}`)}function Fo(r){let e=r.info??{};return[e.vendor,e.architecture].filter(t=>!!t).join("/")}function Gr(r){if(r.isFallbackAdapter!==void 0)return r.isFallbackAdapter;let e=r.info;return e?.isFallbackAdapter!==void 0?e.isFallbackAdapter:!1}function It(r,e){let{xs:t,ys:n}=r.positions(),{vxs:o,vys:s}=r.velocities(),i=new Float32Array(t.length*2).fill(NaN);for(let[l,d]of e)l<t.length&&i.set(d,l*2);return{graph:{posX:t,posY:n,...r.edges()},vx:o,vy:s,pins:i,law:r.params()}}function Fr(r,e,t){let{x:n,v:o}=e;if(!n.every(Number.isFinite)||o!==null&&!o.every(Number.isFinite))throw new Error("gpu: the device produced a non-finite position or velocity");let{xs:s,ys:i}=r.positions();if(Lt(n,s,i),o!==null){let{vxs:a,vys:l}=r.velocities();Lt(o,a,l)}r.reheat(t)}function Lt(r,e,t){for(let n=0;n<e.length;n+=1)e[n]=r[2*n]??0,t[n]=r[2*n+1]??0}function Xe(r){return r instanceof Error?r.message:String(r)}var Ue=class{#r;#t;#n;#e;#s;#o;#i;#l=0;#d=!1;#m=!0;#u=null;#f=!1;#h=Promise.resolve();#c=[];#p=new Map;constructor(e,t,n){this.#r=e,this.#t=t,this.#n=t===null?"cpu-no-adapter":"gpu",this.#e=n,this.#s=t?.marks??"",this.#o=e.alpha(),this.#i=e.params(),t?.lost.then(o=>{this.#u=o})}get tier(){return this.#n}get reason(){return this.#e}get marks(){return this.#s}get alpha(){return this.#o}get released(){return this.#f}tick(e){let t=Se(e,"ticks");return this.#a(),this.#y(()=>this.#w(t))}positions(){return this.#r.positions()}pin(e,t,n){this.#a(),this.#r.pin(e,t,n),this.#p.set(e,[t,n]),this.#c.push(o=>o.pin(e,[t,n]))}drag(e,t,n){this.pin(e,t,n)}unpin(e){this.#a(),this.#r.unpin(e),this.#p.delete(e),this.#c.push(t=>t.pin(e,null))}unpinAll(){this.#a(),this.#r.unpinAll(),this.#p.clear(),this.#c.push(e=>e.unpinAll())}reheat(e){this.#a(),this.#r.reheat(e),this.#o=e}setParams(e){this.#a(),this.#r.setParams(e),this.#m=!0}params(){return this.#r.params()}grow(e){return this.#a(),this.#y(async()=>{this.#t!==null&&await this.#g(this.#t),this.#r.grow(e),this.#d=!1,this.#m=!0})}release(){return this.#a(),this.#f=!0,this.#y(async()=>{this.#t!==null&&await this.#g(this.#t),this.#t?.destroy(),this.#t=null,this.#r.detach()})}abandon(){this.#f=!0,this.#t?.destroy(),this.#t=null}#a(){if(this.#f)throw new V("this GPU mesh is released")}#y(e){let t=this.#h.then(e);return this.#h=t.catch(()=>{}),t}async#w(e){if(this.#t!==null)try{return await this.#_(this.#t,e)}catch(n){this.#b(n)}let t=this.#r.tick(e);return this.#o=t.alpha,t}async#_(e,t){if(this.#u!==null)throw new Error(this.#u);this.#m&&await this.#x(e);for(let s=0;s<t;s+=1)this.#c.splice(0).forEach(i=>i(e)),this.#o+=(0-this.#o)*this.#i.alpha_decay,await e.tick({tick:this.#l,alpha:this.#o}),this.#l+=1;let{x:n}=await e.read(!1);return Fr(this.#r,{x:n,v:null},this.#o),{status:this.#o<this.#i.alpha_min?"settled":"running",alpha:this.#o,ticksRun:t}}async#x(e){this.#d&&await this.#g(e),this.#c.length=0;let t=It(this.#r,this.#p);this.#d=!1,await e.load(t),this.#i=t.law,this.#d=!0,this.#m=!1}async#g(e){if(this.#d)try{if(this.#u!==null)throw new Error(this.#u);let{x:t,v:n}=await e.read(!0);Fr(this.#r,{x:t,v:n},this.#o)}catch(t){this.#b(t)}}#b(e){this.#t?.destroy(),this.#t=null;let t=e instanceof R;if(this.#n=t?"cpu-no-adapter":"cpu-device-lost",this.#e=Xe(e),!t){let{vxs:n,vys:o}=this.#r.velocities();n.fill(0),o.fill(0)}this.#o=this.#r.alpha()}};async function $t(r,e,t){let n=r.positions().xs.length,o=n<2?{driver:null,reason:`the graph has ${n} node(s), and the GPU arm needs two`}:await Uo(t,n,e.arm??"hardware");try{return r.unpinAll(),Co(new Ue(r,o.driver,o.reason))}catch(s){throw o.driver?.destroy(),s}}async function Uo(r,e,t){try{return{driver:await r(e,t),reason:""}}catch(n){return{driver:null,reason:Xe(n)}}}function Co(r){return{mesh:r,abandon:()=>r.abandon()}}var Bo={[-32]:.00390625,[-31]:.004645340292979379,[-30]:.005524271728019903,[-29]:.0065695032441696445,[-28]:.0078125,[-27]:.009290680585958758,[-26]:.011048543456039806,[-25]:.013139006488339289,[-24]:.015625,[-23]:.018581361171917516,[-22]:.02209708691207961,[-21]:.026278012976678578,[-20]:.03125,[-19]:.03716272234383503,[-18]:.04419417382415922,[-17]:.052556025953357156,[-16]:.0625,[-15]:.07432544468767006,[-14]:.08838834764831845,[-13]:.10511205190671431,[-12]:.125,[-11]:.14865088937534013,[-10]:.1767766952966369,[-9]:.21022410381342863,[-8]:.25,[-7]:.29730177875068026,[-6]:.3535533905932738,[-5]:.42044820762685725,[-4]:.5,[-3]:.5946035575013605,[-2]:.7071067811865476,[-1]:.8408964152537145,0:1,1:1.189207115002721,2:1.4142135623730951,3:1.681792830507429,4:2,5:2.378414230005442,6:2.8284271247461903,7:3.363585661014858,8:4,9:4.756828460010884,10:5.656854249492381,11:6.727171322029716,12:8,13:9.513656920021768,14:11.313708498984761,15:13.454342644059432,16:16,17:19.027313840043536,18:22.627416997969522,19:26.908685288118864,20:32,21:38.05462768008707,22:45.254833995939045,23:53.81737057623773,24:64,25:76.10925536017415,26:90.50966799187809,27:107.63474115247546,28:128,29:152.2185107203483,30:181.01933598375618,31:215.2694823049509,32:256,33:304.4370214406966,34:362.03867196751236,35:430.5389646099018,36:512,37:608.8740428813932,38:724.0773439350247,39:861.0779292198037,40:1024,41:1217.7480857627863,42:1448.1546878700494,43:1722.1558584396073,44:2048,45:2435.4961715255727,46:2896.309375740099,47:3444.3117168792146,48:4096,49:4870.992343051145,50:5792.618751480198,51:6888.623433758429,52:8192,53:9741.98468610229,54:11585.237502960395,55:13777.246867516858,56:16384,57:19483.96937220458,58:23170.47500592079,59:27554.493735033717,60:32768,61:38967.93874440916,62:46340.95001184158,63:55108.98747006743,64:65536};function Lo(r,e){let t=1/0,n=1/0,o=-1/0,s=-1/0;for(let i=0;i<r.length;i+=1){let a=r[i]??0,l=e[i]??0;Number.isFinite(a)&&Number.isFinite(l)&&(a<t&&(t=a),l<n&&(n=l),a>o&&(o=a),l>s&&(s=l))}return t>o?null:{loX:t,loY:n,hiX:o,hiY:s}}function Io(r,e,t){let n=Math.max(r.hiX-r.loX,r.hiY-r.loY);if(!Number.isFinite(n))return null;let o=Math.floor(4*Math.log2(n/e)),s=Number.isNaN(o)?0:Math.min(Math.max(o,-2147483648),2147483647),i=Math.max(s,-32);for(;;){let a=$o(i,n,e,t);if(a!==null)return{step:a.step,h:a.h,originX:Math.floor(r.loX/a.h)*a.h,originY:Math.floor(r.loY/a.h)*a.h,cells:a.cells,reach:a.reach};i+=1}}function $o(r,e,t,n){let o=Bo[r]??2**(r/4),s=Math.floor(e/o)+3;if(s>t)return null;let i=Math.min(Math.ceil(n/o),s-1);return s+i>t?null:{step:r,h:o,cells:s,reach:i}}function Je(r,e,t,n){let o=Lo(r,e);return o===null?null:Io(o,t,n)}var Mo=1024;function Ur(r){let e=Math.ceil(Math.sqrt(r)),t=e<=1?1:2**Math.ceil(Math.log2(e));return Math.min(Math.max(t,128),Mo)}function No(r){let e=new Float64Array(r),t=new Float64Array(r);for(let n=0;n<r;n+=1){let o=2**Math.floor(Math.log2(Math.max(n,1))),s=n%o*(r/(2*o)),i=-2*Math.PI*s/r;e[n]=Math.cos(i),t[n]=Math.sin(i)}return{re:e,im:t}}function Mt(r,e){let t=r.posX.length,n=Ur(t),o=Je(r.posX,r.posY,n,e.distance_max)??To,s=No(n),i=new Float64Array(0),a={x:i,y:i};return{n:t,m:r.lo.length,side:n,state:0,...o,edgeLo:r.lo,edgeHi:r.hi,edgeStrength:r.strength,posX:r.posX,posY:r.posY,twiddleRe:s.re,twiddleIm:s.im,spectrumRe:i,spectrumIm:i,delta:{link:a,charge:a,collide:a},law:e}}var To={step:0,h:1,originX:0,originY:0,cells:3,reach:2};function Do(r){return r*r*8}function Cr(r){return Math.ceil(r/256)*256*8}function Oo(r){return Math.ceil(r/256)*16}function Br(r,e,t,n){let o=v.STORAGE|v.COPY_DST|v.COPY_SRC,s=Do(t),i=v.MAP_READ|v.COPY_DST,a=v.UNIFORM|v.COPY_DST;return{nodes:r.createBuffer({label:"nodes",size:Cr(e),usage:o}),density:r.createBuffer({label:"density",size:t*t*4,usage:o}),field:r.createBuffer({label:"field",size:s,usage:o}),scratch:r.createBuffer({label:"scratch",size:s,usage:o}),gain:r.createBuffer({label:"gain",size:s,usage:o}),twiddle:r.createBuffer({label:"twiddle",size:t*8,usage:o}),delta:r.createBuffer({label:"delta",size:Cr(e),usage:o}),boxes:r.createBuffer({label:"boxes",size:Oo(e),usage:o}),extent:r.createBuffer({label:"extent",size:16,usage:o}),frame:r.createBuffer({label:"frame",size:64,usage:a}),framePass:Array.from({length:n},(l,d)=>r.createBuffer({label:`frame-pass-${d}`,size:64,usage:a})),read:{density:r.createBuffer({label:"read-density",size:t*t*4,usage:i}),delta:r.createBuffer({label:"read-delta",size:Cr(e),usage:i}),extent:r.createBuffer({label:"read-extent",size:16,usage:i})}}}function Lr(r){let e=[r.nodes,r.density,r.field,r.scratch,r.gain,r.twiddle,r.delta,r.boxes,r.extent,r.frame,...r.framePass,r.read.density,r.read.delta,r.read.extent];for(let t of e)t.destroy()}function Ir(r){if(!(r<1))return 2**(31-(32-Math.clz32(r)))}function Tt(r,e,t){let{side:n}=t;r.queue.writeBuffer(e.nodes,0,Nt(t.posX,t.posY)),r.queue.writeBuffer(e.twiddle,0,Nt(t.twiddleRe,t.twiddleIm));let o=new Float32Array(n*n*2);for(let s=0;s<n*n;s+=1)o[s*2]=Math.fround(t.spectrumRe[s]??0),o[s*2+1]=Math.fround(t.spectrumIm[s]??0);r.queue.writeBuffer(e.gain,0,o)}function Dt(r,e,t,n){r.queue.writeBuffer(e.frame,0,Ze(t,n,{live:n.cells,mode:0,inverse:0})),[[0,n.cells],[2,t.side],[1,t.side],[2,n.cells]].forEach(([s,i],a)=>{let l=e.framePass[a];if(l===void 0)throw new R(`gpu: no uniform for transform pass ${a}`);r.queue.writeBuffer(l,0,Ze(t,n,{live:i,mode:s,inverse:a<2?0:1}))})}function Nt(r,e){let t=new Float32Array(r.length*2);for(let n=0;n<r.length;n+=1)t[n*2]=Math.fround(r[n]??0),t[n*2+1]=Math.fround(e[n]??0);return t}function Ze(r,e,t){let n=new ArrayBuffer(64),o=new Uint32Array(n),s=new Float32Array(n),i=Ir(r.n)??1;return o.set([r.n,r.side,Math.log2(r.side),e.cells,i,Math.ceil(r.n/256)]),o.set([t.live,t.mode,t.inverse,e.fault,0],6),s.set([e.h,e.originX,e.originY,e.charge,1/i],11),n}var $r={charge:-90,theta:.9,distance_min:1,distance_max:520,link_distance:60,link_strength_scale:.15,collide_radius:16,center_strength:1,gravity:0,velocity_decay:.5800000000000001,alpha_decay:.06,alpha_min:.001,initial_alpha:1};function se(r){return r.law??$r}var Mr=`${J}
${ye}
@group(0) @binding(2) var<storage, read_write> boxes: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> extent: array<vec4<f32>>;

// The block's boxes, one per lane, folded down to one. 256 vec4<f32> is 4 KB, inside both
// arms' 'maxComputeWorkgroupStorageSize' of 32 768 and 65 536.
var<workgroup> lane_boxes: array<vec4<f32>, 256>;

// One box per block of 256 nodes: (min x, min y, max x, max y). The empty box is the frame's
// own EMPTY (frame.rs:27-30), so a block of non-finite nodes folds to it exactly.
@compute @workgroup_size(256)
fn fold_block(@builtin(workgroup_id) block: vec3<u32>,
              @builtin(local_invocation_id) lane: vec3<u32>) {
  let at = block.x * 256u + lane.x;
  let p = nodes[at];
  var box = vec4<f32>(F32_MAX, F32_MAX, F32_MIN, F32_MIN);
  // A non-finite node is skipped, as frame.rs:124-129 skips it. The seed spiral has none; the
  // CPU's fold checks anyway, and this is a transcription of that fold.
  if (at < frame.n && p.x == p.x && p.y == p.y) {
    box = vec4<f32>(p.x, p.y, p.x, p.y);
  }
  lane_boxes[lane.x] = box;
  workgroupBarrier();
  tree_fold(lane);
  if (lane.x == 0u) {
    boxes[block.x] = lane_boxes[0];
  }
}

// 256 lanes down to one, halving the stride each step. Every lane runs every barrier, so the
// barrier is not inside the 'if' \u2014 a barrier some lanes skip is a deadlock, not a slowdown.
fn tree_fold(lane: vec3<u32>) {
  var stride = 128u;
  loop {
    if (stride == 0u) {
      break;
    }
    if (lane.x < stride) {
      // 'lane.x + stride' is under 256: 'lane.x < stride' and 'stride <= 128'.
      lane_boxes[lane.x] = widen(lane_boxes[lane.x], lane_boxes[lane.x + stride]);
    }
    workgroupBarrier();
    stride = stride / 2u;
  }
}

// The blocks, folded into one, in block order. One invocation: see the module's note on why.
@compute @workgroup_size(256)
fn fold_extent(@builtin(local_invocation_id) lane: vec3<u32>) {
  if (lane.x != 0u) {
    return;
  }
  var acc = vec4<f32>(F32_MAX, F32_MAX, F32_MIN, F32_MIN);
  var at = 0u;
  loop {
    if (at >= frame.blocks) {
      break;
    }
    // The fault under --break bounds drops the last block, which is the fault boundsExact
    // exists to catch: an extent that is not the host's is an extent the rest of the pass was
    // not computed over.
    if (frame.fault == 3u && at + 1u == frame.blocks) {
      at = at + 1u;
      continue;
    }
    acc = widen(acc, boxes[at]);
    at = at + 1u;
  }
  extent[0] = acc;
}

// acc grown to cover b. The comparisons are strict, so of two equal ends the earlier one stays
// \u2014 the tie-break frame.rs:138-148 makes, and the reason the CPU's bounds do not depend on the
// worker count.
fn widen(acc: vec4<f32>, b: vec4<f32>) -> vec4<f32> {
  return vec4<f32>(
    select(acc.x, b.x, b.x < acc.x),
    select(acc.y, b.y, b.y < acc.y),
    select(acc.z, b.z, b.z > acc.z),
    select(acc.w, b.w, b.w > acc.w),
  );
}
`;var Nr=`${J}
${ye}
@group(0) @binding(2) var<storage, read_write> density: array<atomic<i32>>;
@group(0) @binding(3) var<storage, read_write> field: array<vec2<f32>>;

// The lower cell of scaled coordinate u on one axis, inside 0..cells-1. frame.rs:170-172:
// (u as usize).min(cells - 2), whose truncation toward zero and saturation make it a floor for
// u >= 0 and a clamp to 0 for u < 0. WGSL's u32() is undefined outside [0, 2^32), so the
// clamp comes first.
fn cell(u: f32) -> u32 {
  let hi = f32(frame.cells - 2u);
  return u32(clamp(u, 0.0, hi));
}

// The CIC stencil of one scaled position: the lower cell per axis and the weight of the upper.
// frame.rs:176-187, which clamps the fraction to [0, 1] for the same reason.
fn stencil(ux: f32, uy: f32) -> vec4<f32> {
  let cx = cell(ux);
  let cy = cell(uy);
  let fx = clamp(ux - f32(cx), 0.0, 1.0);
  let fy = clamp(uy - f32(cy), 0.0, 1.0);
  // (cx, cy, fx, fy) packed for the caller; WGSL has no tuple return.
  return vec4<f32>(f32(cx), f32(cy), fx, fy);
}

// The four CIC weights in the CPU's cell order (x, y), (x+1, y), (x, y+1), (x+1, y+1).
// deposit.rs:186-193.
fn weights(fx: f32, fy: f32) -> vec4<f32> {
  return vec4<f32>(
    (1.0 - fx) * (1.0 - fy),
    fx * (1.0 - fy),
    (1.0 - fx) * fy,
    fx * fy,
  );
}

// The same four weights in fixed point: three correctly rounded, the fourth the remainder, so
// they sum to scale exactly. WGSL's round() is ties-to-even, which is why it is the only
// rounding here and not round-half-away-from-zero: the property being bought is the exact sum,
// not a particular tie, and ties-to-even is exactly reproducible on both arms.
fn fixed_weights(fx: f32, fy: f32) -> vec4<i32> {
  let w = weights(fx, fy);
  let scale = f32(frame.scale);
  let w0 = i32(round(w.x * scale));
  let w1 = i32(round(w.y * scale));
  let w2 = i32(round(w.z * scale));
  // The fourth is the remainder, so the four sum to scale in integer arithmetic whatever the
  // three roundings did. --break weight adds one quantum here, which is the fault that makes
  // every node deposit scale + 1 and the exactness check red.
  var w3 = i32(frame.scale) - w0 - w1 - w2;
  if (frame.fault == 4u) {
    w3 = w3 + 1;
  }
  return vec4<i32>(w0, w1, w2, w3);
}

// One unit charge per finite node, CIC weighted, into the fixed-point density. Four
// atomicAdd<i32>, in the CPU's cell order. mesh.rs:190-211 calls this; the runner's clear of
// the density is the zero kernel's dispatch, not a read here.
@compute @workgroup_size(256)
fn deposit(@builtin(global_invocation_id) id: vec3<u32>) {
  let k = id.x;
  if (k >= frame.n) {
    return;
  }
  let p = nodes[k];
  if (p.x != p.x || p.y != p.y) {
    return;
  }
  // The frame's scaled coordinate, (p - origin) / h. frame.rs:157-165 returns NaN for a
  // non-finite position, and the non-finite node was already returned above.
  let ux = (p.x - frame.origin_x) / frame.h;
  let uy = (p.y - frame.origin_y) / frame.h;
  let st = stencil(ux, uy);
  let cx = u32(st.x);
  let cy = u32(st.y);
  let q = fixed_weights(st.z, st.w);
  // --break deposit moves every node one cell along x, weights unchanged: the fault that
  // proves the weights are read and not merely summed, because the total still deposits
  // exactly one unit per node and only the *field* moves.
  var at = cy * frame.side + cx;
  if (frame.fault == 2u) {
    at = at + 1u;
  }
  atomicAdd(&density[at], q.x);
  atomicAdd(&density[at + 1u], q.y);
  atomicAdd(&density[at + frame.side], q.z);
  atomicAdd(&density[at + frame.side + 1u], q.w);
}

// The fixed point back to the f32 complex column the transforms read. inv_scale is a power of
// two, so this multiply is exact and the imaginary column is +0 because the CPU's deposit
// accumulates only .re (deposit.rs:173).
@compute @workgroup_size(256)
fn widen_density(@builtin(global_invocation_id) id: vec3<u32>) {
  let at = id.x;
  if (at < frame.side * frame.side) {
    field[at] = vec2<f32>(f32(atomicLoad(&density[at])) * frame.inv_scale, 0.0);
  }
}
`;var Ot=`${J}
${ye}
@group(0) @binding(2) var<storage, read> field: array<vec2<f32>>;
@group(0) @binding(3) var<storage, read_write> delta: array<vec2<f32>>;

// The lower cell of scaled coordinate u on one axis, inside 0..cells-1. Identical to the
// deposit's cell(), and it must stay identical: both stages read the same four cells or the
// stencil weights do not match the stencil that was deposited.
fn cell(u: f32) -> u32 {
  let hi = f32(frame.cells - 2u);
  return u32(clamp(u, 0.0, hi));
}

// The field at node k, scaled by charge * alpha, as the velocity increment. The four samples
// are in the CPU's order and are not reassociated: (at, at+1, at+side, at+side+1) against
// weights((x,y), (x+1,y), (x,y+1), (x+1,y+1)).
@compute @workgroup_size(256)
fn read_field(@builtin(global_invocation_id) id: vec3<u32>) {
  let k = id.x;
  if (k >= frame.n) {
    return;
  }
  let p = nodes[k];
  if (p.x != p.x || p.y != p.y) {
    return;
  }
  let ux = (p.x - frame.origin_x) / frame.h;
  let uy = (p.y - frame.origin_y) / frame.h;
  let cx = cell(ux);
  let cy = cell(uy);
  let fx = clamp(ux - f32(cx), 0.0, 1.0);
  let fy = clamp(uy - f32(cy), 0.0, 1.0);
  var at = cy * frame.side + cx;
  let w0 = (1.0 - fx) * (1.0 - fy);
  let w1 = fx * (1.0 - fy);
  let w2 = (1.0 - fx) * fy;
  let w3 = fx * fy;
  var e = field[at] * w0;
  e = e + field[at + 1u] * w1;
  e = e + field[at + frame.side] * w2;
  e = e + field[at + frame.side + 1u] * w3;
  delta[k] = e * frame.charge;
}
`;var Wt=`${J}
@group(0) @binding(1) var<storage, read_write> density: array<i32>;

// The fixed-point density, zeroed. P*P stores at 4 bytes is 4 MB at P = 1024.
@compute @workgroup_size(256)
fn zero_density(@builtin(global_invocation_id) id: vec3<u32>) {
  let at = id.x;
  if (at < frame.side * frame.side) {
    density[at] = 0;
  }
}
`;function Ht(r,e){let t=ve(r,Wt,"zero_density","zero"),n=ve(r,Mr,"fold_block","block"),o=ve(r,Mr,"fold_extent","extent"),s=ve(r,Nr,"deposit","deposit"),i=ve(r,Nr,"widen_density","widen"),a=ve(r,Ct,"fft_line","fft"),l=ve(r,Ot,"read_field","read"),d=e.frame,m=e.nodes,c=(g,k)=>r.createBindGroup({label:g.label??"bind",layout:g.getBindGroupLayout(0),entries:k.map(([_,E])=>({binding:_,resource:{buffer:E}}))}),x=g=>{let k=e.framePass[g];if(k===void 0)throw new R(`gpu: no uniform for transform pass ${g}`);return k};return{zero:t,block:n,extent:o,deposit:s,widen:i,fft:a,read:l,zeroBind:c(t,[[0,d],[1,e.density]]),blockBind:c(n,[[0,d],[1,m],[2,e.boxes]]),extentBind:c(o,[[0,d],[2,e.boxes],[3,e.extent]]),depositBind:c(s,[[0,d],[1,m],[2,e.density]]),widenBind:c(i,[[0,d],[2,e.density],[3,e.field]]),fftBind:[c(a,[[0,x(0)],[1,e.gain],[2,e.field],[3,e.scratch],[4,e.twiddle]]),c(a,[[0,x(1)],[1,e.gain],[2,e.scratch],[3,e.field],[4,e.twiddle]]),c(a,[[0,x(2)],[1,e.gain],[2,e.field],[3,e.scratch],[4,e.twiddle]]),c(a,[[0,x(3)],[1,e.gain],[2,e.scratch],[3,e.field],[4,e.twiddle]])],readBind:c(l,[[0,d],[1,m],[2,e.field],[3,e.delta]])}}function ve(r,e,t,n){return r.createComputePipeline({label:n,layout:"auto",compute:{module:r.createShaderModule({label:n,code:e}),entryPoint:t}})}function T(r,e,t,n){r.setPipeline(e),r.setBindGroup(0,t),r.dispatchWorkgroups(n,1,1)}function W(r){return Math.ceil(r/256)}var Wo={dmin2:1,dmax2:520*520};function Ho(r,e,t=Wo){let n=new Float64Array(r*r*2),o=1/(r*r);for(let s=-e.reach;s<=e.reach;s+=1){let i=zt(s,r)*r;for(let a=-e.reach;a<=e.reach;a+=1){let l=(i+zt(a,r))*2,[d,m]=zo(a*e.h,s*e.h,o,t);n[l]=d,n[l+1]=m}}return n}function jt(r,e,t,n){let{fixture:o,place:s}=n,{side:i}=o,{distance_min:a,distance_max:l}=se(o),d={dmin2:a*a,dmax2:l*l};r.queue.writeBuffer(e.field,0,new Float32Array(Ho(i,s,d)));let m=r.createCommandEncoder(),c=[[0,0],[1,2]];for(let[x,g]of c){let k=e.framePass[x],_=t.fftBind[x];if(k===void 0||_===void 0)throw new R(`gpu: no transform pass ${x} for the kernel refresh`);r.queue.writeBuffer(k,0,Ze(o,s,{live:i,mode:g,inverse:0}));let E=m.beginComputePass();T(E,t.fft,_,i),E.end()}m.copyBufferToBuffer(e.field,0,e.gain,0,i*i*8),r.queue.submit([m.finish()])}function zo(r,e,t,n){let o=r*r+e*e;return o===0||o>=n.dmax2?[0,0]:(o<n.dmin2&&(o=Math.sqrt(n.dmin2*o)),[-r/o*t,-e/o*t])}function zt(r,e){return(r%e+e)%e}var Yo=2**-11,Ca=Yo/Math.sqrt(3);function Yt(r,e,t,n){Tt(r,e,t);let o=Ht(r,e),s=t.spectrumRe.length===0?null:Tr(t),{charge:i}=se(t),a=(d,m)=>{let c={...d,charge:i*m,fault:n};Tr(d)!==s&&(jt(r,e,o,{fixture:t,place:c}),s=Tr(d)),Dt(r,e,t,c)};a(t,1);let{side:l}=t;return{delta:e.delta,place:a,encodeDeposit(d,m){let c=d.beginComputePass();T(c,o.zero,o.zeroBind,W(l*l)),c.end(),m&&(c=d.beginComputePass(),T(c,o.block,o.blockBind,W(t.n)),c.end(),c=d.beginComputePass(),T(c,o.extent,o.extentBind,1),c.end()),c=d.beginComputePass(),T(c,o.deposit,o.depositBind,W(t.n)),c.end()},encodeTransform(d){let m=d.beginComputePass();T(m,o.widen,o.widenBind,W(l*l)),m.end();for(let c=0;c<o.fftBind.length;c+=1){let x=o.fftBind[c];if(x===void 0)throw new R(`gpu: no bind group for transform pass ${c}`);m=d.beginComputePass(),T(m,o.fft,x,l),m.end()}m=d.beginComputePass(),T(m,o.read,o.readBind,W(t.n)),m.end()}}}function Tr(r){return`${r.step}:${r.reach}`}var Xo=0x9e3779b97f4a7c15n;function Qe(r){let e=Math.ceil(r/256);return{blocks:e,chunk:Math.ceil(e/256)}}function Ce(r,e,t=16){let n=r.length,o=2*t,s=o*o,i=Math.sqrt(s),[a,l]=Zo(r,e),d=Math.fround(a),m=Math.fround(l),c=Math.fround(1/i),x=Math.max(4,2**(32-Math.clz32(Math.max(2,2*n)-1))),g=0;for(let _=0;_<n;_+=1){let E=e[_]??0;Number.isFinite(E)&&Number.isFinite(r[_]??0)&&(g=Math.max(g,Jo(Math.fround(E),m,c)))}let k=Qo(g,64-Math.log2(x));return{originX:d,originY:m,invSize:c,reach:i,d2:s,buckets:x,mask:x-1,rows:k}}function Jo(r,e,t){let n=Math.fround(Math.fround(r-e)*t);return Number.isNaN(n)?0:Math.trunc(Math.min(Math.max(n,-(2**31)),2**31-1))}function Zo(r,e){let t=Number.POSITIVE_INFINITY,n=Number.POSITIVE_INFINITY;for(let o=0;o<r.length;o+=1){let s=r[o]??0,i=e[o]??0;Number.isFinite(s)&&Number.isFinite(i)&&(t=s<t?s:t,n=i<n?i:n)}return t===Number.POSITIVE_INFINITY?[0,0]:[t,n]}function Qo(r,e){let t=new Uint32Array(r+3);for(let n=0;n<t.length;n+=1){let o=BigInt.asUintN(64,BigInt(n-1));t[n]=Number(BigInt.asUintN(64,o*Xo)>>BigInt(e))}return t}var Kt={"collide-order":1,"collide-window":2},ge=`
struct Collide {
  n: u32,
  buckets: u32,
  mask: u32,
  rows: u32,
  blocks: u32,
  chunk: u32,
  seed: u32,
  tick: u32,
  fault: u32,
  pad0: u32,
  pad1: u32,
  origin_x: f32,
  origin_y: f32,
  inv_size: f32,
  d2: f32,
  reach: f32,
};

@group(0) @binding(0) var<uniform> co: Collide;

const FAULT_ORDER: u32 = ${Kt["collide-order"]}u;
const FAULT_WINDOW: u32 = ${Kt["collide-window"]}u;
`,er=`
@group(0) @binding(1) var<storage, read> nodes: array<vec2<f32>>;
@group(0) @binding(2) var<storage, read> rows: array<u32>;

// hash.rs:19-22: ((v - o) / size) as i64, truncating and saturating; a NaN lands in 0. WGSL's
// i32(f32) truncates and saturates the same way, and inv_size makes the division a multiply,
// exact while the diameter is a power of two (32 at the frozen parameters).
fn axis_cell(v: f32, o: f32) -> i32 {
  let u = (v - o) * co.inv_size;
  if (u != u) {
    return 0;
  }
  return i32(u);
}

fn cell_of(p: vec2<f32>) -> vec2<i32> {
  return vec2<i32>(axis_cell(p.x, co.origin_x), axis_cell(p.y, co.origin_y));
}

// hash.rs:24-25 with the row's 64-bit hash read from the host's table.
fn bucket_of(c: vec2<i32>) -> u32 {
  let at = u32(clamp(c.y + 1, 0, i32(co.rows) - 1));
  return (rows[at] + u32(c.x)) & co.mask;
}
`;var qt=`${ge}
${er}
@group(0) @binding(3) var<storage, read_write> counts: array<atomic<u32>>;
@group(0) @binding(4) var<storage, read_write> cells: array<vec2<i32>>;
@group(0) @binding(5) var<storage, read_write> bucket: array<u32>;
@group(0) @binding(6) var<storage, read_write> arrival: array<u32>;

@compute @workgroup_size(256)
fn collide_hash(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = id.x;
  if (i >= co.n) {
    return;
  }
  let c = cell_of(nodes[i]);
  let b = bucket_of(c);
  cells[i] = c;
  bucket[i] = b;
  arrival[i] = atomicAdd(&counts[b], 1u);
}
`;var Vt=`${ge}
${er}
@group(0) @binding(4) var<storage, read> cells: array<vec2<i32>>;
@group(0) @binding(7) var<storage, read> start: array<u32>;
@group(0) @binding(10) var<storage, read> order: array<u32>;
@group(0) @binding(11) var<storage, read_write> delta: array<vec2<f32>>;

const WINDOW: u32 = 256u;

// The full 64-bit product of two u32, as (lo, hi), from 16-bit limbs.
fn mul_wide(a: u32, b: u32) -> vec2<u32> {
  let a0 = a & 0xffffu;
  let a1 = a >> 16u;
  let b0 = b & 0xffffu;
  let b1 = b >> 16u;
  let p00 = a0 * b0;
  let p01 = a0 * b1;
  let p10 = a1 * b0;
  let mid = (p00 >> 16u) + (p01 & 0xffffu) + (p10 & 0xffffu);
  return vec2<u32>((mid << 16u) | (p00 & 0xffffu), a1 * b1 + (p01 >> 16u) + (p10 >> 16u) + (mid >> 16u));
}

// u64::wrapping_mul: the low 64 bits of a * b.
fn mul64(a: vec2<u32>, b: vec2<u32>) -> vec2<u32> {
  let p = mul_wide(a.x, b.x);
  return vec2<u32>(p.x, p.y + a.x * b.y + a.y * b.x);
}

// k ^ (k >> 33).
fn xor_shift(k: vec2<u32>) -> vec2<u32> {
  return vec2<u32>(k.x ^ (k.y >> 1u), k.y);
}

// rng.rs fmix64.
fn fmix64(k: vec2<u32>) -> vec2<u32> {
  var h = mul64(xor_shift(k), vec2<u32>(0xed558ccdu, 0xff51afd7u));
  h = mul64(xor_shift(h), vec2<u32>(0x1a85ec53u, 0xc4ceb9feu));
  return xor_shift(h);
}

// rng.rs jiggle(co.seed, co.tick, salt, (i, j)), then jiggle_of's (w * 2^-53 - 0.5) * 1e-6.
fn jiggle(salt: u32, i: u32, j: u32) -> f32 {
  let a = fmix64(vec2<u32>(co.seed, co.tick));
  let b = fmix64(vec2<u32>(a.x ^ min(i, j), a.y ^ salt));
  let h = fmix64(vec2<u32>(b.x ^ a.x, b.y ^ max(i, j) ^ a.y));
  let w_hi = h.y >> 11u;
  var w_lo = (h.x >> 11u) | (h.y << 21u);
  // rng.rs:81: the one word that would make the nudge exactly zero is moved to its neighbour.
  if (w_hi == 0x100000u && w_lo == 0u) {
    w_lo = 1u;
  }
  let u = ldexp(f32(w_hi), -21) + ldexp(f32(w_lo), -53);
  return (u - 0.5) * 1e-6;
}

// collide.rs:225-246 for one pair; offset is the querying node's position minus the other's.
fn push(i: u32, j: u32, offset: vec2<f32>) -> vec2<f32> {
  var dx = offset.x;
  var dy = offset.y;
  var l = dx * dx + dy * dy;
  if (!(l < co.d2)) {
    return vec2<f32>(0.0, 0.0);
  }
  if (dx == 0.0) {
    dx = jiggle(4u, i, j);
    l += dx * dx;
  }
  if (dy == 0.0) {
    dy = jiggle(5u, i, j);
    l += dy * dy;
  }
  let dist = sqrt(l);
  let scale = (co.reach - dist) / dist * 0.5;
  return vec2<f32>(dx * scale, dy * scale);
}

// Grid::reads (collide.rs:172-191): the buckets a query from cell c reads, in order, and how
// many candidates they hold together.
struct Reads {
  at: array<u32, 9>,
  len: u32,
  total: u32,
};

fn reads(c: vec2<i32>) -> Reads {
  var r: Reads;
  var firsts: array<u32, 3>;
  for (var row = 0u; row < 3u; row++) {
    let first = bucket_of(vec2<i32>(c.x - 1, c.y + i32(row) - 1));
    for (var t = 0u; t < 3u; t++) {
      let b = (first + t) & co.mask;
      var seen = false;
      for (var e = 0u; e < row; e++) {
        seen = seen || ((b - firsts[e]) & co.mask) < 3u;
      }
      if (!seen) {
        r.at[r.len] = b;
        r.len++;
        r.total += start[b + 1u] - start[b];
      }
    }
    firsts[row] = first;
  }
  return r;
}

// --break collide-window: the last populated candidate of each window of 256 is not resolved.
fn dropped(at: u32, total: u32) -> bool {
  return co.fault == FAULT_WINDOW && (at % WINDOW == WINDOW - 1u || at + 1u == total);
}

@compute @workgroup_size(256)
fn collide_resolve(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = id.x;
  if (i >= co.n) {
    return;
  }
  let p = nodes[i];
  var r = reads(cells[i]);
  var out = vec2<f32>(0.0, 0.0);
  var at = 0u;
  for (var k = 0u; k < r.len; k++) {
    let b = r.at[k];
    for (var q = start[b]; q < start[b + 1u]; q++) {
      let j = order[q];
      if (j != i && !dropped(at, r.total)) {
        out += push(i, j, p - nodes[j]);
      }
      at++;
    }
  }
  delta[i] = out;
}
`;var rr=`${ge}
@group(0) @binding(3) var<storage, read> counts: array<u32>;
@group(0) @binding(7) var<storage, read_write> start: array<u32>;
@group(0) @binding(8) var<storage, read_write> sums: array<u32>;

var<workgroup> tile: array<u32, 256>;

// One workgroup's exclusive Blelloch scan of tile, in place; returns the tile's total. Called
// from uniform control flow only: every barrier is reached by all 256 invocations.
fn exclusive_scan(l: u32) -> u32 {
  var offset = 1u;
  for (var d = 128u; d > 0u; d = d >> 1u) {
    workgroupBarrier();
    if (l < d) {
      tile[offset * (2u * l + 2u) - 1u] += tile[offset * (2u * l + 1u) - 1u];
    }
    offset = offset * 2u;
  }
  workgroupBarrier();
  let total = tile[255];
  workgroupBarrier();
  if (l == 0u) {
    tile[255] = 0u;
  }
  for (var d = 1u; d < 256u; d = d * 2u) {
    offset = offset >> 1u;
    workgroupBarrier();
    if (l < d) {
      let ai = offset * (2u * l + 1u) - 1u;
      let bi = offset * (2u * l + 2u) - 1u;
      let t = tile[ai];
      tile[ai] = tile[bi];
      tile[bi] += t;
    }
  }
  workgroupBarrier();
  return total;
}

@compute @workgroup_size(256)
fn scan_blocks(@builtin(workgroup_id) group: vec3<u32>, @builtin(local_invocation_index) l: u32) {
  let b = group.x * 256u + l;
  tile[l] = select(0u, counts[min(b, co.buckets - 1u)], b < co.buckets);
  let total = exclusive_scan(l);
  if (b < co.buckets) {
    start[b] = tile[l];
  }
  if (l == 0u) {
    sums[group.x] = total;
  }
}

// The chunk loops run to the uniform co.chunk and test each index inside: a loop whose trip
// count is the invocation's own would leave the barriers after it in non-uniform control flow.
@compute @workgroup_size(256)
fn scan_sums(@builtin(local_invocation_index) l: u32) {
  var folded = 0u;
  for (var k = 0u; k < co.chunk; k++) {
    let at = l * co.chunk + k;
    if (at < co.blocks) {
      folded += sums[at];
    }
  }
  tile[l] = folded;
  let total = exclusive_scan(l);
  var running = tile[l];
  for (var k = 0u; k < co.chunk; k++) {
    let at = l * co.chunk + k;
    if (at < co.blocks) {
      let v = sums[at];
      sums[at] = running;
      running += v;
    }
  }
  if (l == 0u) {
    start[co.buckets] = total;
  }
}

@compute @workgroup_size(256)
fn scan_add(@builtin(global_invocation_id) id: vec3<u32>) {
  let b = id.x;
  if (b < co.buckets) {
    start[b] += sums[b / 256u];
  }
}
`;var Dr=`${ge}
@group(0) @binding(5) var<storage, read> bucket: array<u32>;
@group(0) @binding(6) var<storage, read> arrival: array<u32>;
@group(0) @binding(7) var<storage, read> start: array<u32>;
@group(0) @binding(9) var<storage, read_write> loose: array<u32>;
@group(0) @binding(10) var<storage, read_write> order: array<u32>;

@compute @workgroup_size(256)
fn collide_place(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = id.x;
  if (i >= co.n) {
    return;
  }
  loose[start[bucket[i]] + arrival[i]] = i;
}

// The key a span is ranked by: the node index, or its mirror under --break collide-order.
fn rank_key(j: u32) -> u32 {
  if (co.fault == FAULT_ORDER) {
    return co.n - 1u - j;
  }
  return j;
}

@compute @workgroup_size(256)
fn collide_scatter(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = id.x;
  if (i >= co.n) {
    return;
  }
  let b = bucket[i];
  let lo = start[b];
  let hi = start[b + 1u];
  let mine = rank_key(i);
  var rank = 0u;
  for (var q = lo; q < hi; q++) {
    rank += select(0u, 1u, rank_key(loose[q]) < mine);
  }
  order[lo + rank] = i;
}
`;var es=0,Jt=4;function Zt(r,e,t,n){let o=Ce(t.posX,t.posY,Or(t)),s=new Float32Array(t.n*2);for(let d=0;d<t.n;d+=1)s[d*2]=Math.fround(t.posX[d]??0),s[d*2+1]=Math.fround(t.posY[d]??0);r.queue.writeBuffer(e.nodes,0,s);let i=e,a=Xt(r,i,t.n,o.buckets),l=(d,m)=>{d.rows.byteLength>i.rows.size&&(i.rows!==e.rows&&i.rows.destroy(),i={...e,rows:rs(r,d.rows.length*Jt)},a=Xt(r,i,t.n,d.buckets)),ts(r,i,d,[t.n,m,n])};return l(o,0),{delta:e.delta,nodes:e.nodes,regrid:l,destroy(){i.rows!==e.rows&&i.rows.destroy()},encode(d){r.queue.writeBuffer(e.counts,0,new Uint32Array(o.buckets));for(let{pipe:m,bind:c,groups:x}of a){let g=d.beginComputePass();T(g,m,c,x),g.end()}}}}function Qt(r,e,t){let n=v.STORAGE|v.COPY_DST|v.COPY_SRC,o=v.MAP_READ|v.COPY_DST,s=(a,l,d=n)=>r.createBuffer({label:`collide-${a}`,size:Math.max(4,l),usage:d}),i=(t.buckets+1)*4;return{frame:s("frame",64,v.UNIFORM|v.COPY_DST),nodes:s("nodes",e*8),rows:s("rows",t.rows.length*4*Jt),counts:s("counts",t.buckets*4),cells:s("cells",e*8),bucket:s("bucket",e*4),arrival:s("arrival",e*4),start:s("start",i),sums:s("sums",Qe(t.buckets).blocks*4),loose:s("loose",e*4),order:s("order",e*4),delta:s("delta",e*8),readDelta:s("read-delta",e*8,o),readOrder:s("read-order",e*4,o),readStart:s("read-start",i,o)}}function Or(r){let e=se(r).collide_radius;return e>0?e:$r.collide_radius}function rs(r,e){let t=v.STORAGE|v.COPY_DST|v.COPY_SRC;return r.createBuffer({label:"collide-rows",size:Math.max(4,e*4),usage:t})}function ts(r,e,t,n){if(t.rows.byteLength>e.rows.size)throw new R(`gpu: the collide row table holds ${e.rows.size/4} rows and the grid has ${t.rows.length}`);let[o,s,i]=n;r.queue.writeBuffer(e.rows,0,t.rows);let a=new ArrayBuffer(64),{blocks:l,chunk:d}=Qe(t.buckets);new Uint32Array(a).set([o,t.buckets,t.mask,t.rows.length,l,d,es,s,i]),new Float32Array(a).set([t.originX,t.originY,t.invSize,t.d2,t.reach],11),r.queue.writeBuffer(e.frame,0,a)}function Xt(r,e,t,n){let o=(m,c)=>[m,e[c]],s=(m,c,x,g)=>{let k=r.createComputePipeline({label:c,layout:"auto",compute:{module:r.createShaderModule({label:c,code:m}),entryPoint:c}}),_=k.getBindGroupLayout(0),E=x.map(([U,G])=>({binding:U,resource:{buffer:G}}));return{pipe:k,bind:r.createBindGroup({label:c,layout:_,entries:E}),groups:g}},i=W(t),{blocks:a}=Qe(n),l=o(0,"frame"),d=[l,o(7,"start"),o(8,"sums")];return[s(qt,"collide_hash",[l,o(1,"nodes"),o(2,"rows"),o(3,"counts"),o(4,"cells"),o(5,"bucket"),o(6,"arrival")],i),s(rr,"scan_blocks",[l,o(3,"counts"),o(7,"start"),o(8,"sums")],a),s(rr,"scan_sums",d,1),s(rr,"scan_add",d,a),s(Dr,"collide_place",[l,o(5,"bucket"),o(6,"arrival"),o(7,"start"),o(9,"loose")],i),s(Dr,"collide_scatter",[l,o(5,"bucket"),o(7,"start"),o(9,"loose"),o(10,"order")],i),s(Vt,"collide_resolve",[l,o(1,"nodes"),o(2,"rows"),o(4,"cells"),o(7,"start"),o(10,"order"),o(11,"delta")],i)]}var _l=2**-23;var en=`
struct LinkFrame {
  n: u32,
  fault: u32,
  pad0: u32,
  alpha: f32,
};

@group(0) @binding(0) var<uniform> frame: LinkFrame;
@group(0) @binding(1) var<storage, read> nodes: array<vec2<f32>>;
// The host's CSR: node i's incident edges are row_edge[row_start[i] .. row_start[i + 1]],
// ascending, which is the order graph-core's row_csr files them in.
@group(0) @binding(2) var<storage, read> row_start: array<u32>;
@group(0) @binding(3) var<storage, read> row_edge: array<u32>;
// Per edge: (lo, hi), and (distance, strength, b, 1 - b), each narrowed once from f64.
@group(0) @binding(4) var<storage, read> ends: array<vec2<u32>>;
@group(0) @binding(5) var<storage, read> geometry: array<vec4<f32>>;
@group(0) @binding(6) var<storage, read_write> delta: array<vec2<f32>>;
@group(0) @binding(7) var<storage, read> velocities: array<vec2<f32>>;

const FAULT_BIAS: u32 = 1u;

// Node i's own weight of edge e's force: 1 - b at the lower end, -b at the higher one.
// Under link-bias the two are swapped: -(1 - b) at the higher end and b at the lower.
fn weight(g: vec4<f32>, is_hi: bool) -> f32 {
  if (frame.fault == FAULT_BIAS) {
    return select(g.z, -g.w, is_hi);
  }
  return select(g.w, -g.z, is_hi);
}

// Node i's share of every edge in its row, summed in the row's order.
@compute @workgroup_size(256)
fn link_gather(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = id.x;
  if (i >= frame.n) {
    return;
  }
  var sum = vec2<f32>(0.0, 0.0);
  for (var at = row_start[i]; at < row_start[i + 1u]; at = at + 1u) {
    let e = row_edge[at];
    let pair = ends[e];
    let g = geometry[e];
    let d = (nodes[pair.y] + velocities[pair.y]) - (nodes[pair.x] + velocities[pair.x]);
    if (d.x == 0.0 && d.y == 0.0) {
      continue;
    }
    let l = sqrt(d.x * d.x + d.y * d.y);
    // alpha is the per-tick uniform: the link's strength is alpha * strength
    // (barnes_hut/link.rs:134), and the probe folded alpha = 1 into its upload. The tick
    // carries the decaying alpha here, so the same kernel serves both.
    let factor = (l - g.x) / l * g.y * frame.alpha;
    let f = d * factor;
    sum = sum + f * weight(g, pair.y == i);
  }
  delta[i] = sum;
}
`;function tn(r,e,t,n){let o=os(e.edgeLo,e.edgeHi,e.n),{ends:s,geometry:i}=ss(e,o),a=new Float32Array(e.n*2);for(let G=0;G<e.n;G+=1)a.set([e.posX[G]??0,e.posY[G]??0],G*2);r.queue.writeBuffer(n.positions,0,a);let l=new ArrayBuffer(16),d=new Uint32Array(l),m=new Float32Array(l);d[0]=e.n,d[1]=t,m[3]=1;let c=rn(r,l,v.UNIFORM),x=[o.start,o.edges,s,i].map(G=>rn(r,G,v.STORAGE)),g=[c,n.positions,...x,n.delta,n.velocities],k=r.createShaderModule({label:"link",code:en}),_=r.createComputePipeline({label:"link",layout:"auto",compute:{module:k,entryPoint:"link_gather"}}),E=g.map((G,Q)=>({binding:Q,resource:{buffer:G}})),U=r.createBindGroup({label:"link",layout:_.getBindGroupLayout(0),entries:E});return{delta:n.delta,setAlpha(G){m[3]=G,r.queue.writeBuffer(c,0,l)},encode(G){let Q=G.beginComputePass();T(Q,_,U,W(e.n)),Q.end()}}}function os(r,e,t){let n=new Uint32Array(t+1);for(let i of[r,e])for(let a of i)n[a+1]=(n[a+1]??0)+1;for(let i=0;i<t;i+=1)n[i+1]=(n[i+1]??0)+(n[i]??0);let o=n.slice(0,t),s=new Uint32Array(n[t]??0);for(let i=0;i<r.length;i+=1)for(let a of[r[i]??0,e[i]??0])s[o[a]??0]=i,o[a]=(o[a]??0)+1;return{start:n,edges:s}}function ss(r,e){let{m:t,edgeLo:n,edgeHi:o,edgeStrength:s}=r,{link_distance:i,link_strength_scale:a}=se(r),l=c=>(e.start[c+1]??0)-(e.start[c]??0),d=new Uint32Array(t*2),m=new Float32Array(t*4);for(let c=0;c<t;c+=1){let x=n[c]??0,g=o[c]??0,k=s[c]??0,_=l(x)/(l(x)+l(g));d.set([x,g],c*2),m.set([i/Math.max(.4,k),Math.min(.7,a*k),_,1-_],c*4)}return{ends:d,geometry:m}}function rn(r,e,t){let n=Math.max(16,e.byteLength),o=r.createBuffer({label:"link-input",size:n,usage:t|v.COPY_DST});return r.queue.writeBuffer(o,0,e),o}var nn=`${J}
${ye}

// The motion passes' own uniform: the node count, the integrate's decay (the f64 0.58 of
// params.rs:73 at the frozen set), the gravity and this tick's alpha, each narrowed once by
// the host's Float32Array store. Separate from the charge Frame because the motion passes are
// a different dispatch with a different uniform surface; the guard reads frame.n, the charge
// Frame's own, and motion.n mirrors it.
struct MotionFrame {
  n: u32,
  decay: f32,
  gravity: f32,
  alpha: f32,
};

// The centre's shift, as two f32s: the host's f64 mean (sim.rs:236) narrowed once. Two
// f32s rather than a vec2<f32> because a uniform binding is a 16-byte block in this pass.
struct ShiftFrame {
  x: f32,
  y: f32,
  pad0: f32,
  pad1: f32,
};

@group(0) @binding(2) var<uniform> motion: MotionFrame;
@group(0) @binding(3) var<storage, read_write> velocities: array<vec2<f32>>;
@group(0) @binding(4) var<storage, read> delta: array<vec2<f32>>;
@group(0) @binding(5) var<storage, read_write> positions: array<vec2<f32>>;
@group(0) @binding(6) var<storage, read> pins: array<vec2<f32>>;
@group(0) @binding(7) var<uniform> shift: ShiftFrame;
// The collide pass's per-node increment, merged into the velocities by integrate. Zero
// when collide is off, so the same kernel serves both.
@group(0) @binding(8) var<storage, read> collideDelta: array<vec2<f32>>;
// The collide's input: collide::apply projects p = x + v before it builds its grid
// (particle_mesh/motion.rs:136-149), after the centre has shifted x.
@group(0) @binding(9) var<storage, read_write> projected: array<vec2<f32>>;

// step::merge's velocity half (motion.rs:51-63): v = vx[i], then v += delta[i]. One
// invocation per node, each writing only its own output.
@compute @workgroup_size(256)
fn velocity_merge(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = id.x;
  if (i >= frame.n) {
    return;
  }
  velocities[i] = velocities[i] + delta[i];
}

// Sim::integrate (motion.rs:64-66 and :86-93), both halves in one node's expression: the
// collide's delta is merged onto the velocity first (motion.rs:152-154, the collided half
// of integrate), then the velocity is decayed, or zeroed when the axis is pinned; the
// position is placed at the pin, or moved by the velocity. The pin is NaN for "no pin" \u2014 the
// CPU's None \u2014 per axis. The collide delta is zero when collide is off, so the same kernel
// serves both.
@compute @workgroup_size(256)
fn integrate(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = id.x;
  if (i >= frame.n) {
    return;
  }
  let p = positions[i];
  // gravity::apply (session/gravity.rs) runs after collide's projection and before its merge
  // (particle_mesh.rs:194-197), in x.js's order, and is skipped at zero: (0 - x) * 0.0 is a
  // signed zero that would change the bytes.
  var v = velocities[i];
  if (motion.gravity > 0.0) {
    v = v + (vec2<f32>(0.0, 0.0) - p) * motion.gravity * motion.alpha;
  }
  v = v + collideDelta[i];
  let pin = pins[i];
  let free = vec2<bool>(is_nan(pin.x), is_nan(pin.y));
  let decayed = select(vec2<f32>(0.0, 0.0), v * motion.decay, free);
  velocities[i] = decayed;
  positions[i] = select(pin, p + decayed, free);
}

// The NaN test on the bits: WGSL has no isnan, and a float comparison x != x may be folded
// away, since the spec lets an implementation assume no NaN reaches an expression.
fn is_nan(x: f32) -> bool {
  return (bitcast<u32>(x) & 0x7fffffffu) > 0x7f800000u;
}

// Collide's projection (particle_mesh/motion.rs:136-149): p = x + v, pins ignored.
@compute @workgroup_size(256)
fn project(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = id.x;
  if (i >= frame.n) {
    return;
  }
  projected[i] = positions[i] + velocities[i];
}

// Sim::center's shift half (motion.rs:109-113): x[i] = x[i] - by, with the host's mean.
@compute @workgroup_size(256)
fn centre_shift(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = id.x;
  if (i >= frame.n) {
    return;
  }
  positions[i] = positions[i] - vec2<f32>(shift.x, shift.y);
}
`;var Nl=1-.42,is=1;function sn(r,e,t=is){let n=0,o=0;for(let s=0;s<e;s+=1)n+=r[2*s]??0,o+=r[2*s+1]??0;return{dx:n/e*t,dy:o/e*t}}function an(r,e,t,n){let o=r.createShaderModule({label:"motion",code:nn}),s=tr(r,o,"velocity_merge","motion-merge"),i=tr(r,o,"integrate","motion-integrate"),a=tr(r,o,"centre_shift","motion-centre"),l=tr(r,o,"project","motion-project"),d=on(r,"motion-frame",64,_=>{_[0]=t}),m=new ArrayBuffer(16);new Uint32Array(m)[0]=t;let c=new Float32Array(m);c[1]=n.decay,c[2]=n.gravity,c[3]=1;let x=on(r,"motion-uniform",16,_=>{_.set(new Uint32Array(m))}),g=r.createBuffer({label:"motion-shift",size:16,usage:v.UNIFORM|v.COPY_DST}),k=new Map;return{setAlpha(_){c[3]=_,r.queue.writeBuffer(x,0,m)},merge(_,E){let U=k.get(E);U===void 0&&(U=r.createBindGroup({label:"motion-merge",layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:d}},{binding:3,resource:{buffer:e.velocities}},{binding:4,resource:{buffer:E}}]}),k.set(E,U));let G=_.beginComputePass();T(G,s,U,W(t)),G.end()},centre(_,E){let U=new ArrayBuffer(16),G=new Float32Array(U);G[0]=E.dx,G[1]=E.dy,r.queue.writeBuffer(g,0,U);let Q=r.createBindGroup({label:"motion-centre",layout:a.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:d}},{binding:5,resource:{buffer:e.positions}},{binding:7,resource:{buffer:g}}]}),ke=_.beginComputePass();T(ke,a,Q,W(t)),ke.end()},project(_){let E=r.createBindGroup({label:"motion-project",layout:l.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:d}},{binding:3,resource:{buffer:e.velocities}},{binding:5,resource:{buffer:e.positions}},{binding:9,resource:{buffer:e.projected}}]}),U=_.beginComputePass();T(U,l,E,W(t)),U.end()},integrate(_){let E=r.createBindGroup({label:"motion-integrate",layout:i.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:d}},{binding:2,resource:{buffer:x}},{binding:3,resource:{buffer:e.velocities}},{binding:5,resource:{buffer:e.positions}},{binding:6,resource:{buffer:e.pins}},{binding:8,resource:{buffer:e.collideDelta}}]}),U=_.beginComputePass();T(U,i,E,W(t)),U.end()}}}function tr(r,e,t,n){return r.createComputePipeline({label:n,layout:"auto",compute:{module:e,entryPoint:t}})}function on(r,e,t,n){let o=new ArrayBuffer(t),s=new Uint32Array(o),i=new Float32Array(o);n(s,i);let a=r.createBuffer({label:e,size:t,usage:v.UNIFORM|v.COPY_DST});return r.queue.writeBuffer(a,0,o),a}function ln(r,e,t,n){let o=Br(r,e,t,4),s=e*8,i=v.STORAGE|v.COPY_SRC|v.COPY_DST,a=v.MAP_READ|v.COPY_DST,l=r.createBuffer({label:"velocities",size:s,usage:i});r.queue.writeBuffer(l,0,new Float32Array(e*2));let d=r.createBuffer({label:"pins",size:s,usage:i});return r.queue.writeBuffer(d,0,new Float32Array(e*2).fill(NaN)),{...o,velocities:l,pins:d,linkDelta:r.createBuffer({label:"link-delta",size:s,usage:i}),collide:Qt(r,e,n),readPositions:r.createBuffer({label:"read-positions",size:s,usage:a})}}function dn(r){Lr(r),r.velocities.destroy(),r.pins.destroy(),r.linkDelta.destroy(),Object.values(r.collide).forEach(e=>e.destroy()),r.readPositions.destroy()}var un=["tick-decay","tick-order","params"];function mn(r,e,t){if(t!==void 0&&!un.includes(t))throw new R(`--break ${t}: the tick faults are ${un.join(", ")}`);let n=t==="params"?{...e,law:void 0}:e,o=se(n),s=ln(r,n.n,n.side,Ce(n.posX,n.posY,Or(n))),{nodes:i,velocities:a,pins:l}=s,d=tn(r,n,0,{positions:i,velocities:a,delta:s.linkDelta,read:s.readPositions}),m=Yt(r,s,n,0),c=Zt(r,s.collide,n,0),x=t==="tick-decay"?1:o.velocity_decay,g={positions:i,velocities:a,pins:l,collideDelta:c.delta,projected:c.nodes},k=an(r,g,n.n,{decay:x,gravity:o.gravity});return{device:r,fixture:n,buffers:s,link:d,charge:m,collide:c,motion:k,linkFirst:t!=="tick-order",law:o}}function Wr(r){r.collide.destroy(),dn(r.buffers)}async function fn(r,e){let{device:t,fixture:n,motion:o,collide:s,law:i}=r,a=await Be(r,r.buffers.nodes),l=cn(a,n.n),d=e.placed??e.tick===0,m=n.n>1&&i.distance_max>0,c=d?n:Je(l.posX,l.posY,n.side,i.distance_max),x=m?c:null,g=i.collide_radius>0,k=t.createCommandEncoder();if(as(r,k,x,e.alpha),o.centre(k,sn(a,n.n,i.center_strength)),g&&o.project(k),t.queue.submit([k.finish()]),g){let E=cn(await Be(r,s.nodes),n.n);s.regrid(Ce(E.posX,E.posY,i.collide_radius),e.tick)}o.setAlpha(e.alpha);let _=t.createCommandEncoder();g&&s.encode(_),o.integrate(_),t.queue.submit([_.finish()])}async function Be(r,e){let{device:t,buffers:n}=r,o=t.createCommandEncoder();o.copyBufferToBuffer(e,0,n.readPositions,0,n.readPositions.size),t.queue.submit([o.finish()]),await n.readPositions.mapAsync(qe.READ);let s=new Float32Array(n.readPositions.getMappedRange().slice(0));return n.readPositions.unmap(),s}function as(r,e,t,n){let o=()=>{r.link.setAlpha(n),r.link.encode(e),r.motion.merge(e,r.link.delta)};r.linkFirst&&o(),t!==null&&(r.charge.place(t,n),r.charge.encodeDeposit(e,!1),r.charge.encodeTransform(e),r.motion.merge(e,r.charge.delta)),r.linkFirst||o()}function cn(r,e){let t=new Float64Array(e),n=new Float64Array(e);for(let o=0;o<e;o+=1)t[o]=r[2*o]??0,n[o]=r[2*o+1]??0;return{posX:t,posY:n}}var yn={name:void 0},ls=["swiftshader","llvmpipe","lavapipe"];function gn(r,e){return async(t,n)=>{let o=await Ve(r,n,{n:t,side:Ur(t)}),s=ds(o.adapter);if(n==="hardware"&&s!==null)throw o.device.destroy(),new R(`asked for a hardware adapter and the browser offered a software one: ${s}`);return us(o.device,o.marks,e)}}function ds(r){let e=r.info??{},t=[e.vendor,e.architecture,e.device,e.description].filter(o=>!!o).join(" "),n=ls.find(o=>t.toLowerCase().includes(o));return n!==void 0?`${n} (${t})`:Gr(r)?`a fallback adapter (${t||"no info"})`:null}function us(r,e,t){let n=null,o=!0,s=()=>{if(n===null)throw new R("gpu: no rig is loaded");return n};return{marks:e,lost:r.lost.then(i=>i.message||"the device was lost"),async load(i){n!==null&&Wr(n),n=null,n=await pn(r,()=>mn(r,Mt(i.graph,i.law),t)),r.queue.writeBuffer(n.buffers.velocities,0,cs(i.vx,i.vy)),r.queue.writeBuffer(n.buffers.pins,0,i.pins),o=!0},pin(i,a){r.queue.writeBuffer(s().buffers.pins,i*8,Float32Array.from(a??[NaN,NaN]))},unpinAll(){let i=s().fixture.n;r.queue.writeBuffer(s().buffers.pins,0,new Float32Array(i*2).fill(NaN))},async tick(i){let a={...i,placed:o};o=!1,await pn(r,()=>fn(s(),a))},async read(i){let a=await Be(s(),s().buffers.nodes),l=i?await Be(s(),s().buffers.velocities):null;return{x:a,v:l}},destroy(){n!==null&&Wr(n),n=null,r.destroy()}}}async function pn(r,e){r.pushErrorScope("validation");let t=await Promise.resolve().then(e).then(o=>({value:o}),o=>({error:o})),n=await r.popErrorScope();if(n!==null)throw new Error(`gpu: validation error: ${n.message}`);if("error"in t)throw t.error;return t.value}function cs(r,e){let t=new Float32Array(r.length*2);for(let n=0;n<r.length;n+=1)t[2*n]=r[n]??0,t[2*n+1]=e[n]??0;return t}var Hr=new WeakSet;async function hn(r,e,t){if(e.calls.requireLive(),!e.mesh)throw new V("gpuMesh() drives a particle_mesh session, and this one ticks barnes_hut");if(e.calls.driven||Hr.has(r))throw new V("a GPU mesh already drives this session");Hr.add(r);try{let n=t.host??(typeof navigator>"u"?{}:navigator),o=await $t(ms(r,e),t,gn(n,yn.name));if(!e.calls.live)throw o.abandon(),new V("the session was released while the device was opening");return e.calls.drive(!0),o}finally{Hr.delete(r)}}function ms(r,e){let t=n=>e.calls.lift(n);return{positions:()=>r.positions(),velocities:()=>r.velocities(),edges:()=>Ut(e.loaded,e.id),params:()=>r.params(),alpha:()=>r.alpha,reheat:n=>{t(()=>{r.reheat(n)})},pin:(n,o,s)=>{t(()=>{r.pin(n,o,s)})},unpin:n=>{t(()=>{r.unpin(n)})},unpinAll:()=>{t(()=>{r.unpinAll()})},setParams:n=>{t(()=>{r.setParams(n)})},grow:n=>{t(()=>{r.grow(n)})},tick:n=>t(()=>r.tick(n)),detach:()=>{e.calls.drive(!1)}}}var Le=class{#r;#t;#n;#e;#s;#o;#i=null;constructor(e,t,n,o={}){this.#r=e,this.#t=t,this.#n=Rt(e,t,o),this.#e=new je(e,this.#n),this.#s=new ze(e,this.#n),this.#o=o.engine==="particle_mesh",n!==void 0&&Gt(()=>{this.setParams(n)},()=>{this.release()})}get id(){return this.#n}get graph(){return this.#t}get released(){return!this.#e.live}tick(e){let t=Se(e,"ticks");this.#e.requireLive(),this.#l(o=>o.assertFinite());let n=this.#e.call("gm_force_session_tick",o=>o.gm_force_session_tick(y(this.#n),y(t)));if(this.#s.forget(),n!==1&&n!==2)throw new D(`gm_force_session_tick answered ${String(n)}, which is not a status`);return{status:n===2?"settled":"running",alpha:this.#e.alpha(),ticksRun:t}}get alpha(){return this.#e.alpha()}pin(e,t,n){let o=Se(e,"row");this.#e.call("gm_force_session_pin",s=>s.gm_force_session_pin(y(this.#n),y(o),t,n))}drag(e,t,n){this.pin(e,t,n)}unpin(e){let t=Se(e,"row");this.#e.call("gm_force_session_unpin",n=>n.gm_force_session_unpin(y(this.#n),y(t)))}unpinAll(){this.#e.call("gm_force_session_unpin_all",e=>e.gm_force_session_unpin_all(y(this.#n)))}reheat(e){this.#e.call("gm_force_session_reheat",t=>t.gm_force_session_reheat(y(this.#n),e))}setParams(e){let t=St(this.params(),e),{exports:n}=this.#r;Et(n,t,o=>this.#e.call("gm_force_session_set_params",()=>n.gm_force_session_set_params(y(this.#n),o,oe)))}params(){let e=this.#e.call("gm_force_session_params",t=>t.gm_force_session_params(y(this.#n)));return Ke(ce(this.#r.exports,e))}positions(){return this.#e.requireLive(),this.#l(e=>e.read())}velocities(){return this.#e.requireLive(),this.#l(e=>e.readVelocities())}grow(e){try{this.#e.call("gm_force_session_grow",t=>t.gm_force_session_grow(this.#e.wireId,y(e)))}catch(t){throw!(t instanceof D)||t.code!==N?t:new $(`graph handle ${String(e)} is not live`,N)}this.#s.forget()}release(){this.#e.call("gm_force_session_release",e=>e.gm_force_session_release(y(this.#n))),this.#s.forget(),this.#e.close(),this.#i?.abandon()}async gpuMesh(e={}){let t={calls:this.#e,loaded:this.#r,id:this.#n,mesh:this.#o};return this.#i=await hn(this,t,e),this.#i.mesh}#l(e){try{return e(this.#s)}catch(t){throw t instanceof te?this.#e.dead():t}}};var fs=new Set([C.NodeX,C.NodeY,C.NodeR,C.NodeW,C.NodeH,C.NodeZ,C.EdgePts]);function ps(r,e,t){switch(e){case C.NodeX:case C.NodeY:return!0;case C.NodeR:return r==="Circle";case C.NodeW:case C.NodeH:return r==="Box";case C.NodeZ:return t===1;default:return!1}}function ys(r,e){switch(e){case C.EdgeSource:case C.EdgeTarget:return!0;case C.EdgeOffsets:case C.EdgePts:return r==="Polyline"||r==="Curve";case C.EdgeCurveDegree:return r==="Curve";default:return!1}}function gs(r,e,t,n=0){return ps(r,t,n)||ys(e,t)}var hs=new Set(Object.values(C));function bn(r){return hs.has(r)}var nr=class{#r;#t=0;#n=new Map;constructor(e){this.#r=e}get epoch(){return this.#t}bump(){this.#t+=1}get(e,t,n,o,s=0){if(!gs(n,o,t,s))return null;let i=w("gm_column_ptr",()=>this.#r.gm_column_ptr(e,t)),a=w("gm_column_len",()=>this.#r.gm_column_len(e,t)),l=`${e}:${t}`,d=this.#r.memory.buffer,m=this.#n.get(l);if(m&&m.epoch===this.#t&&m.ptr===i&&m.len===a&&m.view.buffer===d)return m.view;let c=this.#e(i,a,t);return this.#n.set(l,{epoch:this.#t,ptr:i,len:a,view:c}),c}#e(e,t,n){let o=fs.has(n),s=o?Float32Array.BYTES_PER_ELEMENT:Uint32Array.BYTES_PER_ELEMENT,i=this.#r.memory.buffer,a=`column ${String(n)}`;if(e===0&&t>0)throw new L(`${a} answered (0, ${String(t)}): a present-but-empty column is (0, 0), and 0 is never a column's address`);if(e%4!==0)throw new L(`${a} answered pointer ${String(e)}, which is not 4-aligned`);if(e+t*s>i.byteLength)throw new L(`${a} answered (${String(e)}, ${String(t)}), past the end of ${String(i.byteLength)} bytes`);return o?new Float32Array(i,e,t):new Uint32Array(i,e,t)}forget(e){let t=`${e}:`;for(let n of this.#n.keys())n.startsWith(t)&&this.#n.delete(n)}};var wn=15;function bs(r){if(!Number.isInteger(r.helpers)||r.helpers<0||r.helpers>wn)throw new ue(`options.threads.helpers must be an integer in 0..${wn}, got ${String(r.helpers)}`);if(typeof r.spawn!="function")throw new ue("options.threads.spawn must be a function");if(r.flags!==void 0&&(!Number.isInteger(r.flags)||r.flags<0||r.flags>1))throw new ue(`options.threads.flags must be 0 or 1, got ${String(r.flags)}`)}function _n(r){if(r!==void 0){if(typeof r!="object"||r===null||Array.isArray(r))throw new ue(`options must be an object or undefined, got ${Array.isArray(r)?"an array":typeof r}`);for(let e of Object.keys(r))if(e!=="exec"&&e!=="threads")throw new ue(`unknown option "${e}"`);if(r.exec!==void 0&&r.exec!=="auto")throw new ue(`options.exec must be "auto" this phase, got ${JSON.stringify(r.exec)} (docs/decisions/compute-tiers.md)`);r.threads!==void 0&&bs(r.threads)}}var xn={buffer:"ingest",call:"gm_build",payload:"text",refusal:"gm_build refused the ingest buffer",refuse:(r,e)=>new fe(r,e)},vn={buffer:"contract",call:"gm_build_contract",payload:"text",refusal:"gm_build_contract refused the contract document",refuse:(r,e)=>new Ne(r,e)},An={buffer:"columns",call:"gm_build_columns",payload:"bytes",refusal:"gm_build_columns refused the columnar document",refuse:(r,e)=>new _e(r,e)};function kn(r,e,t){let n=w("gm_alloc",()=>r.gm_alloc(y(t)));if(n===0)throw new fe(`gm_alloc could not reserve the ${e.buffer} buffer`,S(r));return n}function ws(r){return typeof SharedArrayBuffer<"u"&&r instanceof SharedArrayBuffer}function _s(r,e){let t=r.payload==="bytes";if(!(t?e instanceof Uint8Array:typeof e=="string"))throw r.refuse(`the ${r.buffer} document must be ${t?"a Uint8Array":"a string"}, got ${typeof e}`)}function xs(r,e,t,n){_s(t,n);let o=typeof n=="string"&&!ws(r.memory.buffer)?vs(r,t,n):void 0,{ptr:s,len:i}=o??As(r,t,n);return{ptr:s,len:i,free:()=>{w("gm_free",()=>r.gm_free(s,i)),e.bump()}}}function vs(r,e,t){let n=y(t.length),o=kn(r,e,n);if(Ar.encodeInto(t,new Uint8Array(r.memory.buffer,o,n)).read===n)return{ptr:o,len:n};w("gm_free",()=>r.gm_free(o,n))}function As(r,e,t){let n=typeof t=="string"?Ar.encode(t):t,o=y(n.length),s=kn(r,e,o);return new Uint8Array(r.memory.buffer,s,o).set(n),{ptr:s,len:o}}function Ae({exports:r,views:e},t,n){let o=xs(r,e,n,t),s;try{if(s=w(n.call,()=>r[n.call](o.ptr,o.len)),e.bump(),s===0)throw n.refuse(n.refusal,S(r))}catch(i){try{o.free()}catch{}throw i}return o.free(),s}var or="is not well-formed: a lone surrogate cannot be encoded as UTF-8 and would read back as a different id (U+FFFD), so the document is refused instead",ie=class extends B{field;constructor(e,t){super(`\`${e}\` ${t}`),this.field=e}},ks=new TextEncoder;function zr(r){return 32+4*(r+1)}function jr(r,e){let t=zr(r)+e;return t+(8-t%8)%8}function Pn(r,e){let t=new Uint32Array(r.length),n=new Uint32Array(r.length+1),o=0;for(let[s,i]of r.entries())n[s]=o,t[s]=e(i,s),o+=t[s];return n[r.length]=o,{widths:t,table:{offsets:n,blobBytes:o}}}function Sn(r,e,t,n){let o=n.reduce((a,l)=>a+l,0),s=Ss(t),i=ks.encodeInto(s,r.subarray(e,e+o));if(i.read!==s.length||i.written!==o)throw new ie("string table","encoded to a length other than it measured")}function En(r){for(let e of r)for(let t=0;t<e.length;t+=1)if(e.charCodeAt(t)>127)return!1;return!0}function Rn(r){return r.length}function Gn(r,e){if(!r.isWellFormed())throw new ie(`strings[${e}]`,or);return Fn(r)}function Fn(r){let e=0;for(let t=0;t<r.length;t+=1){let n=r.charCodeAt(t);n<128?e+=1:n<2048?e+=2:n<55296||n>=57344?e+=3:n<56320&&Ps(r,t+1)?(e+=4,t+=1):e+=3}return e}function Ps(r,e){let t=r.charCodeAt(e);return t>=56320&&t<57344}function Ss(r){return r.join("")}var Cn=4294967295,Bn=826494279,Kr=827870535,Es=1,Rs=32,Ie=8,he=8,Gs=new Uint8Array(new Uint16Array([1]).buffer)[0]===1;function sr(r){return Fs(r,Gs)}function Fs(r,e){Cs(r);let t=En(r.strings),{widths:n,table:o}=Pn(r.strings,t?Rn:Gn),s=new Uint8Array(Us(r,o.blobBytes));return Sn(s,zr(r.strings.length),r.strings,n),Is(s,r,o,e),s}function Us(r,e){let t=(Ie*r.weights.length+he*r.strengths.length)*4,n=r.weights.length+r.versions.length+r.strengths.length;return jr(r.strings.length,e)+8*n+t}function Yr(r,e,t){if(e!==t)throw new B(`\`${r}\` holds ${e} cells, but this document needs ${t}`)}function Cs(r){let e=r.weights.length,t=r.strengths.length;Yr("versions",r.versions.length,e),Yr("nodeCells",r.nodeCells.length,Ie*e),Yr("edgeCells",r.edgeCells.length,he*t)}function Bs(r,e,t){let n=[e.magic??Bn,Es,e.weights.length,e.strengths.length,e.strings.length,t,0,0],o=new DataView(r.buffer);n.forEach((s,i)=>o.setUint32(4*i,s,!0))}function Ls(r,e,t,n){let o=e,s=n?null:new DataView(r.buffer);for(let i of t)s===null?new Float64Array(r.buffer,o,i.length).set(i):i.forEach((a,l)=>s.setFloat64(o+8*l,a,!0)),o+=8*i.length}function Un(r,e,t,n){let o=e,s=n?null:new DataView(r.buffer);for(let i of t)s===null?new Uint32Array(r.buffer,o,i.length).set(i):i.forEach((a,l)=>s.setUint32(o+4*l,a,!0)),o+=4*i.length}function Is(r,e,t,n){Bs(r,e,t.blobBytes),Un(r,Rs,[t.offsets],n);let o=jr(e.strings.length,t.blobBytes),s=o+8*(e.weights.length+e.versions.length+e.strengths.length);Ls(r,o,[e.weights,e.versions,e.strengths],n),Un(r,s,[e.nodeCells,e.edgeCells],n)}var ir=class{strings=[];index=new Map;intern(e,t,n,o){let s=this.index.get(o);if(s!==void 0)return s;if(!o.isWellFormed())throw new ie(Ln(e,n,t),or);let i=this.strings.length;return this.strings.push(o),this.index.set(o,i),i}optional(e,t,n,o){return o===null?Cn:this.intern(e,t,n,o)}nodeCells(e,t,n,o){n[t]=this.intern("nodes","id",t,e.id),n[o+t]=this.intern("nodes","kind",t,e.kind),n[2*o+t]=this.optional("nodes","database_id",t,e.database_id),n[3*o+t]=this.intern("nodes","source",t,e.source),n[4*o+t]=this.intern("nodes","label",t,e.label),n[5*o+t]=this.optional("nodes","group",t,e.group),n[6*o+t]=this.optional("nodes","icon",t,e.icon),n[7*o+t]=e.has_note?1:0}edgeCells(e,t,n,o){let s=n.length/he,i=o.get(e.source),a=o.get(e.target);if(i===void 0||a===void 0)throw new ie(Ln("edges",t,i===void 0?"source":"target"),"names no node");n[t]=this.intern("edges","id",t,e.id),n[s+t]=i,n[2*s+t]=a,this.edgeTail(e,t,n)}edgeCellsByName(e,t,n){let o=n.length/he;n[t]=this.intern("edges","id",t,e.id),n[o+t]=this.intern("edges","source",t,e.source),n[2*o+t]=this.intern("edges","target",t,e.target),this.edgeTail(e,t,n)}edgeTail(e,t,n){let o=n.length/he;n[3*o+t]=this.intern("edges","kind",t,e.kind),n[4*o+t]=this.intern("edges","label",t,e.label),n[5*o+t]=this.optional("edges","record_id",t,e.record_id),n[6*o+t]=e.directed?1:0,n[7*o+t]=e.child_first?1:0}};function Ln(r,e,t){return`${r}[${e}].${t}`}function Vr(r){let e=new ir,t=r.nodes.length,n=r.edges.length,o=new Uint32Array(Ie*t),s=new Uint32Array(he*n);for(let[i,a]of r.nodes.entries())e.nodeCells(a,i,o,t);for(let[i,a]of r.edges.entries())e.edgeCellsByName(a,i,s);return sr({strings:e.strings,nodeCells:o,edgeCells:s,weights:qr(r.nodes,"weight"),versions:qr(r.nodes,"version"),strengths:qr(r.edges,"strength"),magic:Kr})}function qr(r,e){let t=new Float64Array(r.length);for(let[n,o]of r.entries())t[n]=o[e];return t}var $s={buffer:"batch",call:"gm_build",payload:"text",refusal:"gm_graph_extend refused the batch",refuse:(r,e)=>e===N?new $(r,e):new fe(r,e)},Ms={buffer:"batch",call:"gm_build",payload:"bytes",refusal:"gm_graph_extend_columns refused the batch",refuse:(r,e)=>e===N?new $(r,e):new _e(r,e)};function In(r){return Array.isArray(r?.nodes)&&Array.isArray(r?.edges)}function $n({exports:r,views:e,kinds:t},n,o){if(!In(o))throw new fe("the batch must be an object with a nodes array and an edges array");let s=y(n),i={...r,gm_build:(l,d)=>w("gm_graph_extend",()=>r.gm_graph_extend(s,l,d))},a=JSON.stringify({version:1,nodes:o.nodes,edges:o.edges});Ae({exports:i,views:e},a,$s),t.delete(n)}function Mn({exports:r,views:e,kinds:t},n,o){if(!In(o))throw new _e("the batch must be an object with a nodes array and an edges array");let s=y(n),i={...r,gm_build:(a,l)=>w("gm_graph_extend_columns",()=>r.gm_graph_extend_columns(s,a,l))};Ae({exports:i,views:e},Vr(o),Ms),t.delete(n)}var Ns=new TextDecoder("utf-8",{fatal:!0}),Ts=["int","float","bool"];function Tn(r){let e=new DataView(r.buffer,r.byteOffset,r.byteLength);if(r.byteLength<4)throw new RangeError(`layout parameter schema is ${r.byteLength} bytes, too short to be one`);let t=e.getUint32(0,!0),n=[],o=4;for(let s=0;s<t;s+=1){let i=Nn(e,r,o);o=i.next;let a=e.getUint8(o),l=Ts[a];if(l===void 0)throw new RangeError(`parameter ${i.text}: kind tag ${a} is not one of 0, 1, 2`);o+=1;let d=e.getFloat64(o,!0),m=e.getFloat64(o+8,!0),c=e.getFloat64(o+16,!0),x=e.getFloat64(o+24,!0);o+=32;let g=Nn(e,r,o);o=g.next,n.push({name:i.text,kind:l,min:d,max:m,default:c,step:x,doc:g.text})}return n}function Dn(r,e){let t=new Map(r.map(s=>[s.name,s]));for(let s of Object.keys(e))if(!t.has(s))throw new RangeError(`"${s}" is not a parameter this layout publishes (${r.map(i=>i.name).join(", ")||"it publishes none"})`);let n=new Uint8Array(r.length*8),o=new DataView(n.buffer);return r.forEach((s,i)=>{let a=e[s.name],l=a===void 0?s.default:a;if(typeof l=="boolean"){o.setFloat64(i*8,l?1:0,!0);return}if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`${s.name} is ${Ds(l)}, not a finite number`);o.setFloat64(i*8,l,!0)}),n}function Ds(r){return typeof r=="number"?`${r}`:`${typeof r} ${String(r)}`}function Nn(r,e,t){if(t+4>e.byteLength)throw new RangeError("layout parameter schema ended inside a length");let n=r.getUint32(t,!0),o=t+4;if(o+n>e.byteLength)throw new RangeError("layout parameter schema ended inside a string");return{text:Ns.decode(e.subarray(o,o+n)),next:o+n}}var ar=class{#r=new Map;read(e,t,n){let o=this.#r.get(t);if(o!==void 0)return o;let s=w("gm_layout_params",()=>e.gm_layout_params(y(n)));if(s===0)throw new H(`gm_layout_params(${t}) refused (${I(S(e))})`);let i=Tn(ce(e,s));return this.#r.set(t,i),i}};function On(r,e,t){let n=t.values===void 0?new Uint8Array(0):Dn(t.specs,t.values),o=y(n.byteLength),s=o===0?0:Os(r,n,o);try{let i=w("gm_run",()=>r.gm_run(y(t.handle),y(t.layoutIndex),y(s),o));if(e.bump(),i!==1)throw Ws(t.handle,S(r))}finally{o!==0&&(w("gm_free",()=>r.gm_free(y(s),o)),e.bump())}}function Os(r,e,t){let n=w("gm_alloc",()=>r.gm_alloc(t));if(n===0)throw new H(`gm_alloc could not reserve the params buffer (${I(S(r))})`,S(r));return new Uint8Array(r.memory.buffer,n,t).set(e),n}function Ws(r,e){return e===N?new $(`handle ${r} is not live`,e):new H(`gm_run refused (${I(e)})`,e)}var lr=class{#r=null;#t=null;#n=null;layouts(e){return[...this.#e(e).keys()]}layoutIndex(e,t){let n=this.#e(e).get(t);if(n===void 0)throw new H(`unknown layout id "${t}"`);return n}posts(e){return[...this.#s(e).keys()]}postIndex(e,t){let n=this.#s(e).get(t);if(n===void 0)throw new pe(`unknown post id "${t}"`);return n}analyses(e){return[...this.#o(e).keys()]}analysisIndex(e,t){let n=this.#o(e).get(t);if(n===void 0)throw new M(`unknown analysis id "${t}"`);return n}#e(e){return this.#r??=He(e,"gm_layout_count","gm_layout_id",Xr(H)),this.#r}#s(e){return this.#t??=He(e,"gm_post_count","gm_post_id",Xr(pe)),this.#t}#o(e){return this.#n??=He(e,"gm_analysis_count","gm_analysis_id",Xr(M)),this.#n}};function Xr(r){return(e,t)=>new r(e,t)}async function Wn(r,e){let t=await(e?.threads===void 0?mt(r):yt(r,e.threads));return{exports:t,views:new nr(t),registries:new lr,kinds:new Map,params:new ar}}function dr(r,e){let t=0;for(;t<r.length&&t<e.length;){let n=Hn(r,t),o=Hn(e,t);if(n!==o)return n<o?-1:1;t+=n>65535?2:1}return Math.sign(r.length-e.length)}function Hn(r,e){let t=r.codePointAt(e)??0;return t>=55296&&t<=57343?65533:t}function zn(r){return typeof r=="number"&&Number.isInteger(r)&&r>=0&&r<=4294967295}function Hs(r,e,t){let n=r[e];if(n!==void 0){if(typeof n!="boolean")throw new M(`${t}: ${e} is not a boolean`);return n}}function zs(r,e,t){let n=r[e];if(n!==void 0){if(typeof n!="number"||!Number.isFinite(n))throw new M(`${t}: ${e} is not a finite number`);return n}}function js(r,e,t){let n=r[e];if(n!==void 0){if(!zn(n))throw new M(`${t}: ${e} is not a u32 (an integer in 0..0xffffffff)`);return n}}function Ys(r,e){let t=Object.keys(r);for(let[n,o]of t.entries()){let s=t[n-1];if(s===void 0||s===o)continue;if(dr(s,o)>=0)throw new M(`${e}: keys are not in ascending byte order, "${s}" came before "${o}" (docs/contract/wasm-abi.md ANALYSIS, so two runs stay byte-comparable; D7)`)}}function Ks(r,e,t){if(e==="u32"){if(!r.every(zn))throw new M(`${t}: values must be u32 (integers in 0..0xffffffff) for kind "u32"`);return}if(!r.every(Number.isFinite))throw new M(`${t}: values must be finite f64 for kind "f64"`)}function Jr(r,e){let t=JSON.parse(r);if(typeof t!="object"||t===null)throw new M(`${e}: the result is not a JSON object`);let n=t;Ys(n,e);let{id:o,kind:s,nodeCount:i,values:a}=n;if(o!==e)throw new M(`${e}: the motor answered for "${String(o)}"`);if(s!=="f64"&&s!=="u32")throw new M(`${e}: unknown value kind ${JSON.stringify(s)}`);if(!Array.isArray(a)||a.some(m=>typeof m!="number"))throw new M(`${e}: values is not an array of numbers`);let l=a;if(i!==l.length)throw new M(`${e}: nodeCount ${String(i)} but ${l.length} values`);return Ks(l,s,e),{id:o,kind:s,nodeCount:l.length,values:l,converged:Hs(n,"converged",e),modularity:zs(n,"modularity",e),max:js(n,"max",e)}}var qs=["Point","Circle","Box"],Vs=["Line","Polyline","Curve"];function jn(r,e,t){let n=w("gm_geometry_kind",()=>r.gm_geometry_kind(y(e))),o=w("gm_edge_geometry_kind",()=>r.gm_edge_geometry_kind(y(e))),s=w("gm_dim",()=>r.gm_dim(y(e))),i=qs[n],a=Vs[o];if(i===void 0||a===void 0)throw new H(`${t}: unknown geometry tag (node ${n}, edge ${o})`);if(s!==0&&s!==1)throw new H(`${t}: unknown dim ${s}`);return{nodeKind:i,edgeKind:a,dim:s}}function Yn(r,e,t){let n=jn(r.exports,e,t);return r.kinds.set(e,n),{nodeKind:n.nodeKind,edgeKind:n.edgeKind,dim:n.dim}}function Xs(r,e,t,n){let{exports:o,views:s}=r,i=r.registries.layoutIndex(o,t),a=n===void 0?[]:r.params.read(o,t,i);return On(o,s,{handle:e,layoutIndex:i,specs:a,values:n}),Yn(r,e,t)}function Js(r,e,t){let{exports:n,views:o}=r,s=r.registries.postIndex(n,t),i=w("gm_post_run",()=>n.gm_post_run(e,s));if(o.bump(),i!==1){let a=S(n);throw a===N?new $(`handle ${e} is not live`,a):a===ht?new pe(`handle ${e} has no successful layout run to draw over`,a):new pe(`gm_post_run refused (${I(a)})`,a)}return Yn(r,e,t)}function Kn(r,e,t){let{exports:n}=r,o=r.registries.analysisIndex(n,t),s=w("gm_analysis_run",()=>n.gm_analysis_run(e,o));if(s===0){let i=S(n);throw i===N?new $(`handle ${e} is not live`,i):new M(`gm_analysis_run refused (${I(i)})`,i)}return Jr(We.decode(ce(n,s)),t)}function ur(r,e){let t=w("gm_node_count",()=>r.gm_node_count(e));if(t!==0)return t;if(S(r)===N)throw new $(`handle ${e} is not live`,N);return t}function qn(r,e,t,n){let o=Xs(r,e,t,n);return{handle:e,nodeKind:o.nodeKind,edgeKind:o.edgeKind,dim:o.dim,nodeCount:ur(r.exports,e)}}function Vn(r,e,t){let n=Js(r,e,t);return{handle:e,id:t,nodeKind:n.nodeKind,edgeKind:n.edgeKind,dim:n.dim,nodeCount:ur(r.exports,e)}}function Xn(r,e){let{exports:t,registries:n,params:o}=r;return o.read(t,e,n.layoutIndex(t,e))}function Jn(r,e){return We.decode(ce(r,kr(r,"gm_snapshot_json",e)))}function Zn(r,e){return ce(r,kr(r,"gm_snapshot_bytes",e))}var cr=class r{#r;#t;#n=new Set;constructor(e,t){this.#r=e,this.#t=t}static async create(e,t){_n(t);try{return new r(await Wn(e,t),null)}catch(n){let o=n instanceof z?n:new z("wasm module failed to load",n);return new r(null,o)}}get epoch(){return this.#r?.views.epoch??0}get available(){return this.#r!==null}#e(){if(this.#r===null)throw this.#t??new z("wasm module is not loaded");return this.#r}layouts(){let{exports:e,registries:t}=this.#e();return t.layouts(e)}posts(){let{exports:e,registries:t}=this.#e();return t.posts(e)}analyses(){let{exports:e,registries:t}=this.#e();return t.analyses(e)}build(e){return Ae(this.#e(),e,xn)}buildContract(e){return Ae(this.#e(),e,vn)}buildColumns(e){return Ae(this.#e(),e,An)}extend(e,t){$n(this.#e(),e,t)}extendColumns(e,t){Mn(this.#e(),e,t)}nodeCount(e){let{exports:t}=this.#e();return ur(t,e)}layoutParams(e){return Xn(this.#e(),e)}run(e,t,n){return qn(this.#e(),e,t,n?.params)}layout(e,t){return this.run(e,t)}post(e,t){return Vn(this.#e(),e,t)}separateNodes(e){return this.post(e,"post.separate.grid")}analysis(e,t){return Kn(this.#e(),e,t)}column(e,t){let{views:n,kinds:o}=this.#e();if(!bn(t))throw new L(`column id ${String(t)} is not one this ABI registers; see ColumnId`);let s=o.get(e);if(s===void 0)throw this.#n.has(e)?new $(`handle ${e} is not live`,N):new $(`handle ${e} has no successful run yet`);return n.get(y(e),t,s.nodeKind,s.edgeKind,s.dim)}toJSON(e){let{exports:t}=this.#e();return Jn(t,e)}toBytes(e){let{exports:t}=this.#e();return Zn(t,e)}release(e){let{exports:t,views:n}=this.#e();if(w("gm_release",()=>t.gm_release(e)),S(t)===N)throw new $(`handle ${e} is not live`,N);n.bump(),n.forget(e),this.#r?.kinds.delete(e),this.#n.add(e)}forceSession(e,t,n,o){return new Le(this.#e(),e,t,{engine:n,seed:o})}};async function Zr(r,e){return cr.create(r,e)}var ri=[["live","Live forces"],["layout.forceatlas2","Clusters"],["layout.twopi","Rings"],["layout.circular.ring","Circle"],["layout.packing.circle","Packed"],["layout.spiral","Spiral"],["layout.bipartite","Two sides"]],ti=`
.gr{display:grid;gap:14px;font-family:var(--display);color:var(--paper)}
.gr-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.gr-b,.gr-s{min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid var(--lilac);background:transparent;color:var(--paper);font:600 16px/1 var(--display);cursor:pointer}
.gr-b:hover{border-color:var(--lime)}
.gr-b[aria-pressed=true]{background:var(--lime);border-color:var(--lime);color:var(--ink)}
.gr-b:focus-visible,.gr-s:focus-visible{outline:3px solid var(--coral);outline-offset:3px}
.gr-s{max-width:100%;border-radius:10px;font-weight:500}
.gr-s option{color:#1c0a26;background:#fff}
.gr-l{display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:16px}
.gr-c{display:block;width:100%;height:clamp(360px,56vw,600px);border-radius:8px;background:#12061a;touch-action:pan-y;cursor:grab}
.gr-c.gr-hold{cursor:grabbing}
.gr-k{display:flex;flex-wrap:wrap;gap:6px 18px;margin:0;padding:0;list-style:none;font-size:15px}
.gr-k i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:7px;vertical-align:-1px}
.gr-t{margin:0;font:500 15px/1.5 var(--mono);min-height:3em}
`,Z=(r,e,t)=>{let n=document.createElement(r);return e&&(n.className=e),t&&(n.textContent=t),n};async function ni(r){let e=await fetch(r+"engine.wasm.bin");if(!e.ok)throw new Error("The engine did not load.");return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function oi(r,{base:e,still:t}){let[n,o]=await Promise.all([ni(e),fetch(e+"data.json").then(u=>u.json())]),s=await Zr(new Uint8Array(n));if(!s.available)throw new Error("This browser cannot run the engine.");let i=o.nodes.length,a={version:1,nodes:o.nodes.map(([u,h],b)=>({id:"n"+b,kind:"record",database_id:null,source:"s",label:u,group:h,weight:1,version:0,has_note:!1,icon:null})),edges:o.edges.map(([u,h],b)=>({id:"e"+b,source:"n"+u,target:"n"+h,kind:"relation",label:"",strength:1,directed:!1,record_id:null}))},l=s.build(JSON.stringify(a)),d=o.nodes.map(()=>new Set);for(let[u,h]of o.edges)d[u].add(h),d[h].add(u);let m=Z("div","gr"),c=Z("style");c.textContent=ti;let x=Z("div","gr-bar");x.setAttribute("role","group"),x.setAttribute("aria-label","Way to arrange the graph");let g=Z("canvas","gr-c");g.setAttribute("role","img"),g.setAttribute("aria-label","A graph of the 176 public projects of Univers42, each joined to its subject and to its main language. Use the list to light up one group.");let k=Z("label","gr-l","Light up"),_=Z("select","gr-s");_.append(new Option("everything","-1"));for(let[u,h]of[["s","Subjects"],["l","Languages"]]){let b=Z("optgroup");b.label=h,o.nodes.forEach(([f,p],A)=>{p===u&&b.append(new Option(f,String(A)))}),_.append(b)}k.append(_);let E=Z("ul","gr-k");for(let[u,h]of[["var(--lime)","a subject"],["var(--coral)","a language"],["var(--lilac)","a project"]]){let b=Z("li"),f=Z("i");f.style.background=u,b.append(f,h),E.append(b)}let U=Z("p","gr-t");U.setAttribute("aria-live","polite"),m.append(x,g,k,E,U),r.append(c,m);let G=getComputedStyle(r),Q=(u,h)=>G.getPropertyValue(u).trim()||h,ke={s:Q("--lime","#d2f24b"),l:Q("--coral","#ff6a4d"),p:Q("--lilac","#c9b6f2"),paper:Q("--paper","#fbf3e4")},eo=G.getPropertyValue("--display")||"sans-serif",mr=o.nodes.map(([,u],h)=>u==="p"?4:6+Math.sqrt(d[h].size)*1.1),F=g.getContext("2d"),K=new Float64Array(i),q=new Float64Array(i),me=null,be=null,Qr=0,O=null,et="",j=-1,ae=-1,Ee=0,fr=!1,ee=0,Pe=0,P=null,pr=!0,we=(u,h)=>{let b=1/0,f=-1/0,p=1/0,A=-1/0;for(let re=0;re<i;re++)b=Math.min(b,u[re]),f=Math.max(f,u[re]),p=Math.min(p,h[re]),A=Math.max(A,h[re]);let Y=ee<500?22:46,ne=Math.min((ee-2*Y)/(f-b||1),(Pe-2*Y)/(A-p||1));return{k:ne,x:ee/2-ne*(b+f)/2,y:Pe/2-ne*(p+A)/2}},le=u=>K[u]*P.k+P.x,de=u=>q[u]*P.k+P.y;function Re(){if(!ee)return;F.clearRect(0,0,ee,Pe);let u=j<0?null:d[j];for(let f of[0,1]){F.beginPath();for(let[p,A]of o.edges)(!u||p===j||A===j)===!!f&&(F.moveTo(le(p),de(p)),F.lineTo(le(A),de(A)));F.strokeStyle=ke.p,F.globalAlpha=f?u?.75:.26:.07,F.lineWidth=u&&f?1.6:1,F.stroke()}for(let f=0;f<i;f++){let p=o.nodes[f][1],A=!u||f===j||u.has(f);F.globalAlpha=A?1:.18,F.fillStyle=ke[p],F.beginPath(),F.arc(le(f),de(f),(ee<500?.75:1)*mr[f]*(f===j?1.35:1),0,7),F.fill()}F.globalAlpha=1,F.textBaseline="middle",F.lineJoin="round";let h=[],b=[];j>=0&&b.push(j,...u),o.nodes.forEach(([,f],p)=>{f!=="p"&&(!u||u.has(p))&&p!==j&&d[p].size>(ee<500?11:2)&&b.push(p)}),b.sort((f,p)=>(p===j)-(f===j)||d[p].size-d[f].size);for(let f of new Set(b)){let p=o.nodes[f][1]!=="p";F.font=`${p?700:500} ${p?16:15}px ${eo}`;let A=F.measureText(o.nodes[f][0]).width,Y=20,ne=mr[f]+6,at=[[le(f)+ne,de(f)],[le(f)-ne-A,de(f)],[le(f)-A/2,de(f)-ne-6],[le(f)-A/2,de(f)+ne+6]].find(([$e,wr])=>$e>2&&$e+A<ee-2&&wr>10&&wr<Pe-10&&!h.some(Me=>$e<Me[0]+Me[2]+4&&Me[0]<$e+A+4&&Math.abs(Me[1]-wr)<Y));if(!at)continue;let[hr,br]=at;h.push([hr,br,A]),F.strokeStyle="#12061a",F.lineWidth=5,F.strokeText(o.nodes[f][0],hr,br),F.fillStyle=ke.paper,F.fillText(o.nodes[f][0],hr,br)}}function rt(){let u=O.positions();K.set(u.xs),q.set(u.ys)}function ro(u){if(Ee=0,fr)return;let h=!1;if(be){let b=Math.min(1,(u-Qr)/700),f=b<.5?4*b**3:1-(-2*b+2)**3/2;for(let p=0;p<i;p++)K[p]=me.x[p]+(be.x[p]-me.x[p])*f,q[p]=me.y[p]+(be.y[p]-me.y[p])*f;b<1?h=!0:me=be=null,P=we(K,q)}else if(O){let b=O.tick(1);if(rt(),h=b.status==="running"||ae>=0,ae<0){let f=we(K,q),p=P?.12:1;P=P?{k:P.k+(f.k-P.k)*p,x:P.x+(f.x-P.x)*p,y:P.y+(f.y-P.y)*p}:f,h||=Math.abs(f.k-P.k)>P.k*.002}}Re(),h&&pr&&Ge()}let Ge=()=>{!Ee&&!fr&&(Ee=requestAnimationFrame(ro))};function tt(u){if(et===u)return;et=u,ae=-1;for(let p of x.children)p.setAttribute("aria-pressed",String(p.dataset.id===u));O?.release(),O=null;let h=performance.now(),b,f;if(u==="live"){if(me=be=null,O=s.forceSession(l,{gravity:.06,charge:-140,collide_radius:13,distance_max:700}),t)for(let A=0;A<40;A++)O.tick(10);let p=O.positions();b=p.xs.slice(),f=p.ys.slice(),K.set(b),q.set(f),P=null,U.textContent="Every line is a spring and every dot pushes the others away. Drag a dot and let it go."}else{let p=s.run(l,u);b=Float64Array.from(s.column(p.handle,C.NodeX)),f=Float64Array.from(s.column(p.handle,C.NodeY));let A=Math.max(1,Math.round(performance.now()-h));if(U.textContent=`The engine placed ${i} dots in about ${A} ms on your device, with its layout \u201C${u.replace("layout.","")}\u201D.`,t||!P)K.set(b),q.set(f),me=be=null,P=we(K,q);else{let Y=we(b,f);me={x:K.map((ne,re)=>(le(re)-Y.x)/Y.k),y:q.map((ne,re)=>(de(re)-Y.y)/Y.k)},be={x:b,y:f},Qr=performance.now()}}t?(P=we(K,q),Re()):Ge()}function yr(u,h){if(u!==j){if(j=u,_.value=u>=0&&o.nodes[u][1]!=="p"?String(u):"-1",!h&&u>=0){let[b,f]=o.nodes[u],p=d[u].size;U.textContent=f==="p"?`${b}: ${[...d[u]].map(A=>o.nodes[A][0]).join(", ")}.`:`${b}: ${p} ${p===1?"project":"projects"}.`}Ee||Re()}}for(let[u,h]of ri){let b=Z("button","gr-b",h);b.type="button",b.dataset.id=u,b.addEventListener("click",()=>tt(u)),x.append(b)}_.addEventListener("change",()=>yr(Number(_.value)));let gr=u=>{let h=g.getBoundingClientRect();return[u.clientX-h.left,u.clientY-h.top]},nt=([u,h],b)=>{let f=-1,p=1/0;for(let A=0;A<i;A++){let Y=Math.hypot(le(A)-u,de(A)-h)-mr[A];Y<p&&(p=Y,f=A)}return p<b?f:-1},to=u=>{let[h,b]=gr(u);O.drag(ae,(h-P.x)/P.k,(b-P.y)/P.k),O.reheat(.35),Ge()};g.addEventListener("pointerdown",u=>{if(!P)return;let h=nt(gr(u),u.pointerType==="touch"?22:9);yr(h),!(h<0||!O)&&(ae=h,g.setPointerCapture(u.pointerId),g.classList.add("gr-hold"),u.pointerType==="mouse"&&u.preventDefault())}),g.addEventListener("touchstart",u=>{ae>=0&&u.preventDefault()},{passive:!1}),g.addEventListener("pointermove",u=>{if(P){if(ae>=0)to(u);else if(u.pointerType==="mouse"&&!u.buttons){let h=nt(gr(u),7);h>=0&&yr(h,!0)}}});let no=()=>{if(!(ae<0)&&(ae=-1,g.classList.remove("gr-hold"),O))if(O.unpinAll(),O.reheat(.3),t){for(let u=0;u<40;u++)O.tick(10);rt(),P=we(K,q),Re()}else Ge()};for(let u of["pointerup","pointercancel","lostpointercapture"])g.addEventListener(u,no);let ot=()=>{let u=g.getBoundingClientRect(),h=Math.min(2,devicePixelRatio||1);ee=u.width,Pe=u.height,g.width=Math.round(ee*h),g.height=Math.round(Pe*h),F.setTransform(h,0,0,h,0,0),P&&ee&&(P=we(K,q),Re())},st=new ResizeObserver(ot);st.observe(g);let it=new IntersectionObserver(([u])=>{pr=u.isIntersecting,pr&&!t&&Ge()});return it.observe(g),ot(),tt("live"),()=>{fr=!0,cancelAnimationFrame(Ee),st.disconnect(),it.disconnect(),O?.release(),s.release(l),m.remove(),c.remove()}}export{oi as default};
