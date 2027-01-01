/* Device-local meter. Does not play or transmit sound. */
/* GENERATED (wasm2js 123), Rust WASM SHA-256 136fadc98fb09fbc3264acf182c85615682afc9c786a31af401e750aca95cc17; do not edit */
function qCompatibilityMeter(){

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
 function $0() {
  return 8232;
 }
 
 function $1() {
  var $0_1 = 0;
  $0_1 = HEAP32[2056];
  return (HEAP32[2048] ? ($0_1 >>> 0 >= 128 ? 128 : $0_1) : 0) | 0;
 }
 
 function $2() {
  return +HEAPF64[1094];
 }
 
 function $3() {
  return +HEAPF64[1093];
 }
 
 function $4($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0.0, $2_1 = 0.0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0, $6 = 0.0, $7 = 0.0, $8 = 0.0, $9 = 0, $10 = Math_fround(0), $11 = 0.0, $12 = 0, $13 = 0, $14 = 0, $15 = 0.0, $16 = 0;
  $4_1 = -1;
  block1 : {
   block : {
    if (!HEAP32[2048] | $0_1 >>> 0 > 128) {
     break block
    }
    $9 = HEAP32[2056];
    if ($9 >>> 0 < $0_1 >>> 0) {
     break block
    }
    if (!$0_1) {
     break block1
    }
    $4_1 = 8232;
    $14 = ($0_1 << 2) + 8232 | 0;
    $11 = +($9 >>> 0);
    $0_1 = HEAP32[2057];
    while (1) {
     $1_1 = HEAPF64[1027];
     $6 = HEAPF64[1026];
     $7 = HEAPF64[1025];
     block2 : {
      while (1) {
       if (($4_1 | 0) == ($14 | 0)) {
        break block2
       }
       $3_1 = $1_1;
       $0_1 = $0_1 + 1 | 0;
       HEAP32[2057] = $0_1;
       $10 = HEAPF32[$4_1 >> 2];
       $8 = +$10;
       $7 = $7 + $8;
       HEAPF64[1025] = $7;
       $6 = $8 * $8 + $6;
       HEAPF64[1026] = $6;
       $1_1 = NaN;
       block3 : {
        if ($10 != $10) {
         break block3
        }
        $12 = $3_1 != $3_1;
        if ($12) {
         break block3
        }
        $1_1 = Math_abs($8);
        $3_1 = $12 ? $1_1 : $3_1;
        $1_1 = $1_1 != $1_1 ? $3_1 : $1_1;
        $1_1 = $1_1 < $3_1 ? $3_1 : $1_1;
       }
       $4_1 = $4_1 + 4 | 0;
       HEAPF64[1027] = $1_1;
       $13 = $13 + 1 | 0;
       if (($0_1 | 0) != ($9 | 0)) {
        continue
       }
       break;
      };
      $0_1 = 0;
      HEAP32[2050] = 0;
      HEAP32[2051] = 0;
      HEAP32[2052] = 0;
      HEAP32[2053] = 0;
      HEAP32[2054] = 0;
      HEAP32[2055] = 0;
      HEAP32[2057] = 0;
      $2_1 = $7 / $11;
      $2_1 = $6 / $11 - $2_1 * $2_1;
      $5_1 = $2_1 != $2_1;
      $3_1 = $2_1;
      $2_1 = $5_1 ? 0.0 : $2_1;
      $15 = $5_1 ? $3_1 : $2_1 > 0.0 ? $2_1 : 0.0;
      $16 = 1;
      $5_1 = $13;
      $2_1 = $1_1;
      continue;
     }
     break;
    };
    $4_1 = 0;
    if (!$16) {
     break block
    }
    HEAP32[2190] = $5_1;
    HEAPF64[1094] = $2_1;
    HEAPF64[1093] = $15;
    $4_1 = $5_1;
   }
   return $4_1 | 0;
  }
  HEAP32[2050] = 0;
  HEAP32[2051] = 0;
  HEAP32[2052] = 0;
  HEAP32[2053] = 0;
  HEAP32[2054] = 0;
  HEAP32[2055] = 0;
  HEAP32[2057] = 0;
  return 0;
 }
 
 function $5($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0;
  HEAP32[2188] = 0;
  HEAP32[2189] = 0;
  HEAP32[2186] = 0;
  HEAP32[2187] = 0;
  HEAP32[2190] = 0;
  if ($0_1) {
   HEAP32[2054] = 0;
   HEAP32[2055] = 0;
   HEAP32[2052] = 0;
   HEAP32[2053] = 0;
   HEAP32[2050] = 0;
   HEAP32[2051] = 0;
   HEAP32[2056] = $0_1;
   HEAP32[2057] = 0;
   $1_1 = 1;
  }
  HEAP32[2048] = $1_1;
  HEAP32[2049] = 0;
  return $1_1 | 0;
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
  "qwiz_block_ptr": $0, 
  "qwiz_meter_limit": $1, 
  "qwiz_meter_peak": $2, 
  "qwiz_meter_power": $3, 
  "qwiz_meter_push": $4, 
  "qwiz_meter_reset": $5
 };
}

return asmFunc({});
}

class QwizQuietPower extends AudioWorkletProcessor{
 constructor(options={}){
  super();this.capacity=Math.round(sampleRate/5);this.rust=null;this.chunk=0;
  const cap=this.capacity;
  // Every browser AudioWorklet sample rate is far inside this range; an invalid
  // nonpositive/nonfinite rate in an injected test must never emit samples.
  if(!Number.isSafeInteger(cap)||cap<=0||cap>0xffffffff)return;
  const provided=options.processorOptions?.rustModule;
  let w=null;
  try{
   if(typeof WebAssembly==='object'&&provided instanceof WebAssembly.Module){
    const n=new WebAssembly.Instance(provided,{}).exports;
    if(n.qwiz_meter_reset(cap)===1&&typeof n.qwiz_meter_power==='function'&&typeof n.qwiz_meter_peak==='function'&&typeof n.qwiz_meter_push==='function'&&typeof n.qwiz_block_ptr==='function'){w=n;}
   }
  }catch{}
  if(!w){w=qCompatibilityMeter();if(w.qwiz_meter_reset(cap)!==1)return;}
  this.chunk=Math.min(cap,128);this.rust={exports:w,input:new Float32Array(w.memory.buffer,w.qwiz_block_ptr(),128)};
 }
 processRust(input){
  const {exports:w,input:buf}=this.rust;if(!input?.length){w.qwiz_meter_push(0);return true;}
  for(let base=0;base<input.length;base+=this.chunk){const end=Math.min(base+this.chunk,input.length);
   buf.set(base===0&&end===input.length?input:input.subarray(base,end));
   const offset=w.qwiz_meter_push(end-base);
   if(offset>0)this.port.postMessage({power:w.qwiz_meter_power(),peak:w.qwiz_meter_peak(),end:(currentFrame+base+offset)/sampleRate});
  }return true;
 }
 process(inputs){if(this.rust)this.processRust(inputs[0]?.[0]);return true;}
}
registerProcessor('qwiz-quiet-power',QwizQuietPower);
