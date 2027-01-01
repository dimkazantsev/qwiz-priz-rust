'use strict';
/* Consent and local measurement only. Nothing here records, uploads or replays audio. */
globalThis.QwizNoiseMic=(()=>{
let roomMicRules;function rmp(){if(!roomMicRules){try{const bytes=Uint8Array.from(atob('AGFzbQEAAAABHQRgAnx/AX9gAn9/AX9gA39/fwF/YAV/f39/fwF/AwYFAAECAwIFBAEBAQEHRgYGbWVtb3J5AgAJbWljX2Nsb2NrAAAJbWljX2Vycm9yAAEJbWljX2lucHV0AAIJbWljX3N0YXJ0AAMJbWljX3RyYWNrAAQKdgUXACAARAAAAAAAUIRAZEF/cyABQQBHcQsOAEEBQQIgARtBACAAGwsRACABRSACQQdGcSAAQQBHcQstAQF/QQAhBQJAIAANAEEBIQUgAUUNACACRQ0AIANFDQBBAkEDIAQbIQULIAULDQAgASAAciACckEARws='),c=>c.charCodeAt(0));roomMicRules=new WebAssembly.Instance(new WebAssembly.Module(bytes),{}).exports}catch{roomMicRules=micFallback()}}return roomMicRules}
/* GENERATED (wasm2js 123), Rust WASM SHA-256 5ff50cd0807783873e9514feb11ca3bc51c0abdd4973c63612d80c21c8240101; do not edit */
function micFallback(){

function asmFunc(imports) {
 var buffer = new ArrayBuffer(65536);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 function $0($0_1, $1_1) {
  $0_1 = +$0_1;
  $1_1 = $1_1 | 0;
  return ($0_1 > 650.0 ^ -1) & ($1_1 | 0) != 0;
 }
 
 function $1($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return ($0_1 ? ($1_1 ? 1 : 2) : 0) | 0;
 }
 
 function $2($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return !$1_1 & ($2_1 | 0) == 7 & ($0_1 | 0) != 0;
 }
 
 function $3($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  var $5 = 0;
  block : {
   if ($0_1) {
    break block
   }
   $5 = 1;
   if (!$3_1 | (!$1_1 | !$2_1)) {
    break block
   }
   $5 = $4_1 ? 2 : 3;
  }
  return $5 | 0;
 }
 
 function $4($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return ($0_1 | $1_1 | $2_1) != 0 | 0;
 }
 
 function __wasm_memory_size() {
  return buffer.byteLength / 65536 | 0;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "mic_clock": $0, 
  "mic_error": $1, 
  "mic_input": $2, 
  "mic_start": $3, 
  "mic_track": $4
 };
}

return asmFunc({});
}

 const defaultModule=new URL('./noise-meter-worklet.js?v=cc52dc316a9b4a9bd80c5a0cac449736012100269284e42c60d13082b5239359',document.currentScript?.src||location.href).href;
 function create({onSample=()=>{},onState=()=>{},moduleUrl=defaultModule,rustModule=null,media=navigator.mediaDevices,
  Audio=globalThis.AudioContext||globalThis.webkitAudioContext,Node=globalThis.AudioWorkletNode,doc=document}={}){
  let generation=0,active=null,status='off';
  function report(s){status=s;onState(s);}
  function drop(p){
   if(!p)return;
   if(p.node){p.node.port.onmessage=null;p.node.disconnect();}
   p.source?.disconnect();
   for(const t of p.stream?.getTracks()||[]){t.removeEventListener?.('ended',p.end);t.stop();}
   p.audio?.close()?.catch?.(()=>{});
  }
  function stop(reason='off'){
   generation++;const previous=active;active=null;drop(previous);
   if(status!==reason)report(reason);
  }
  function visibility(){if(doc.hidden)stop('hidden');}
  function pagehide(){stop('off');}
  async function start(){
   // Must be called by the consent button, never by a snapshot or timer.
   const action=rmp().mic_start(+(status==='requesting'||status==='ready'),+!!media?.getUserMedia,+!!Audio,+!!Node,+!!doc.hidden);if(action!==3){if(action)report(action===1?'unavailable':'hidden');return false;}
   const id=++generation;
   let p=null;
   try{
    p={audio:new Audio(),stream:null,source:null,node:null,end:()=>{if(active===p)stop('interrupted');}};
    active=p;report('requesting');
    // Ties context resumption to the same click as the permission request.
    const resumed=Promise.resolve(p.audio.resume()).then(()=>true,()=>false);
    const stream=await media.getUserMedia({video:false,audio:{
     channelCount:{ideal:1},echoCancellation:{ideal:false},autoGainControl:{ideal:false},noiseSuppression:{ideal:false},
    }});
    if(id!==generation){for(const t of stream.getTracks())t.stop();return false;}
    p.stream=stream;
    await resumed;
    if(p.audio.state!=='running')await p.audio.resume();
    if(p.audio.state!=='running'||!p.audio.audioWorklet)throw Error('AudioWorklet unavailable');
    if(id!==generation)return false;
    for(const t of stream.getAudioTracks())t.addEventListener?.('ended',p.end,{once:true});
    await p.audio.audioWorklet.addModule(moduleUrl);
    if(id!==generation)return false;
    const nodeOptions={numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]};
    // Some browsers cannot clone a compiled WASM module into the worklet.
    // Keep the existing microphone path available in that case.
    if(rustModule){
     try{p.node=new Node(p.audio,'qwiz-quiet-power',{...nodeOptions,processorOptions:{rustModule}});}
     catch{const fallback=globalThis.QwizNoiseRound?.sharedCompat?.worklet(rustModule);p.node=new Node(p.audio,'qwiz-quiet-power',fallback?{...nodeOptions,processorOptions:{rustModule:fallback}}:nodeOptions);}
    }else p.node=new Node(p.audio,'qwiz-quiet-power',nodeOptions);
    p.source=p.audio.createMediaStreamSource(stream);
    const anchor=performance.now()-p.audio.currentTime*1000;
    p.node.port.onmessage=({data})=>{
     if(!rmp().mic_input(+(id===generation),+!!doc.hidden,(Number.isFinite(data?.power)?1:0)|(Number.isFinite(data?.end)?2:0)|(Number.isFinite(data?.peak)?4:0)))return;
     const lagMs=Math.max(0,(p.audio.currentTime-data.end)*1000);
     // Discard delayed/batched samples instead of counting a suspended tab as quiet.
     if(!rmp().mic_clock(lagMs,+(p.audio.state==='running'))||stream.getAudioTracks().some(t=>rmp().mic_track(+!!t.muted,+(t.enabled===false),+(t.readyState==='ended'))))return;
     onSample({power:data.power,peak:data.peak,end:anchor+data.end*1000});
    };
    p.source.connect(p.node);p.node.connect(p.audio.destination);
    report('ready');return true;
   }catch(error){
    const action=rmp().mic_error(+(id===generation),+(error?.name==='NotAllowedError'));if(action)stop(action===1?'denied':'unavailable');
    return false;
   }
  }
  doc.addEventListener('visibilitychange',visibility);
  globalThis.addEventListener('pagehide',pagehide);
  return Object.freeze({start,stop,destroy(){stop();doc.removeEventListener('visibilitychange',visibility);globalThis.removeEventListener('pagehide',pagehide);},get state(){return status;}});
 }
 return Object.freeze({create});
})();
