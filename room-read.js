(function(){let roomMicRules;function rmp(){if(!roomMicRules){try{const bytes=Uint8Array.from(atob('AGFzbQEAAAABYQ1gAnx8AXxgBH9/f38Bf2ABfwF/YAd/fHx8fH9/AX9gA39/fAF/YAV/f39/fAF/YAJ/fwF/YAJ8fwF/YAJ/fAF/YAN/fHwBf2ADf39/AX9gBX9/f39/AX9gBXx8fH9/AX8DFxYAAQECAwQFBgcICQkKAgEKBgsCCgsMBAUBcAEBAQUEAQEBAQfBAhgGbWVtb3J5AgANYXR0ZW1wdF9kZWxheQAADGNoYW5uZWxfa2luZAABCGVuZF9wYXRoAAIOZW5kcG9pbnRfcm91dGUAAwdqb3VybmFsAAQRbWVtYmVyX2NyZWRlbnRpYWwABQlwYWdlX2Zsb3cABghwal9hZG1pdAAHCXBqX2Vycm9ycwAIB3BqX3JhdGUACQhwal9yZXBseQAKCXByb3RvY29scwALCXJlYWRfaGludAAMDHJlYWRfbWlzc2luZwANCnJlYWRfdmFsaWQADg1yZWNlaXZlcl9zZW5kAA8JcmVjdl9vcGVuABAKcmVjdl9yZXBseQARDHRpY2tldF9vZmZlcgASC3RpY2tldF9yZWFkABMRdHJhbnNpdGlvbl9yZXN1bHQAFAp3aXJlX2V2ZW50ABUIcGpfYXdhaXQAAgrGBxaIAQACQAJAIABEAAAAAAAA8D9jRQ0ARAAAAAAAQJ9AIQAMAQsCQCAARAAAAAAAAABAY0UNAEQAAAAAAECvQCEADAELAkAgAEQAAAAAAAAIQGNFDQBEAAAAAABAv0AhAAwBC0QAAAAAAEDPQEQAAAAAAEzdQCAARAAAAAAAABBAYxshAAsgASAAoAs4AQF/QQAhBAJAAkAgAEUNACABQQJLDQACQCABQQJGDQAgAkUNAQwCCyADDQFBAiEECyAEDwtBAQsZACAAQQBHIAFBAEdxIAJBAEcgA0EAR3FxCz0BAX9BACEBAkAgAEEDcUEDRw0AQQEhASAAQTxxQTxGDQAgAEHAA3FBwANGDQAgAEGAPHFBgDxGIQELIAELYwEBf0EAIQcCQAJAIABBP0cNACACIAFkDQAgBEQAAAAAAABAQGQNACAFDQEgAiADIASgYg0AQQBBAiACIAFjIAZBAEdzGyEHCyAHDwsgAiABYSAERAAAAAAAAAAAYXEgBkVxCyUAIAJEAAAAAABwt0BlIABFIAFBAEdxIAJEAAAAAAAAAABkcXELZwACQAJAAkACQAJAIAMgAXJFDQAgAkUNAQwECwJAIAINAEEAQQMgABshASAARQ0CIAREAAAAAAAAAABkRQ0CDAMLIAREAAAAAAAAAABkDQNBAA8LIAANAUEDIQELIAEPC0EBDwtBBAsNACAAQQBHIAFBH0ZxC3EBAX9BACECAkAgAEQAAAAAANB6QGENACAARAAAAAAAAAAAYQ0AIABEAAAAAACAeUBhDQACQCAARAAAAAAAuIJAZUUNACAARAAAAAAAQH9AZkUNACABDQELQZMDQZEDIABEAAAAAAAweUBhGyECCyACCxQAIABBAEcgAUQAAAAAAECPQGNyCw0AIABBB0YgASACZHELIQAgAEEPRiABRAAAAAAAAABAYXEgAkQAAAAAAACwQGVxCygBAX9BASEDAkAgAEEBSA0AQQBBAiACIAFyG0EAIABBAUYbIQMLIAMLCgAgAEF/akECSQsXACAARSABQQBHcSACQQBHIANBAEdxcQsRACABQQBHIABBAEdxIAJFcQsOAEEAQQFBAiABGyAAGwsxAAJAIABFDQBBASEAAkAgAQ0AIAJFDQFBACEAIANFDQBBAkEDIAQbIQALIAAPC0EACwgAIABB/wBGCxMAIAFBAEcgAEEAR3EgAkEHRnELFQAgAUUgAkEAR3EgA0EARyAERXFxCyAAIAAgASACoEQAAAAAAADwP6BhIANBAEcgBEEAR3FxCw=='),c=>c.charCodeAt(0));roomMicRules=new WebAssembly.Instance(new WebAssembly.Module(bytes),{}).exports}catch{roomMicRules=roomFallback()}}return roomMicRules}
/* GENERATED (wasm2js 123), Rust WASM SHA-256 53764a686e0807399813d21c747f762170fdbf5d19773c28de26d9c1ddf39013; do not edit */
function roomFallback(){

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
  $1_1 = +$1_1;
  var $2_1 = 0.0;
  $2_1 = 2.0e3;
  block1 : {
   if ($0_1 < 1.0) {
    break block1
   }
   $2_1 = 4.0e3;
   if ($0_1 < 2.0) {
    break block1
   }
   $2_1 = 8.0e3;
   if ($0_1 < 3.0) {
    break block1
   }
   $2_1 = $0_1 < 4.0 ? 16.0e3 : 3.0e4;
  }
  return +($1_1 + $2_1);
 }
 
 function $1($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  var $4_1 = 0;
  block2 : {
   block : {
    if (!$0_1 | $1_1 >>> 0 > 2) {
     break block
    }
    if (($1_1 | 0) != 2) {
     if (!$2_1) {
      break block
     }
     break block2;
    }
    if ($3_1) {
     break block2
    }
    $4_1 = 2;
   }
   return $4_1 | 0;
  }
  return 1;
 }
 
 function $2($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  return ($0_1 | 0) != 0 & ($1_1 | 0) != 0 & (($2_1 | 0) != 0 & ($3_1 | 0) != 0);
 }
 
 function $3($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0;
  $1_1 = 0;
  block : {
   if (($0_1 & 3) != 3) {
    break block
   }
   $1_1 = 1;
   if (($0_1 & 60) == 60 | ($0_1 & 448) == 448) {
    break block
   }
   $1_1 = ($0_1 & 7680) == 7680;
  }
  return $1_1 | 0;
 }
 
 function $4($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1) {
  $0_1 = $0_1 | 0;
  $1_1 = +$1_1;
  $2_1 = +$2_1;
  $3_1 = +$3_1;
  $4_1 = +$4_1;
  $5_1 = $5_1 | 0;
  $6_1 = $6_1 | 0;
  var $7_1 = 0;
  block1 : {
   block : {
    if (($0_1 | 0) != 63 | $1_1 < $2_1 | $4_1 > 32.0) {
     break block
    }
    if ($5_1) {
     break block1
    }
    if ($3_1 + $4_1 != $2_1) {
     break block
    }
    $7_1 = ($6_1 | 0) != 0 ^ $1_1 > $2_1 ? 0 : 2;
   }
   return $7_1 | 0;
  }
  return !$6_1 & ($1_1 == $2_1 & $4_1 == 0.0);
 }
 
 function $5($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = +$2_1;
  return !$0_1 & ($1_1 | 0) != 0 & $2_1 > 0.0 & $2_1 <= 6.0e3;
 }
 
 function $6($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = +$4_1;
  block2 : {
   block5 : {
    block4 : {
     block1 : {
      if ($1_1 | $3_1) {
       if (!$2_1) {
        break block1
       }
       break block2;
      }
      if (!$2_1) {
       $1_1 = $0_1 ? 0 : 3;
       if (!$0_1 | !($4_1 > 0.0)) {
        break block4
       }
       break block5;
      }
      if ($4_1 > 0.0) {
       break block2
      }
      return 0;
     }
     if ($0_1) {
      break block5
     }
     $1_1 = 3;
    }
    return $1_1 | 0;
   }
   return 1;
  }
  return 4;
 }
 
 function $7($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return ($1_1 | 0) == 31 & ($0_1 | 0) != 0;
 }
 
 function $8($0_1, $1_1) {
  $0_1 = +$0_1;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  block : {
   if ($0_1 == 429.0 | $0_1 == 0.0 | $0_1 == 408.0) {
    break block
   }
   if (!($1_1 ? !($0_1 <= 599.0) | !($0_1 >= 500.0) : 1)) {
    break block
   }
   $2_1 = $0_1 == 403.0 ? 403 : 401;
  }
  return $2_1 | 0;
 }
 
 function $9($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = +$1_1;
  return ($0_1 | 0) != 0 | $1_1 < 1.0e3;
 }
 
 function $10($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = +$1_1;
  $2_1 = +$2_1;
  return ($0_1 | 0) == 7 & $1_1 > $2_1;
 }
 
 function $11($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = +$1_1;
  $2_1 = +$2_1;
  return ($0_1 | 0) == 15 & $1_1 == 2.0 & $2_1 <= 4096.0;
 }
 
 function $12($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return (($0_1 | 0) <= 0 ? 1 : ($0_1 | 0) == 1 ? ($1_1 | $2_1 ? 0 : 2) : 0) | 0;
 }
 
 function $13($0_1) {
  $0_1 = $0_1 | 0;
  return $0_1 - 1 >>> 0 < 2 | 0;
 }
 
 function $14($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  return !$0_1 & ($1_1 | 0) != 0 & (($2_1 | 0) != 0 & ($3_1 | 0) != 0);
 }
 
 function $15($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return !$2_1 & (($1_1 | 0) != 0 & ($0_1 | 0) != 0);
 }
 
 function $16($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return ($0_1 ? 0 : $1_1 ? 1 : 2) | 0;
 }
 
 function $17($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  block : {
   if (!$0_1) {
    break block
   }
   $0_1 = 1;
   block1 : {
    if ($1_1) {
     break block1
    }
    if (!$2_1) {
     break block
    }
    $0_1 = 0;
    if (!$3_1) {
     break block1
    }
    $0_1 = $4_1 ? 2 : 3;
   }
   return $0_1 | 0;
  }
  return 0;
 }
 
 function $18($0_1) {
  $0_1 = $0_1 | 0;
  return ($0_1 | 0) == 127 | 0;
 }
 
 function $19($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return ($1_1 | 0) != 0 & ($0_1 | 0) != 0 & ($2_1 | 0) == 7;
 }
 
 function $20($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  return !$1_1 & ($2_1 | 0) != 0 & (!$4_1 & ($3_1 | 0) != 0);
 }
 
 function $21($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  $2_1 = +$2_1;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  return ($3_1 | 0) != 0 & ($4_1 | 0) != 0 & $1_1 + $2_1 + 1.0 == $0_1;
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
  "attempt_delay": $0, 
  "channel_kind": $1, 
  "end_path": $2, 
  "endpoint_route": $3, 
  "journal": $4, 
  "member_credential": $5, 
  "page_flow": $6, 
  "pj_admit": $7, 
  "pj_errors": $8, 
  "pj_rate": $9, 
  "pj_reply": $10, 
  "protocols": $11, 
  "read_hint": $12, 
  "read_missing": $13, 
  "read_valid": $14, 
  "receiver_send": $15, 
  "recv_open": $16, 
  "recv_reply": $17, 
  "ticket_offer": $18, 
  "ticket_read": $19, 
  "transition_result": $20, 
  "wire_event": $21, 
  "pj_await": $2
 };
}

return asmFunc({});
}

(function(root){"use strict";const transitionBudgetMs=2e3;async function followTransition({rpc:rpc,read:read,code:code,result:result,current:current,signal:signal}){const controller=new AbortController;let timer,onAbort;try{const stop=new Promise((resolve=>{onAbort=()=>{controller.abort();resolve(result)};if(signal?.aborted){onAbort();return}signal?.addEventListener("abort",onAbort,{once:true});timer=setTimeout(onAbort,transitionBudgetMs)}));if(controller.signal.aborted)return result;const advance=async()=>{try{const tick=await rpc("qwiz_tick",{p_code:code},controller.signal);if(!rmp().transition_result(1,+!!tick?.error,+(tick?.data===true),+(tick?.error||tick?.data!==true?false:!!current()),+controller.signal.aborted))return result;const updated=await rpc(read,{p_code:code},controller.signal);return rmp().transition_result(0,+!!updated?.error,+(updated?.data?.code===code),+(updated?.error||updated?.data?.code!==code?false:!!current()),+controller.signal.aborted)?updated:result}catch{return result}};return await Promise.race([stop,advance()])}finally{timer!==void 0&&clearTimeout(timer);signal?.removeEventListener("abort",onAbort)}}const transitionBytes="AGFzbQEAAAABIAZgAn98AX9gAX8AYAJ/fABgAnx8AX9gA398fAF8YAAAAwgHAAEBAgMEBQUEAQEBAQYIAX8BQYDAAAsHWgYGbWVtb3J5AgANcXdpel90cl9iZWdpbgAADnF3aXpfdHJfZmluaXNoAAIMcXdpel90cl9pbml0AAMOcXdpel90cl9pbnNlcnQABAxxd2l6X3RyX3dhaXQABQq4BgeZAQIBfwF8QQAhAgJAAkAgAEEAKAKQxICAAE8NACAAQQ9LDQEgAEEFdCIALQCYwICAAA0AAkAgAEGAwICAAGoiACkDAEIBUg0AIAEgACsDCKEiA0QAAAAAAAAAAGZFDQBBACECIANBACsDiMSAgABjDQELQQEhAiAAQQE6ABggACABOQMIIABCATcDAAsgAg8LIAAQgYCAgAAACwkAEIaAgIAAAAs1AAJAAkAgAEEAKAKQxICAAE8NACAAQQ9LDQEgAEEFdEEAOgCYwICAAAsPCyAAEIGAgIAAAAuUAgMBfwF8An8jgICAgABBgARrIgIkgICAgAACQCABRAAAAAAAwJJAoiIBvUIBhkL/////////b1YNACABmUQAAAAAAAAwQ2YNAAJAIAEgAfwGuSIDYw0AIAMhAQwBCyADRAAAAAAAAPC/oCEBC0EAIQQCQANAIARBgARGDQEgAiAEaiIFQgA3AwAgBUEYakEAOgAAIAVBEGpCADcDACAEQSBqIQQMAAsLQYDAgIAAIAJBgAT8CgAAQQAgAEEARzoAmMSAgABBAEIANwOQxICAAEEAIAFEAAAAAAAwoUCgIgE5A4DEgIAAQQBEAAAAAAB8tUAgAUQAAAAAAHy1QKAgABs5A4jEgIAAIAJBgARqJICAgIAAC3sBAn9BAEEAKAKUxICAACICQQFqQQ9xNgKUxICAAEEAQQAoApDEgIAAQQFqIgNBECADQRBJGzYCkMSAgAACQCACQRBJDQAgAhCBgICAAAALIAJBBXQiA0EAOgCYwICAACADIAAgAaE5A5DAgIAAIANCADcDgMCAgAAgAgvEAQIBfAF/RAAAAAAAAAAAIQMCQAJAIABBACgCkMSAgABPDQAgAEEPSw0BQQAtAJjEgIAADQBEAAAAAAAA+H8gASAAQQV0KwOQwICAAKEiASACIAIgAmIiABsiAiACIAEgASABYiIEGyIBIAIgAWQbIAAgBHIbIgJBACsDgMSAgAAiAWNFDQBEAAAAAAAAWUAgASACoSIDIAMgA2IbIgNEAAAAAAAAWUAgA0QAAAAAAABZQGQbIQMLIAMPCyAAEIGAgIAAAAsDAAALC6kEAQBBgMAAC6AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADChQAAAAAAAFL5AAAAAAAAAAAAAAAAAAAAAAA==";let compiledTransition;function qwizCompatPhase(){var bufferView;var base64ReverseLookup=new Uint8Array(123);for(var i=25;i>=0;--i){base64ReverseLookup[48+i]=52+i;base64ReverseLookup[65+i]=i;base64ReverseLookup[97+i]=26+i}base64ReverseLookup[43]=62;base64ReverseLookup[47]=63;function base64DecodeToExistingUint8Array(uint8Array,offset,b64){var b1,b2,i=0,j=offset,bLength=b64.length,end=offset+(bLength*3>>2)-(b64[bLength-2]=="=")-(b64[bLength-1]=="=");for(;i<bLength;i+=4){b1=base64ReverseLookup[b64.charCodeAt(i+1)];b2=base64ReverseLookup[b64.charCodeAt(i+2)];uint8Array[j++]=base64ReverseLookup[b64.charCodeAt(i)]<<2|b1>>4;j<end&&(uint8Array[j++]=b1<<4|b2>>2);j<end&&(uint8Array[j++]=b2<<6|base64ReverseLookup[b64.charCodeAt(i+3)])}return uint8Array}function initActiveSegments(imports){base64DecodeToExistingUint8Array(bufferView,8709,"MKFAAAAAAAAUvkA=")}var scratchBuffer=new ArrayBuffer(16);var i32ScratchView=new Int32Array(scratchBuffer);new Float32Array(scratchBuffer);var f64ScratchView=new Float64Array(scratchBuffer);function wasm2js_scratch_load_i32(index){return i32ScratchView[index]}function wasm2js_scratch_store_f64(value){f64ScratchView[0]=value}function wasm2js_trap(){throw new Error("abort")}function wasm2js_memory_copy(dest,source,size){bufferView.copyWithin(dest,source,source+size)}function asmFunc(imports){var buffer=new ArrayBuffer(65536);var HEAP8=new Int8Array(buffer);new Int16Array(buffer);var HEAP32=new Int32Array(buffer);var HEAPU8=new Uint8Array(buffer);new Uint16Array(buffer);var HEAPU32=new Uint32Array(buffer);new Float32Array(buffer);var HEAPF64=new Float64Array(buffer);Math.imul;Math.fround;var Math_abs=Math.abs;Math.clz32;var Math_min=Math.min;Math.max;var Math_floor=Math.floor;var Math_ceil=Math.ceil;Math.trunc;Math.sqrt;var global$0=8192;function $0($0_1,$1){$0_1|=0;$1=+$1;var $2_1=0,$3_1=0;block1:{block:{if(HEAPU32[2180]<=$0_1>>>0)break block;if($0_1>>>0>15)break block1;$0_1<<=5;if(HEAPU8[$0_1+8216|0])break block;$0_1=$0_1- -8192|0;block2:{if(HEAP32[$0_1>>2]!=1|HEAP32[$0_1+4>>2])break block2;$2_1=$1-HEAPF64[$0_1+8>>3];if(!($2_1>=0))break block2;if(HEAPF64[1089]>$2_1)break block}$3_1=1;HEAP8[$0_1+24|0]=1;HEAPF64[$0_1+8>>3]=$1;HEAP32[$0_1>>2]=1;HEAP32[$0_1+4>>2]=0}return $3_1|0}wasm2js_trap()}function $2($0_1){$0_1|=0;block1:{if($0_1>>>0<HEAPU32[2180]){if($0_1>>>0>15)break block1;HEAP8[8216+($0_1<<5)|0]=0}return}wasm2js_trap()}function $3($0_1,$1){$0_1|=0;$1=+$1;var $2_1=0,$3_1=0,$4_1=0,$5_1=0;$4_1=global$0-512|0;global$0=$4_1;$1*=1200;wasm2js_scratch_store_f64(+$1);$3_1=wasm2js_scratch_load_i32(1)|0;$2_1=wasm2js_scratch_load_i32(0)|0;block:{if(($3_1<<1|$2_1>>>31)>>>0>4292870143|Math_abs($1)>=4503599627370496)break block;$5_1=$1;if(Math_abs($1)<0x8000000000000000){$2_1=Math_abs($1)>=1?~~($1>0?Math_min(Math_floor($1*2.3283064365386963e-10),4294967295):Math_ceil(2.3283064365386963e-10*($1-+(~~$1>>>0>>>0))))>>>0:0;$3_1=~~$1>>>0}else{$2_1=-2147483648;$3_1=0}$1=+($3_1>>>0)+4294967296*+($2_1|0);if(!($1>$5_1))break block;$1+=-1}$3_1=0;while(1){if(!(($3_1|0)==512)){$2_1=$3_1+$4_1|0;HEAP32[$2_1>>2]=0;HEAP32[$2_1+4>>2]=0;HEAP8[$2_1+24|0]=0;$2_1=$2_1+16|0;HEAP32[$2_1>>2]=0;HEAP32[$2_1+4>>2]=0;$3_1=$3_1+32|0;continue}break}wasm2js_memory_copy(8192,$4_1,512);HEAP8[8728]=($0_1|0)!=0;HEAP32[2180]=0;HEAP32[2181]=0;$1+=2200;HEAPF64[1088]=$1;HEAPF64[1089]=$0_1?5500:$1+5500;global$0=$4_1+512|0}function $4($0_1,$1){$0_1=+$0_1;$1=+$1;var $2_1=0,$3_1=0;$3_1=HEAP32[2181];HEAP32[2181]=$3_1+1&15;$2_1=HEAP32[2180]+1|0;HEAP32[2180]=$2_1>>>0>=16?16:$2_1;$3_1>>>0>=16&&wasm2js_trap();$2_1=$3_1<<5;HEAP8[$2_1+8216|0]=0;HEAPF64[$2_1+8208>>3]=$0_1-$1;HEAP32[$2_1+8192>>2]=0;HEAP32[$2_1+8196>>2]=0;return $3_1|0}function $5($0_1,$1,$2_1){$0_1|=0;$1=+$1;$2_1=+$2_1;var $3_1=0,$4_1=0;block1:{block:{if(HEAPU32[2180]<=$0_1>>>0)break block;if($0_1>>>0>15)break block1;if(HEAPU8[8728])break block;$1-=HEAPF64[8208+($0_1<<5)>>3];$0_1=$2_1!=$2_1;$2_1=$0_1?$1:$2_1;$3_1=$1!=$1;$1=$3_1?$2_1:$1;$1=$0_1|$3_1?NaN:$1<$2_1?$2_1:$1;$2_1=HEAPF64[1088];if(!($1<$2_1))break block;$1=$2_1-$1;$1=$1!=$1?100:$1;$4_1=$1>100?$1:100}return+$4_1}wasm2js_trap()}bufferView=HEAPU8;initActiveSegments(imports);return{memory:Object.create(Object.prototype,{grow:{},buffer:{get:function(){return buffer}}}),qwiz_tr_begin:$0,qwiz_tr_finish:$2,qwiz_tr_init:$3,qwiz_tr_insert:$4,qwiz_tr_wait:$5}}return asmFunc({})}function transitionPolicy(leader,jitter){let w;if(compiledTransition!==null)try{if(compiledTransition===void 0){const b=atob(transitionBytes),u=Uint8Array.from(b,(c=>c.charCodeAt(0)));compiledTransition=new WebAssembly.Module(u)}w=new WebAssembly.Instance(compiledTransition,{}).exports}catch{compiledTransition=null}w||(w=qwizCompatPhase());w.qwiz_tr_init(leader?1:0,jitter);return{insert:w.qwiz_tr_insert,wait:w.qwiz_tr_wait,begin:w.qwiz_tr_begin,finish:w.qwiz_tr_finish}}function create({read:read,legacy:legacy,leader:leader=false,now:now=()=>Date.now(),random:random=()=>Math.random()}){let unavailable=false;const policy=transitionPolicy(leader,random());const recent=new Map,slots=[];return async function roomRead({rpc:rpc,code:code,previous:previous,current:current=()=>true,defer:defer=()=>{},signal:signal}){const call=name=>rpc(name,{p_code:code});if(unavailable)return current()?call(legacy):{data:null,error:null};let result=await call(read);if(rmp().read_missing(result?.error?.code==="PGRST202"?1:result?.error?.code==="42883"?2:0)){if(!current())return result;unavailable=true;return call(legacy)}if(!rmp().read_valid(+!!result?.error,+!!result?.data,+(result?.error||!result?.data?false:!!current()),+(result?.data?.code===code)))return result;if(result.data._transition?.action==="refresh"){result=await call(read);if(!rmp().read_valid(+!!result?.error,+!!result?.data,+(result?.error||!result?.data?false:!!current()),+(result?.data?.code===code)))return result}const snapshot=result.data,hint=snapshot._transition;const tick=rmp().read_hint(!hint||hint.action==="legacy"?0:hint.action==="tick"?1:2,+!!snapshot.paused,+!!signal?.aborted);if(tick===1)return current()?call(legacy):result;if(tick!==2)return result;const activity=snapshot.activity;const key=JSON.stringify([code,snapshot.room_id??null,snapshot.index,snapshot.phase,snapshot.ends_at??snapshot.cinema_wait_until??null,activity?.type??null,activity?.card_position??activity?.settings?.round_card??null,activity?.settings?._noise_attempt??null]);const stamp=now(),serverAge=Math.max(0,Number(hint.age_ms)||0);let attempt=recent.get(key);if(!attempt){const i=policy.insert(stamp,serverAge),victim=slots[i];victim&&recent.delete(victim.key);attempt={key:key,i:i};recent.set(key,attempt);slots[i]=attempt}const wait=policy.wait(attempt.i,stamp,serverAge);if(wait!==0){defer(wait);return result}if(!current()||!policy.begin(attempt.i,stamp))return result;try{return await followTransition({rpc:rpc,read:read,code:code,result:result,current:current,signal:signal})}finally{slots[attempt.i]===attempt&&policy.finish(attempt.i)}}}root.QwizRoomRead={create:create}})(globalThis);(function(root){"use strict";const native=new WeakSet;const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;const safe=v=>Number.isSafeInteger(v)&&v>=0;const options=()=>({config:{broadcast:{ack:false}}});function endpoint(config){if(!rmp().end_path(+(config?.enabled===true),+(config?.nativeRpc===true),+!!root.WebSocket,+!!root.location))return null;try{const page=new URL(root.location.href),url=new URL(config.endpoint,page);url.protocol==="https:"&&(url.protocol="wss:");url.protocol==="http:"&&(url.protocol="ws:");return rmp().endpoint_route((url.pathname==="/stand/room-events/ws"?1:0)|(!url.search&&!url.hash&&!url.username&&!url.password?2:0)|(page.protocol==="http:"?4:0)|(["127.0.0.1","localhost"].includes(page.hostname)?8:0)|(url.protocol==="ws:"?16:0)|(url.hostname===page.hostname?32:0)|(page.protocol==="https:"?64:0)|(url.protocol==="wss:"?128:0)|(url.host===page.host?256:0)|(config.pagesTransport===true?512:0)|(page.origin==="https://dimkazantsev.github.io"?1024:0)|(["/qwiz-priz-rust/","/qwiz-priz-rust/index.html","/qwiz-priz-rust/workspace.html","/qwiz-priz-rust/presenter.html"].includes(page.pathname)?2048:0)|(url.href==="wss://qwiz-rust-isolated-pilot-20261220.onrender.com/stand/room-events/ws"?4096:0))?url.href:null}catch{return null}}function validPage(p,room,cursor){const q=rmp().journal((p?.room===room?1:0)|(safe(p?.head)?2:0)|(safe(p?.next)?4:0)|(typeof p?.reset==="boolean"?8:0)|(typeof p?.more==="boolean"?16:0)|(Array.isArray(p?.events)?32:0),typeof p?.head==="number"?p.head:0,typeof p?.next==="number"?p.next:0,cursor,Array.isArray(p?.events)?p.events.length:0,+(p?.reset===true),+(p?.more===true));if(q!==2)return !!q;return p.events.every(((e,i)=>rmp().wire_event(typeof e?.seq==="number"?e.seq:NaN,cursor,i,+(e?.kind==="state_changed"),+["ordinary","geography"].includes(e?.source))))}function projectorHost({target:target,code:code,room:room,issue:issue,current:current}){if(!endpoint(root.QwizRustRealtime)||!root.MessageChannel||!target||!uuid.test(room||""))return()=>{};const origin=root.location.origin;let timer,closed=false,port=null,busy=false,last=0,serial=0;const active=()=>!closed&&!target.closed&&current();function release(){serial++;if(port){try{port.postMessage({type:"closed"})}catch{}port.close();port=null}}function stop(){if(closed)return;closed=true;clearInterval(timer);root.removeEventListener("message",connect);release()}function connect(e){if(!rmp().pj_admit(+!!active(),(e.origin===origin?1:0)|(e.source===target?2:0)|(e.data?.type==="qwiz-projector-connect"?4:0)|(e.data?.code===code?8:0)|(e.ports?.length===1?16:0)))return;release();const p=port=e.ports[0],epoch=serial;p.onmessage=async ev=>{if(!rmp().ticket_read(+(port===p),+(epoch===serial),(active()?1:0)|(ev.data?.type==="ticket"?2:0)|(safe(ev.data?.id)?4:0)))return;const id=ev.data.id;if(rmp().pj_rate(+!!busy,Date.now()-last)){p.postMessage({id:id,error:true,kind:"pending"});return}const job={};busy=job;last=Date.now();try{const value=await issue(room);if(!rmp().pj_await(+!closed,+!!active(),+(port===p),+(epoch===serial)))return;if(!rmp().pj_reply((value?.room===room?1:0)|(/^[0-9a-f]{64}$/.test(value?.ticket||"")?2:0)|(safe(value?.expires_at)?4:0),typeof value?.expires_at==="number"?value.expires_at:0,Date.now()/1e3))throw Error("invalid ticket");p.postMessage({id:id,room:room,ticket:value.ticket,expires_at:value.expires_at})}catch(e){if(rmp().pj_await(+!closed,+!!active(),+(port===p),+(epoch===serial))){const s=e?.status,result=rmp().pj_errors(typeof s==="number"?s:NaN,+Number.isInteger(s));p.postMessage(!result?{id:id,error:true,kind:"pending"}:{id:id,error:true,kind:"denied",status:result})}}finally{busy===job&&(busy=false)}};p.start();p.onmessageerror=()=>{port===p&&epoch===serial&&release()};p.postMessage({type:"ready",room:room})}function offer(){if(!active()){stop();return}try{target.postMessage({type:"qwiz-projector-offer",code:code,room:room},origin)}catch{stop()}}root.addEventListener("message",connect);timer=setInterval(offer,1500);offer();return stop}function projectorReceiver(code){const origin=root.location.origin;let port=null,ready=false,closed=false,pending=null,sequence=0;const clear=()=>{port?.close();port=null;ready=false};function fail(){const p=pending;pending=null;clear();if(p){clearTimeout(p.timer);p.reject(Error("projector ticket unavailable"))}}function send(){if(!rmp().receiver_send(+!!ready,+!!pending,+!!pending?.sent))return;pending.sent=true;port.postMessage({type:"ticket",id:pending.id})}function offer(e){if(!rmp().ticket_offer((!closed?1:0)|(!port?2:0)|(e.origin===origin?4:0)|(!!e.source?8:0)|(e.source!==root?16:0)|(e.data?.type==="qwiz-projector-offer"?32:0)|(e.data?.code===code?64:0)))return;const ch=new root.MessageChannel;const p=port=ch.port1;p.onmessage=ev=>{const choice=rmp().recv_reply(+(port===p),+(ev.data?.type==="ready"),+!!pending,+(!!pending&&ev.data?.id===pending.id),+!!ev.data?.error);if(choice===0)return;if(choice===1){ready=true;send();return}if(choice===2){fail();return}const request=pending;pending=null;clearTimeout(request.timer);request.resolve(ev.data)};p.start();try{e.source.postMessage({type:"qwiz-projector-connect",code:code},origin,[ch.port2])}catch{fail()}}root.addEventListener("message",offer);return{credential(){const act=rmp().recv_open(+closed,+!!pending);if(!act)return Promise.reject(Error("projector channel closed"));if(act===1)return pending.promise;let resolve,reject;const promise=new Promise(((a,b)=>{resolve=a;reject=b}));pending={id:++sequence,promise:promise,resolve:resolve,reject:reject,sent:false,timer:setTimeout(fail,4e3)};send();return promise},close(){closed=true;root.removeEventListener("message",offer);fail()}}}function channel(client,code,roomId,role){const config=root.QwizRustRealtime,url=endpoint(config);const k=rmp().channel_kind(+!!url,["player","host","projector"].indexOf(role),+uuid.test(roomId||""),+(typeof config?.projectorCredential==="function"));if(!k)return client.channel("org-next-"+code,options());const receiver=k===2?projectorReceiver(code):null;const handlers=[];let status=()=>{},legacy=null,socket=null,closed=false,started=false,generation=0;let retry=null,opening=null,attempts=0,cursor=0,room=null;const current=g=>!closed&&generation===g;const clear=()=>{clearTimeout(retry);clearTimeout(opening);retry=opening=null};function dropLegacy(){const old=legacy;legacy=null;if(old)try{client.removeChannel(old)?.catch?.((()=>{}))}catch{}}function dropSocket(){const old=socket;socket=null;if(old){old.onopen=old.onmessage=old.onerror=old.onclose=null;try{old.close()}catch{}}}function signal(name,data){for(const h of handlers)h.type==="broadcast"&&h.filter?.event===name&&h.callback(data)}function fallback(g,reason){if(!current(g))return;clear();dropSocket();const epoch=++generation;status(reason);if(!current(epoch))return;try{legacy=client.channel("org-next-"+code,options());for(const h of handlers)legacy.on(h.type,h.filter,((...args)=>{current(epoch)&&h.callback(...args)}));legacy.subscribe(((...args)=>{current(epoch)&&status(...args)}))}catch{legacy=null}const delay=rmp().attempt_delay(attempts++,Math.floor(Math.random()*500));retry=setTimeout((()=>{current(epoch)&&start()}),delay)}async function start(){if(closed)return;clear();const g=++generation;dropLegacy();dropSocket();let ready=false;opening=setTimeout((()=>fallback(g,"TIMED_OUT")),5e3);try{let identity;if(role==="projector"){const p=await(receiver?receiver.credential():config.projectorCredential({code:code,role:role}));if(!uuid.test(p?.room||"")||!/^[0-9a-f]{64}$/.test(p?.ticket||""))throw Error("projector credential unavailable");identity={room:p.room,auth:{kind:"projector",ticket:p.ticket}}}else{const result=await client.auth.getSession();const token=result?.data?.session?.access_token;if(!rmp().member_credential(+!!result?.error,+(typeof token==="string"),typeof token==="string"?token.length:0))throw Error("member credential unavailable");identity={room:roomId,auth:{kind:"member",token:token}}}if(!current(g))return;if(room!==identity.room){room=identity.room;cursor=0}let ws;if(config.pagesTransport===true){const protocols=await config.pagesWsProtocols({url:url,room:identity.room,auth:identity.auth});if(!current(g))return;const roleProtocol=identity.auth.kind==="projector"?"qwiz-pages-projector-v1":"qwiz-pages-member-v1";if(!rmp().protocols((Array.isArray(protocols)?1:0)|(protocols?.[0]===roleProtocol?2:0)|(typeof protocols?.[1]==="string"?4:0)|(typeof protocols?.[1]==="string"&&protocols[1].length<=4096&&/^qwiz-dpop\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(protocols[1])?8:0),Array.isArray(protocols)?protocols.length:0,typeof protocols?.[1]==="string"?protocols[1].length:0))throw Error("Pages proof protocol unavailable");ws=new root.WebSocket(url,protocols)}else ws=new root.WebSocket(url);socket=ws;let pending=false;ws.onopen=()=>{if(current(g))try{ws.send(JSON.stringify({room:room,after:cursor,auth:identity.auth}))}catch{fallback(g,"CHANNEL_ERROR")}};ws.onerror=()=>fallback(g,"CHANNEL_ERROR");ws.onclose=()=>fallback(g,"CLOSED");ws.onmessage=e=>{if(!current(g))return;let p;try{if(typeof e.data!=="string"||e.data.length>65536)throw Error();p=JSON.parse(e.data)}catch{fallback(g,"CHANNEL_ERROR");return}if(!validPage(p,room,cursor)){fallback(g,"CHANNEL_ERROR");return}const action=rmp().page_flow(+ready,+pending,+p.more,+p.reset,p.events.length);pending=!!(action&4);cursor=p.next;if(action===1){signal("phase",{payload:{changed:true}})}else if(action===3){ready=true;clearTimeout(opening);opening=null;attempts=0;status("SUBSCRIBED");pending=false;current(g)&&signal("phase",{payload:{changed:true}})}}}catch{fallback(g,"CHANNEL_ERROR")}}const handle={topic:"realtime:org-next-"+code,on(type,filter,callback){handlers.push({type:type,filter:filter,callback:callback});return handle},subscribe(callback){status=typeof callback==="function"?callback:()=>{};if(!started&&!closed){started=true;Promise.resolve().then(start)}return handle},send(message){return legacy?legacy.send(message):Promise.resolve("ok")},close(){if(closed)return Promise.resolve();closed=true;++generation;clear();dropSocket();dropLegacy();receiver?.close();return Promise.resolve()}};native.add(handle);return handle}function remove(client,handle){return native.has(handle)?handle.close():client?.removeChannel?.(handle)}root.QwizRoomEvents={channel:channel,remove:remove,projectorHost:projectorHost}})(globalThis);(()=>{const stage=globalThis.window?.QwizStage??globalThis.QwizStage;if(!stage)return;let kernel;function policy(){if(kernel!==void 0)return kernel;try{const s=atob("AGFzbQEAAAABLwhgB398fHx8fHwBf2ABfAF8YAABf2ADfH98AX9gAnx8AXxgAn9/AX9gAX8AYAAAAwoJAAECAwIEBQYHBQQBAQEBB2AIBm1lbW9yeQIACHJhbmtfY21wAAAJcmFua19jb2xzAAEJcmFua19kYXRhAAIKcmFua19ncm91cAADCnJhbmtfb3JkZXIABApyYW5rX3BsYWNlAAUJcmFua19zb3J0AAYK6AkJrQIAAkACQAJAAkAgAA4CAAECCwJAAkAgAUQAAAAAAAAAAGRFDQAgBEQAAAAAAAAAAGQNAQtBfyAFIAKhIgFEAAAAAAAAAABkIAFEAAAAAAAAAABjGw8LQX8gASAEoSIBRAAAAAAAAAAAZCABRAAAAAAAAAAAYxshAAwCC0F/IAQgAaEiAUQAAAAAAAAAAGQgAUQAAAAAAAAAAGMbIgANAUF/IAIgBaEiAUQAAAAAAAAAAGQgAUQAAAAAAAAAAGMbDwtBfyAEIAGhIgFEAAAAAAAAAABkIAFEAAAAAAAAAABjGyIADQBBfyAGIAOhIgFEAAAAAAAAAABkIAFEAAAAAAAAAABjGyIADQBBfyACIAWhIgFEAAAAAAAAAABkIAFEAAAAAAAAAABjGw8LIAAL2wEBAXwCQCAARAAAAAAAAABAZQ0ARAAAAAAAAAhAIQECQCAARAAAAAAAAAhAYQ0AAkAgAEQAAAAAAAAQQGINAEQAAAAAAAAAQA8LIABEAAAAAAAAGEBlDQACQCAARAAAAAAAACBAZUUNAEQAAAAAAAAQQA8LIABEAAAAAAAAIkBhDQACQCAARAAAAAAAACRAYg0ARAAAAAAAABRADwtEAAAAAAAAEEBEAAAAAAAAFEAgAEQAAAAAAAAoQGUbIQELIAEPC0QAAAAAAADwPyAAIABEAAAAAAAAAABhGwsIAEGAwICAAAsnAEEDQQEgAkQAAAAAAAAAAGQbQQAgARtBACAARAAAAAAAAAAAZBsLCABBgKCCgAALMgAgACABRAAAAAAAAPA/oCIBIAAgAJ2hRAAAAAAAAAAAYRsgASAARAAAAAAAAAAAZBsL3gQBEH9BACECAkAgAEGACEsNACABQQJLDQBBACEDQYCggoAAIQQDQAJAIAAgA0cNAEEBIQJBASEFA0AgBSAATw0DQQAhBAJAAkACQAJAA0ACQCAEIABJDQBBACEDIAAhBANAIARFDQYgA0GAoIKAAGogA0GAgIKAAGooAgA2AgAgBEF/aiEEIANBBGohAwwACwsgBCAEIAVqIgMgACADIABJGyIGIAVqIgMgACADIABJGyIHIAQgB0sbIQggBiEJIAQhAwNAIANBAnRBgKCCgABqIQogBEECdEGAgIKAAGohCyAJQQJ0IgxBgKCCgABqIQ0DQAJAIAggBEcNACAHIQQMAwsgBEEBaiEOAkACQAJAAkACQCAGIANGDQAgCSAHRg0CIANB/wdLDQkgCigCACIPQYAITw0KIAlBgAhPDQgCQCANKAIAIhBBgAhPDQAgASAPQRhsIhErA4DAgIAAIBErA4jAgIAAIBErA5DAgIAAIBBBGGwiESsDgMCAgAAgESsDiMCAgAAgESsDkMCAgAAQgICAgABBAU4NAgwECyAQEIeAgIAAAAsgCUH/B0sNByAMKAKAoIKAACEQCyAEQQJ0IBA2AoCAgoAAIAlBAWohCSAOIQQMBAsgA0H/B0sNASAKKAIAIQ8LIAsgDzYCACAKQQRqIQogC0EEaiELIANBAWohAyAOIQQMAQsLCwtBgAgQh4CAgAAACyAJEIeAgIAAAAtBgAgQh4CAgAAACyAPEIeAgIAAAAsgBUEBdCEFDAALCyAEIAM2AgAgBEEEaiEEIANBAWohAwwACwsgAgsJABCIgICAAAALAwAACw=="),b=Uint8Array.from(s,(c=>c.charCodeAt(0)));kernel=new WebAssembly.Instance(new WebAssembly.Module(b),{}).exports}catch{kernel=function fallback_96599531f0(){function wasm2js_trap(){throw new Error("abort")}function asmFunc(imports){var buffer=new ArrayBuffer(65536);new Int8Array(buffer);new Int16Array(buffer);var HEAP32=new Int32Array(buffer);new Uint8Array(buffer);new Uint16Array(buffer);new Uint32Array(buffer);new Float32Array(buffer);var HEAPF64=new Float64Array(buffer);var Math_imul=Math.imul;Math.fround;Math.abs;Math.clz32;Math.min;Math.max;Math.floor;Math.ceil;var Math_trunc=Math.trunc;Math.sqrt;function $0($0_1,$1_1,$2_1,$3_1,$4_1,$5_1,$6_1){$0_1|=0;$1_1=+$1_1;$2_1=+$2_1;$3_1=+$3_1;$4_1=+$4_1;$5_1=+$5_1;$6_1=+$6_1;folding_inner0:{block5:{block2:switch($0_1|0){case 0:if(!($1_1>0&$4_1>0)){$1_1=$5_1-$2_1;return($1_1<0?-1:$1_1>0)|0}$1_1-=$4_1;$0_1=$1_1<0?-1:$1_1>0;break block5;case 1:$1_1=$4_1-$1_1;$0_1=$1_1<0?-1:$1_1>0;if($0_1)break block5;break folding_inner0;default:break block2}$1_1=$4_1-$1_1;$0_1=$1_1<0?-1:$1_1>0;if($0_1)break block5;$1_1=$6_1-$3_1;$0_1=$1_1<0?-1:$1_1>0;if($0_1)break block5;break folding_inner0}return $0_1|0}$1_1=$2_1-$5_1;return($1_1<0?-1:$1_1>0)|0}function $1($0_1){$0_1=+$0_1;var $1_1=0;if(!($0_1<=2)){$1_1=3;block1:{if($0_1==3)break block1;if($0_1==4)return 2;if($0_1<=6)break block1;if($0_1<=8)return 4;if($0_1==9)break block1;if($0_1==10)return 5;$1_1=$0_1<=12?4:5}return+$1_1}return+($0_1==0?1:$0_1)}function $2(){return 8192}function $3($0_1,$1_1,$2_1){$0_1=+$0_1;$1_1|=0;$2_1=+$2_1;return 0|($0_1>0&&$1_1?$2_1>0?3:1:0)}function $4(){return 36864}function $5($0_1,$1_1){$0_1=+$0_1;$1_1=+$1_1;$1_1+=1;return+($0_1>0&&$0_1-Math_trunc($0_1)==0?$0_1:$1_1)}function $6($0_1,$1_1){$0_1|=0;$1_1|=0;var $2_1=0,$3_1=0,$4_1=0,$5_1=0,$6_1=0,$7=0,$8=0,$9=0,$10=0,$11=0,$12=0,$13=0,$14=0,$15=0,$16=0,$17=0,$18=0,$19=0,$20=0;block:{if($0_1>>>0>1024|$1_1>>>0>2)break block;$2_1=36864;while(1){if(($0_1|0)!=($3_1|0)){HEAP32[$2_1>>2]=$3_1;$2_1=$2_1+4|0;$3_1=$3_1+1|0;continue}$15=1;$7=1;while(1){if($0_1>>>0<=$7>>>0)break block;$2_1=0;block3:{block8:{block7:{block9:{label1:while(1){if($0_1>>>0<=$2_1>>>0){$3_1=0;$2_1=$0_1;while(1){if(!$2_1)break block3;HEAP32[$3_1+36864>>2]=HEAP32[$3_1+32768>>2];$2_1=$2_1-1|0;$3_1=$3_1+4|0}}$4_1=$2_1+$7|0;$12=$0_1>>>0>$4_1>>>0?$4_1:$0_1;$4_1=$12+$7|0;$8=$0_1>>>0>$4_1>>>0?$4_1:$0_1;$16=$2_1>>>0>$8>>>0?$2_1:$8;$6_1=$12;$3_1=$2_1;label2:while(1){$9=36864+($3_1<<2)|0;$13=32768+($2_1<<2)|0;$14=$6_1<<2;$17=$14+36864|0;while(1){if(($2_1|0)==($16|0)){$2_1=$8;continue label1}$4_1=$2_1+1|0;block13:{block12:{block6:{block11:{if(($3_1|0)!=($12|0)){if(($6_1|0)==($8|0))break block6;if($3_1>>>0>1023)break block7;$10=HEAP32[$9>>2];if($10>>>0>=1024)break block8;if($6_1>>>0>=1024)break block9;$11=HEAP32[$17>>2];if($11>>>0<1024){$5_1=Math_imul($10,24);$18=HEAPF64[$5_1+8192>>3];$19=HEAPF64[$5_1+8200>>3];$20=HEAPF64[$5_1+8208>>3];$5_1=Math_imul($11,24);if(($0($1_1,$18,$19,$20,HEAPF64[$5_1+8192>>3],HEAPF64[$5_1+8200>>3],HEAPF64[$5_1+8208>>3])|0)>0)break block11;break block12}wasm2js_trap()}if($6_1>>>0>1023)break block9;$11=HEAP32[$14+36864>>2]}HEAP32[32768+($2_1<<2)>>2]=$11;$6_1=$6_1+1|0;$2_1=$4_1;continue label2}if($3_1>>>0>1023)break block13;$10=HEAP32[$9>>2]}HEAP32[$13>>2]=$10;$9=$9+4|0;$13=$13+4|0;$3_1=$3_1+1|0;$2_1=$4_1;continue}break}break}break}wasm2js_trap()}wasm2js_trap()}wasm2js_trap()}wasm2js_trap()}$7<<=1}}}return $15|0}return{memory:Object.create(Object.prototype,{grow:{},buffer:{get:function(){return buffer}}}),rank_cmp:$0,rank_cols:$1,rank_data:$2,rank_group:$3,rank_order:$4,rank_place:$5,rank_sort:$6}}return asmFunc({})}()}return kernel}const{esc:esc,fmt:fmt}=stage,orig={rankingList:stage.rankingList,teamMatrix:stage.teamMatrix,questionStats:stage.questionStats,explicitRank:stage.explicitRank,matrixCols:stage.matrixCols};function sortRows(rows,mode,k){const list=[...rows||[]];if(list.length<2)return list;const keys=list.map((r=>mode===0?[Number(r.rank||r.position),Number(r.score)||0,0]:mode===1?[Number(r.correct_rate),Number(r.index),0]:[Number(r.incorrect_rate??100-r.correct_rate),Number(r.index),Number(r.incorrect)]));const ranked=mode===0?keys.reduce(((v,a)=>v+(a[0]>0)),0):0;const finite=keys.every((a=>a.every(((v,i)=>Number.isFinite(v)||mode===0&&i===0&&Number.isNaN(v)))));if(list.length<=1024&&finite&&(!ranked||ranked===list.length)){const d=new Float64Array(k.memory.buffer,k.rank_data(),3*list.length);for(let i=0;i<keys.length;i++)d.set(keys[i],3*i);if(k.rank_sort(list.length,mode)){const p=new Uint32Array(k.memory.buffer,k.rank_order(),list.length);return Array.from(p,(j=>list[j]))}}return list.map(((v,i)=>i)).sort(((i,j)=>k.rank_cmp(mode,...keys[i],...keys[j]))).map((i=>list[i]))}function explicitRank(value,i){const k=policy();if(typeof i!=="number")return orig.explicitRank(value,i);return k.rank_place(Number(value),i)}function rankOf(row,isTeam,i){return explicitRank(row.rank||row.position,i)}function rankingList(rows,{isTeam:isTeam=false,limit:limit=1/0,dense:dense=false,showCorrect:showCorrect=false,showTime:showTime=false}={}){const k=policy();const ordered=sortRows(rows,0,k);if(!ordered.length)return'<p class="projection-final-empty">Результаты пока недоступны.</p>';const visible=ordered.slice(0,limit);return'<ol class="finale-rank-list'+(isTeam&&dense&&visible.length>6?" is-dense":"")+'" aria-label="'+(isTeam?"Рейтинг команд":"Личный рейтинг")+'">'+visible.map(((r,i)=>{const place=rankOf(r,isTeam,i),name=isTeam?r.name||r.label||"Команда":r.nickname||r.name||"Участник";const details=[];isTeam&&r.boost?.title&&details.push(r.boost.title);isTeam&&showTime&&r.mean_seconds!=null&&Number.isFinite(Number(r.mean_seconds))&&details.push(Number(r.mean_seconds).toLocaleString("ru-RU",{minimumFractionDigits:1,maximumFractionDigits:1})+" с / чел.");!isTeam&&showCorrect&&r.correct!=null&&details.push(fmt(r.correct)+" верных");return'<li class="finale-rank-row'+(place===1?" is-leader":"")+'"><span class="finale-rank-place" aria-label="Место '+place+'">'+place+'</span><div class="finale-rank-name"><strong>'+esc(name)+"</strong>"+(details.length?"<small>"+esc(details.join(" · "))+"</small>":"")+'</div><b class="finale-rank-score">'+fmt(r.score)+"</b></li>"})).join("")+"</ol>"+(ordered.length>visible.length?'<p class="projection-rank-more">Ещё '+(ordered.length-visible.length)+" · полный рейтинг на устройствах игроков</p>":"")}function matrixCols(n){const k=policy();return typeof n!=="number"?orig.matrixCols(n):k.rank_cols(n)}function teamMatrix(rows,{ranked:ranked=false,value:value=t=>fmt(t.score),details:details=t=>t.boost?.title||""}={}){const k=policy();const items=ranked?sortRows(rows,0,k):[...rows||[]];if(!items.length)return'<p class="round-empty">Результаты пока недоступны</p>';return'<ol class="team-matrix team-matrix-results" aria-label="Все команды" style="--matrix-cols:'+matrixCols(items.length)+'">'+items.map(((t,i)=>{const detail=details(t),place=ranked?rankOf(t,true,i):explicitRank(t.rank,i);return'<li class="team-matrix-card'+(place===1?" is-leader":"")+'" data-team-id="'+esc(t.id??i)+'"><span class="team-matrix-rank">'+place+'</span><strong class="team-matrix-name">'+esc(t.name||t.label||"Команда")+'</strong><b class="team-matrix-score">'+esc(value(t))+"</b>"+(detail?'<small class="team-matrix-detail">'+esc(detail)+"</small>":"")+"</li>"})).join("")+"</ol>"}function questionStats(rows){const k=policy();const scored=[],eligible=[];for(const x of rows||[]){const flags=k.rank_group(Number(x.participants),+(x.correct_rate!=null),Number(x.answered));flags&1&&scored.push(x);flags&2&&eligible.push(x)}const items=(list,errors=false)=>list.map((x=>'<li><span class="insight-question-number">'+(Number(x.index)+1)+"</span><div><strong>"+esc(x.prompt)+"</strong><small>"+x.correct+" из "+x.participants+" верно · "+x.incorrect+" ошибок · "+x.unanswered+' без ответа</small></div><b title="'+(errors?"Доля ошибочных ответов":"Доля правильных ответов")+'">'+fmt(errors?x.incorrect_rate??100-x.correct_rate:x.correct_rate)+"%</b></li>")).join("");const best=sortRows(scored,1,k).slice(0,3);const hardest=sortRows(eligible,2,k).slice(0,3);return'<div class="question-insights"><section><h2>Знаем лучше всего</h2><p>Три вопроса с наибольшей долей верных ответов.</p><ol>'+items(best)+"</ol></section><section><h2>Чаще ошибались</h2><p>Три вопроса с наибольшей долей ошибок. Пропуски считаются отдельно.</p><ol>"+items(hardest,true)+'</ol></section></div><details class="all-question-stats"><summary>Все вопросы · '+rows.length+"</summary><ol>"+items(rows)+"</ol></details>"}Object.assign(stage,{explicitRank:explicitRank,matrixCols:matrixCols,rankingList:rankingList,teamMatrix:teamMatrix,questionStats:questionStats})})();
})();