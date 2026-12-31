'use strict';
/* КВИЗ-ПРИЗ: synchronised team arcade. Client shows state; Postgres owns scores, boosts and achievements. */
window.QwizArcade=(()=>{
 /* GENERATED (wasm2js 123), Rust WASM SHA-256 0b1b876afe7397cc1a21318337ce331edc461f23dbf31fd9362838aa72a260b4; do not edit */
function createArcadeCompatibility(){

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
 function $0($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  if ($0_1 | $1_1) {
   return 0
  }
  if (!$3_1) {
   return 1
  }
  return ($2_1 | 0) != 0 | 0;
 }
 
 function $1($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = +$3_1;
  return ($0_1 | 0) != 0 & ($1_1 | 0) != 0 & ($2_1 | 0) != 0 & $3_1 > 0.0;
 }
 
 function $2($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return ($0_1 | 0) != 0 & ($1_1 | 0) != 0;
 }
 
 function $3($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  if (($0_1 | 0) == 1) {
   return ($1_1 ? 1 : 2) | 0
  }
  return (($2_1 | 0) == 1 ? 3 : ($2_1 | 0) == 2 ? 4 : 0) | 0;
 }
 
 function $4($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = +$3_1;
  $4_1 = +$4_1;
  return ($0_1 | 0) != 0 & ($1_1 | 0) != 0 & (!$2_1 & $3_1 > $4_1);
 }
 
 function $5($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  $5_1 = $5_1 | 0;
  $3_1 = ($2_1 | 0) == 2 ? ($3_1 ? 2 : 0) : 0;
  $1_1 = !$1_1 & ($0_1 | 0) != 0;
  if (!$0_1 | $4_1) {
   return $1_1 | $3_1 | 4
  }
  $0_1 = $3_1 | ($1_1 | ($5_1 ? 4 : 0));
  return ($5_1 ? $0_1 : (($2_1 | 0) != 2 ? 8 : 0) | $0_1) | 0;
 }
 
 function $6($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  if ($0_1) {
   return 0
  }
  if (!$1_1) {
   return 1
  }
  $0_1 = 2;
  block2 : {
   block3 : {
    switch ($2_1 - 2 | 0) {
    case 3:
     if ($3_1) {
      break block2
     }
     break;
    case 0:
    case 1:
     break block2;
    default:
     break block3;
    };
   }
   $0_1 = $3_1 ? 4 : 3;
  }
  return $0_1 | 0;
 }
 
 function $7($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  $5_1 = $5_1 | 0;
  return !$2_1 & ($0_1 | 0) == 2 & ($1_1 | 0) != 0 & ($3_1 | 0) != 0 & (!$4_1 & ($5_1 | 0) != 0);
 }
 
 function $8($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return !$0_1 & (($1_1 | 0) != 0 & ($2_1 | 0) != 0);
 }
 
 function $9($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  if ($0_1) {
   return 1
  }
  if ($1_1) {
   return 2
  }
  return ($2_1 ? 3 : 0) | 0;
 }
 
 function $10($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  return ($0_1 | 0) != 0 & ($1_1 | 0) != 0 & ($2_1 | 0) != 0 & ($3_1 | 0) != 0 & ($4_1 | 0) != 0;
 }
 
 function $11($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  var $5_1 = 0;
  $5_1 = 0;
  block : {
   if (($1_1 | 0) != 12 | $0_1) {
    break block
   }
   $5_1 = 1;
   if (!$2_1 | !$3_1) {
    break block
   }
   $5_1 = $4_1 ? 1 : 2;
  }
  return $5_1 | 0;
 }
 
 function $12($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  var $4_1 = 0, $5_1 = 0;
  $4_1 = 2;
  $5_1 = 1;
  block : {
   if ($1_1) {
    break block
   }
   $5_1 = ($2_1 | 0) != 0;
   if (!$0_1) {
    break block
   }
   $4_1 = $3_1 ? 2 : 0;
  }
  return $4_1 | $5_1;
 }
 
 function $13($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  if (!$0_1) {
   return ($1_1 | 0) != 0 | 0
  }
  if (!$2_1) {
   return 2
  }
  if (!$3_1) {
   return 3
  }
  return ($1_1 ? 5 : 4) | 0;
 }
 
 function $14($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = +$2_1;
  $3_1 = +$3_1;
  return ($0_1 | 0) != 0 & $1_1 - 1 >>> 0 < 2 & $2_1 > $3_1;
 }
 
 function $15($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return ($0_1 | $1_1) != 0 | 0;
 }
 
 function $16($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return !$1_1 & ($0_1 | 0) != 0;
 }
 
 function $17($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = +$2_1;
  $3_1 = +$3_1;
  block9 : {
   block5 : {
    block8 : {
     block7 : {
      block3 : {
       block2 : {
        block6 : {
         block4 : {
          switch ($0_1 | 0) {
          case 0:
           switch ($1_1 | 0) {
           case 0:
            break block6;
           case 1:
            break block7;
           case 2:
            break block8;
           default:
            break block5;
           };
          case 1:
           if (!$1_1) {
            break block6
           }
           break block5;
          case 2:
           break block2;
          case 3:
           break block3;
          case 4:
           break block4;
          default:
           break block5;
          };
         }
         if (($1_1 | 0) != 4) {
          break block5
         }
        }
        return +($2_1 + 1.0);
       }
       if (($1_1 | 0) != 3) {
        break block5
       }
       break block9;
      }
      switch ($1_1 - 2 | 0) {
      case 0:
      case 3:
       break block9;
      default:
       break block5;
      };
     }
     return +($2_1 - $3_1);
    }
    $2_1 = 0.0;
   }
   return +$2_1;
  }
  return +($2_1 + $3_1);
 }
 
 function $18($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  $5_1 = $5_1 | 0;
  $6_1 = $6_1 | 0;
  $7_1 = $7_1 | 0;
  block : {
   if (!$0_1 | !$3_1) {
    break block
   }
   block3 : {
    block4 : {
     block2 : {
      switch ($1_1 - 1 | 0) {
      case 0:
       if ($4_1) {
        break block
       }
       if ($5_1) {
        break block4
       }
       break block;
      case 2:
       break block;
      case 1:
       break block2;
      case 3:
       break block3;
      default:
       break block4;
      };
     }
     if (!$2_1) {
      break block
     }
    }
    return 1;
   }
   if (!$6_1) {
    break block
   }
   return ($7_1 | 0) != 0 | 0;
  }
  return 0;
 }
 
 function $19($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return !$2_1 & ($0_1 | $1_1) != 0;
 }
 
 function $20($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  return !($1_1 | $2_1) & (($0_1 | 0) != 0 & ($3_1 | 0) != 0) & ($4_1 | 0) != 0;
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
  "active_action": $0, 
  "ballot_choose": $1, 
  "ballot_key": $2, 
  "ballot_menu": $3, 
  "ballot_modal": $4, 
  "board_flags": $5, 
  "board_status": $6, 
  "can_answer": $7, 
  "current_action": $8, 
  "game_verdict": $9, 
  "host_view": $10, 
  "memory_gate": $11, 
  "memory_tile": $12, 
  "memory_verdict": $13, 
  "projection_vote": $14, 
  "read_fallback": $15, 
  "read_ready": $16, 
  "tap_count": $17, 
  "tap_enabled": $18, 
  "transition": $19, 
  "wallet_vote": $20, 
  "host_panel": $2, 
  "read_prepare": $2, 
  "wallet_effect": $15
 };
}

return asmFunc({});
}

 const domain=(()=>{try{return new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob('AGFzbQEAAAABVgpgBH9/f38Bf2AEf39/fAF/YAJ/fwF/YAN/f38Bf2AFf39/fHwBf2AGf39/f39/AX9gBX9/f39/AX9gBH9/fHwBf2AEf398fAF8YAh/f39/f39/fwF/AxYVAAECAwQFAAUDAwYGAAAHAgIICQMGBAUBcAEBAQUEAQEBAQfnAhkGbWVtb3J5AgANYWN0aXZlX2FjdGlvbgAADWJhbGxvdF9jaG9vc2UAAQpiYWxsb3Rfa2V5AAILYmFsbG90X21lbnUAAwxiYWxsb3RfbW9kYWwABAtib2FyZF9mbGFncwAFDGJvYXJkX3N0YXR1cwAGCmNhbl9hbnN3ZXIABw5jdXJyZW50X2FjdGlvbgAIDGdhbWVfdmVyZGljdAAJCWhvc3RfdmlldwAKC21lbW9yeV9nYXRlAAsLbWVtb3J5X3RpbGUADA5tZW1vcnlfdmVyZGljdAAND3Byb2plY3Rpb25fdm90ZQAODXJlYWRfZmFsbGJhY2sADwpyZWFkX3JlYWR5ABAJdGFwX2NvdW50ABELdGFwX2VuYWJsZWQAEgp0cmFuc2l0aW9uABMLd2FsbGV0X3ZvdGUAFApob3N0X3BhbmVsAAIMcmVhZF9wcmVwYXJlAAINd2FsbGV0X2VmZmVjdAAPCsYGFR8AAkAgASAAckUNAEEADwsCQCADDQBBAQ8LIAJBAEcLIAAgAEEARyABQQBHcSACQQBHcSADRAAAAAAAAAAAZHELDQAgAEEARyABQQBHcQsmAAJAIABBAUcNAEEBQQIgARsPC0EDQQRBACACQQJGGyACQQFGGwsXACAAQQBHIAFBAEdxIAJFIAMgBGRxcQteAEECQQAgAxtBACACQQJGGyEDIAFFIABBAEdxIQECQAJAIABFDQAgBEUNAQsgAyABckEEcg8LQQRBACAFGyABciADciEAAkAgBQ0AIABBAEEIIAJBAkYbciEACyAACz8AAkAgAEUNAEEADwsCQCABDQBBAQ8LQQIhAAJAAkACQCACQX5qDgQCAgEAAQsgAw0BC0EEQQMgAxshAAsgAAshACAAQQJGIAJFcSABQQBHcSADQQBHcSAERSAFQQBHcXELEQAgAUEARyACQQBHcSAARXELHwACQCAARQ0AQQEPCwJAIAFFDQBBAg8LQQNBACACGwsfACAAQQBHIAFBAEdxIAJBAEdxIANBAEdxIARBAEdxCy8BAX9BACEFAkAgAA0AIAFBDEcNAEEBIQUgAkUNACADRQ0AQQFBAiAEGyEFCyAFCy0BAn9BAiEEQQEhBQJAIAENACACQQBHIQUgAEUNAEECQQAgAxshBAsgBCAFcgsqAAJAIAANACABQQBHDwsCQCACDQBBAg8LAkAgAw0AQQMPC0EFQQQgARsLFgAgAEEARyABQX9qQQJJcSACIANkcQsKACABIAByQQBHCwsAIABBAEcgAUVxC3sAAkACQAJAAkACQAJAAkACQAJAAkAgAA4FAAEEBQIICyABDgMCBQYHCyABRQ0BDAYLIAFBBEcNBQsgAkQAAAAAAADwP6APCyABQQNHDQMMBAsgAUF+ag4EAwICAwILIAIgA6EPC0QAAAAAAAAAACECCyACDwsgAiADoAtGAAJAIABFDQAgA0UNAAJAAkACQAJAIAFBf2oOBAABBAMCCyAEDQMgBQ0BDAMLIAJFDQILQQEPCyAGRQ0AIAdBAEcPC0EACw4AIAEgAHJBAEcgAkVxCxoAIARBAEcgAEEARyADQQBHcSACIAFyRXFxCw=='),c=>c.charCodeAt(0))),{}).exports;}catch{return createArcadeCompatibility();}})();
 const roundMode=m=>m==='sequence_memory'?5:tapMode(m);
 const voteStage=s=>s==='strategy'?1:s==='option'?2:0, stratType=s=>s==='sabotage'?1:s==='support'?2:0;
 const voteMenu=(stage,target,strategy)=>[[],STRATEGIES,null,HINDRANCES,BOOSTS][domain.ballot_menu(voteStage(stage),+!!target,stratType(strategy))]??STRATEGIES.filter(x=>x[0]==='support');
 const tapKernel=(()=>{try{const b=Uint8Array.from(atob('AGFzbQEAAAABLwZgB398fHx/fHwBf2ABfAF8YAR/fHx8AXxgAn9/AX9gBX9/fHx/AX9gA398fAF/AwkIAAECAQMDBAUFBAEBAQEHiQEJBm1lbW9yeQIACnRhcF9hY3Rpb24AAA50YXBfYmF0Y2hfc2l6ZQABEnRhcF9mbHVzaF9kZWNpc2lvbgACC3RhcF9yZXNlcnZlAAMOdGFwX3JldHJ5X2Jhc2UABAx0YXBfc2NoZWR1bGUABQp0YXBfc3RhdHVzAAYOdGFwX3N0b3BfcmV0cnkABwr1BAj1AQIBfwF+AkAgASACZA0AQQEhBwJAAkACQAJAAkAgAEF/ag4EAAIEAQMLIAQNBEQAAAAAAIizQCEFAkAgA70iCEJ/fEL+////////B1YgCEL///////////8Ag0KAgICAgICAeHxC/////////+//AFYgCEIAU3JxDQBEAAAAAACIs0BEAAAAAABAf0AgA0SamZmZmZnJP6IiBSAFRAAAAAAAQH9AYxsiBSAFRAAAAAAAiLNAZBshBQtBACEHIAEgAiAFoWZFDQIMAwtBAg8LQQAhByABIAVkDQELQQFBAyAGRAAAAAAAAEhAZhshBwsgBw8LQQALOwEBf0QAAAAAAAD4f0QAAAAAAAAUQCAAIAAgAGIiARsiAEQAAAAAAAAUQCAARAAAAAAAABRAYxsgARsLQwACQCAARQ0AIAEgAmZFDQBEAAAAAAAA8L8PCwJAIANEAAAAAAAAdEBjDQBEAAAAAAAAAAAPC0QAAAAAAAB0QCADoQuTAQIBfAF+RAAAAAAAiLNAIQECQCAAvSICQn98Qv7///////8HViACQv///////////wCDQoCAgICAgIB4fEL/////////7/8AViACQgBTcnENAEQAAAAAAIizQEQAAAAAAEB/QCAARJqZmZmZmck/oiIAIABEAAAAAABAf0BjGyIAIABEAAAAAACIs0BkGyEBCyABCxYAQZADIAFBAyABQQNJG3RBwAIgABsLCAAgASAAckULJQACQCAARQ0AQQEPCwJAIAENACACIANlDQBBAA8LQQJBAyAEGwshACABRAAAAAAATM1AZCACRAAAAAAAABhAZHIgAEEAR3IL'),c=>c.charCodeAt(0));return new WebAssembly.Instance(new WebAssembly.Module(b),{}).exports;}catch{return null;}})();
 const tapMode=m=>m==='tug'?1:m==='blitz'?2:m==='captain'?3:m==='rocket'?4:0;
 const META={
  blitz:{title:'Блиц-консенсус',desc:'Сначала голосует каждый участник. Затем капитан видит мнения команды и выбирает окончательный ответ.',cta:'ГОЛОСОВАТЬ'},
  tug:{title:'Тап-баттл',desc:'Все участники нажимают кнопку одновременно. Итоги появятся после завершения. Если преподаватель включил учёт размера команд, результат сравнивается с поправкой на состав.',cta:'ЖМИ'},
  captain:{title:'Дуэль капитанов',desc:'Открывайте по две плитки и собирайте пары. Быстрее всех!',cta:'ОТКРЫТЬ ПЛИТКУ'},
   sequence_memory:{title:'Секретный код',desc:'Запомните последовательность символов и воспроизведите весь порядок. Каждый участник играет за свою команду.',cta:'ПОДТВЕРДИТЬ'}
 };
 const COLORS=['#9470e2','#b58add','#e6a95d','#76ad83','#ea7f9b','#a78be5','#bb86c8'];
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const BOOSTS=[['headstart','Фора +12','+12 очков вашей команде'],['teamwork','Командный рывок','+3 за каждого участника, до 24'],['momentum','Импульс','+15% к текущим очкам, до 30']];
 const HINDRANCES=[['time_fog','Туман времени','−25% времени на следующие 3 вопроса'],['blind_zone','Слепая зона','Только 2 случайных варианта в следующих 3 подходящих вопросах'],['resource_intercept','Перехват ресурсов','10% очков соперника (до 10) переходят победителю']];
 const STRATEGIES=[['support','Зелёный маршрут','Усиление собственной команды'],['sabotage','Красный манёвр','Ограничение для главного соперника']];
 const ALL_VOTES=[...BOOSTS,...HINDRANCES,...STRATEGIES];
 // Clear vector identity: green shield helps our team, red target hinders a rival.
 function strategyIcon(id){
  if(id!=='support'&&id!=='sabotage')return '';
  const inner=id==='support'
   ?'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'
   :'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>';
  return '<span class="arcade-strategy-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+inner+'</svg></span>';
 }

  const ui={player:null,screen:null,host:null};let wallet={code:null,client:null,roomId:null,lastFetch:0,busy:false,view:null};
 const isArcade=a=>!!META[a?.settings?.arcade_mode];
 function modeTitle(mode){return META[mode]?.title||'Командная игра'}
 const currentTime=tr=>Date.now()+(tr.offset||0);
 const setText=(node,value)=>{const text=String(value);if(node&&node.textContent!==text)node.textContent=text;};
 // Avoid ambiguous operator precedence: timestamps are always milliseconds.
 const left=(end,tr)=>Math.max(0,Math.ceil(((Date.parse(end)||0)-currentTime(tr))/1000));
 function art(mode){
  // A real CSS-3D stage (multiple independently transformed depth planes),
  // rather than a flat emoji or an image with a perspective filter.
  const ground='<span class="arcade-3d-horizon" aria-hidden="true"></span><span class="arcade-3d-shadow" aria-hidden="true"></span>';
  if(mode==='rocket')return '<div class="arcade-runner-world" role="img" aria-label="Пиксельный динозавр перепрыгивает кактусы"><div class="arcade-runner-sky"><i></i><i></i><i></i></div>'+
    '<div class="arcade-runner-character" data-runner-character><svg class="dino-pixel" viewBox="0 0 96 100" aria-hidden="true" shape-rendering="crispEdges">'+
    '<path d="M50 7H78V13H84V34H76V42H61V48H55V59H49V68H43V73H33V68H25V60H19V52H12V42H18V47H24V53H34V38H40V22H50Z" fill="#353544"/>'+
    '<path d="M64 18H71V25H64Z" fill="#faf9ff"/><path d="M66 19H70V23H66Z" fill="#282739"/>'+
    '<path d="M63 34H81V39H63Z" fill="#faf9ff"/><path d="M55 52H64V56H59V65H55Z" fill="#353544"/>'+
    '<g class="dino-leg-a" fill="#353544"><path d="M38 67H47V83H52V89H33V84H38Z"/></g>'+
    '<g class="dino-leg-b" fill="#353544"><path d="M52 65H61V82H67V89H49V84H52Z"/></g></svg></div>'+
    '<div class="arcade-runner-obstacle" data-runner-obstacle><svg viewBox="0 0 52 86" class="dino-cactus" shape-rendering="crispEdges" aria-hidden="true"><path d="M20 6H31V78H20Z M9 25H18V51H9Z M9 45H26V54H9Z M33 34H43V60H33Z M26 51H43V61H26Z M16 77H36V84H16Z" fill="#4c806c"/></svg></div><div class="arcade-runner-floor"></div><span class="arcade-runner-score" aria-hidden="true">ДИНО · ЗАБЕГ</span></div>';
  if(mode==='tug')return '<div class="arcade-tap-stage" aria-hidden="true"><div class="arcade-tap-glow"></div><span class="arcade-tap-sparks">✧　✦　✧</span></div>';
  if(mode==='sequence_memory')return '<div class="arcade-secret-scene" data-secret-stage role="status" aria-live="off"><span class="arcade-secret-eyebrow" data-secret-phase>ПОДГОТОВКА КОДА</span><span class="arcade-secret-symbol" data-secret-symbol>✦</span><span class="arcade-secret-progress" data-secret-progress>Синхронизация времени</span></div>';
  if(mode==='captain')return '<div class="arcade-memory-hero captain-hero" aria-hidden="true"><div class="captain-hero-grid"><span class="captain-hero-card"><i>◇</i></span><span class="captain-hero-card is-pair"><i>✦</i></span><span class="captain-hero-card is-pair"><i>✦</i></span><span class="captain-hero-card"><i>○</i></span></div><span class="captain-hero-label">12 ПЛИТОК · 6 ПАР</span></div>';
  return '<div class="consensus-hero" role="img" aria-label="Участники команды голосуют, капитан принимает решение">'+
    '<span class="consensus-hero-aura"></span>'+
    '<span class="consensus-hero-card consensus-hero-card-left"><b>A</b><i></i><i></i></span>'+
    '<span class="consensus-hero-card consensus-hero-card-center"><b>✓</b><i></i><i></i></span>'+
    '<span class="consensus-hero-card consensus-hero-card-right"><b>C</b><i></i><i></i></span>'+
    '<span class="consensus-hero-stars" aria-hidden="true">✦　✧　✦</span>'+
    '<span class="consensus-hero-label">ОДИН ВОПРОС · ОБЩЕЕ РЕШЕНИЕ</span></div>';
 }
 function rankMarkup(v){
  if(v?.mode==='blitz'){
   const totals=v.consensus?.team_progress||[];
   return '<div class="consensus-progress"><span class="arcade-kicker">КОМАНДЫ · ХОД ГОЛОСОВАНИЯ</span>'+
     totals.map(t=>'<div class="consensus-progress-row"><strong>'+escape(t.name)+'</strong>'+
      '<div class="consensus-progress-track"><span style="width:'+Math.min(100,100*Number(t.votes||0)/Math.max(1,Number(t.members||1)))+'%"></span></div>'+
      '<span>'+Number(t.votes||0)+'/'+Number(t.members||0)+'</span>'+
      (t.submitted?'<em>Ответ капитана принят</em>':'')+'</div>').join('')+'</div>';
  }
  if(v?.mode==='captain'){
   const teams=v.teams||[],players=v.extra?.players||[];
   const rows=teams.map(t=>{const d=players.find(p=>p.team_id===t.id)||{},pairs=Math.min(6,Math.max(0,Number(d.pairs)||0)),moves=Math.max(0,Number(d.moves)||0),done=d.completed_ms!=null;
    return '<article class="arcade-rank captain-team-row"><div class="captain-team-name"><span class="captain-team-dot" aria-hidden="true"></span><strong class="arcade-rank-name">'+escape(t.name)+'</strong><small>'+ (done?'Все пары найдены':moves+' ходов')+'</small></div><div class="captain-team-progress" aria-label="'+pairs+' из 6 пар">'+Array.from({length:6},(_,i)=>'<span class="'+(i<pairs?'is-found':'')+'"></span>').join('')+'</div><div class="captain-team-value"><strong class="arcade-rank-score">'+pairs+'<small>/6</small></strong><span>'+ (done?Math.ceil(Number(d.completed_ms)/1000)+' сек.':'пар')+'</span></div></article>';
   }).join('');
   return '<div class="captain-team-list" aria-label="Прогресс команд">'+(rows||'<p class="captain-empty">Ожидаем данные команд</p>')+'</div>';
  }
  const teams=v?.teams||[],points=teams.map(t=>Number(t.points)||0);
  const percentages=globalThis.QwizStage?.rankPercentages?.(points)??(()=>{const max=Math.max(1,...points);return points.map(p=>Math.max(0,100*p/max));})();
  return teams.map((t,i)=>{const d=(v.extra?.players||[]).find(p=>p.team_id===t.id);
   const score=v.mode==='sequence_memory'?Number(t.points||0).toFixed(1).replace(/\.0$/,'')+' / 10':v.mode==='captain'?(d?.completed_ms!=null?Math.ceil(d.completed_ms/1000)+' сек.':(d?.pairs||0)+'/6 пар'):
    v.mode==='rocket'?(d?.cleared||0)+' препятствий':v.mode==='tug'?(Number(t.points)!==Number(t.taps)?Number(t.points||0).toLocaleString('ru-RU')+' на игрока · ':'')+Number(t.taps||0).toLocaleString('ru-RU')+' тапов':Math.round(Number(t.points)||0).toLocaleString('ru-RU');
   return '<div class="arcade-rank"><span class="arcade-rank-name" title="'+escape(t.name)+'">'+escape(t.name)+'</span><div class="arcade-rank-track"><div class="arcade-rank-fill" style="--arcade-value:'+percentages[i].toFixed(2)+'%;--arcade-team-color:'+COLORS[i%COLORS.length]+'"></div></div><span class="arcade-rank-score">'+score+'</span></div>';}).join('');
 }
 function rootMarkup(mode,kind='player'){const m=META[mode];return '<div class="arcade-shell arcade-'+kind+(kind==='screen'?' arcade-projection':'')+'" data-arcade-root="'+mode+'">'+
  '<div class="arcade-head"><div><span class="arcade-kicker">КВИЗ-ПРИЗ · КОМАНДНОЕ ИСПЫТАНИЕ</span><h2>'+escape(m.title)+'</h2></div><span class="arcade-countdown" data-arcade-clock>—</span></div>'+
  '<p class="arcade-lead">'+escape(m.desc)+'</p><div class="arcade-scene">'+art(mode)+(kind==='screen'&&mode==='tug'?'<div class="arcade-projection-tap-button" aria-label="ЖМИ — нажимайте кнопку на телефонах" role="img"><strong>ЖМИ</strong></div>':'')+(kind==='player'&&['tug','rocket'].includes(mode)?'<button type="button" class="arcade-tap-btn '+(mode==='tug'?'arcade-tap-center':'arcade-runner-jump-btn')+'" data-arcade-tap disabled>'+escape(m.cta)+'</button>':'')+'</div>'+
  '<div data-arcade-question hidden></div>'+(mode==='sequence_memory'?'<section class="arcade-secret-panel" data-secret-panel role="region" aria-label="Восстановление секретного кода"></section>':'')+(mode==='captain'&&kind==='player'?'<div class="arcade-memory-info" data-memory-info role="status"></div><div class="arcade-memory-board" data-arcade-memory role="group" aria-label="Поле поиска пар"></div>':'')+'<section class="arcade-vote-transition" data-arcade-vote-transition role="status" hidden><span class="arcade-kicker">РЕЗУЛЬТАТЫ КОМАНД</span><strong>Подводим итоги</strong><p>Ожидаем следующего этапа голосования.</p></section><div class="arcade-ranks" data-arcade-ranks></div>'+
  (kind==='player'?(['tug','rocket'].includes(mode)?'':(['captain','blitz','sequence_memory'].includes(mode)?'':'<button type="button" class="arcade-tap-btn" data-arcade-tap disabled>'+escape(m.cta)+'</button>'))+(['captain','blitz','sequence_memory'].includes(mode)?'':'<span class="arcade-tap-caption" data-arcade-personal>Синхронизация с игровым сервером…</span>'):'')+
  '<div class="arcade-alert" role="status" aria-live="polite" data-arcade-alert>Подключаем результаты…</div><div class="arcade-badges" data-arcade-badges></div><section class="arcade-vote" data-arcade-vote hidden></section></div>'+
  (kind==='screen'?'<section class="arcade-vote-projection" data-arcade-vote-screen hidden role="region" aria-label="Голосование за бонус или штраф"></section>':'');
 }
 function stop(kind){const tr=ui[kind];if(!tr)return;tr.closed=true;tr.readController?.abort();if(tr.interval)clearTimeout(tr.interval);if(tr.clock)clearInterval(tr.clock);if(tr.flushTimer)clearTimeout(tr.flushTimer);if(tr.finalRefreshTimer)clearTimeout(tr.finalRefreshTimer);if(tr.messageTimer)clearTimeout(tr.messageTimer);if(tr.voteTimer)clearTimeout(tr.voteTimer);window.QwizSecretCode?.stop(tr);if(tr.onClick)tr.root?.removeEventListener('click',tr.onClick);if(tr.onPointerDown)tr.root?.removeEventListener('pointerdown',tr.onPointerDown);if(tr.memory)tr.memory.runId+=1;if(tr.voteDialog){if(tr.voteDialog.open)tr.voteDialog.close();tr.voteDialog.remove();tr.voteDialog=null;}tr.closed=true;ui[kind]=null;}
 const arcadeLife=(()=>{try{return new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob('AGFzbQEAAAABRAhgBH9/fHwBfGAFf39/f38BfGAHfHx/f39/fwF/YAZ/f39/f38Bf2AEf39/fwF/YAN/f38Bf2ACfH8BfGAEf3x8fAF8Aw4NAAECAwQFBQUGBwQDBAUEAQEBAQYIAX8BQYDAAAsHqAEOBm1lbW9yeQIACWFyX2NhY2hlZAAACmFyX2NhZGVuY2UAAQhhcl9maW5hbAACCGFyX21vdW50AAMHYXJfbmV4dAAEB2FyX293bnMABQdhcl9yZWFkAAYKYXJfcmVwbGFjZQAHCGFyX3JldHJ5AAgIYXJfd2F0Y2gACQ53YWxsZXRfb3B0aW9ucwAKDHdhbGxldF9zdGF0ZQALC3dhbGxldF9zeW5jAAwKxAcNRABEAAAAAAAA8L8gAyACoUQAAAAAAADwvyACIANjG0QAAAAAAADwvyACRAAAAAAAAAAAZhtEAAAAAAAA8L8gARsgABsLdQACQCAADQACQAJAIAENACACRQ0BRAAAAAAAOLhADwtEAAAAAADAokBEAAAAAAAAqUAgAhsPCwJAIANFDQBEAAAAAADAskAPC0QAAAAAAHy1QEQAAAAAAFi7QCAEGw8LRAAAAAAAwKJARAAAAAAAyKlAIAIbC0UBAX9BACEHAkAgACABZUUNAEEBQQMgBCADchtBASACG0EAQQQgBRtyQQBBCCAGG0EAIABEAAAAAAAAAABlG3IhBwsgBwspAQF/QQAhBgJAIABFDQAgAUUNACACRQ0AIANFIARFciAFRXIhBgsgBgsjAAJAIAANAEEADwsCQCABRQ0AQQEPC0EAQQJBACADGyACGwsRACAARSABQQBHIAJBAEdxcQsOACABIAByRSACQQBHcQsTAEEAQQIgAhsgAEEARyABRXFyC50BAQF/I4CAgIAAQTBrIgJCrobx2K7cjY3AADcDKCACQv3TxpfdyZiIwAA3AyAgAkL8qLi9lNyegsAANwMYIAJCmrPmzJmz5vw/NwMQIAJCgICAgICAgPg/NwMIRAAAAAAAiNNAIAAgAkEIaiABQQQgAUEESRtBA3RqKwMAoiIAIAAgAGIbIgBEAAAAAACI00AgAEQAAAAAAIjTQGMbC5sCAwF8AX4BfAJAIABFDQAgA0QAAAAAAAAAAGRFDQBEAAAAAAAA+H8hBAJAIAG9QgGGQv////////9vVg0AIAIgAmINAAJAIAFEAAAAAAAAGkCiIgSZRAAAAAAAADBDZg0AAkAgBCAE/AYiBUJ/fLkgBbkiBiAEIAZjGyIGoUQAAAAAAADgP2NFDQAgBiEEDAELIAZEAAAAAAAA8D+gIQQLRAAAAAAAAAAAIAIgAiACYhsiAkQAAAAAAAAAACACRAAAAAAAAAAAZBsgA6BEAAAAAAAwgUCgIgIgBCAEIARiGyIDIAMgAiACIAJiGyICIAMgAmMbIgIgASABIAFiGyIBIAEgAiACIAJiGyICIAEgAmQbIQQLIAQPCyABCycAAkAgAA0AQQMhAAJAIAINAEEEQQAgAxshAAsgAA8LQQFBAiABGwsxAQF/QQAhBgJAIAEgAHJFDQBBASEGIAINACADQQBHIQYLIAZBAkEAIAUbQQAgBBtyCygBAX9BACEEAkAgAA0AQQMhBCABRQ0AIAJFDQBBAUECIAMbIQQLIAQL'),c=>c.charCodeAt(0))),{}).exports}catch{return null}})();
 function suspendArcadeRead(tr){
  const reader=tr.readController;
  if(!reader)return;
  tr.readController=null;tr.fetching=false;
  reader.abort();
 }
 async function fetchState(tr){if(arcadeLife?!arcadeLife.ar_read(+!!tr.closed,+!!tr.fetching,+!!navigator.onLine):(tr.closed||tr.fetching||!navigator.onLine))return;tr.fetching=true;const id=tr.key;
  const ac=new AbortController();tr.readController=ac;
  const owns=()=>arcadeLife?!!arcadeLife.ar_owns(+!!tr.closed,+(tr.key===id),+(tr.readController===ac)):!tr.closed&&tr.key===id&&tr.readController===ac;
  const active=()=>owns()&&!ac.signal.aborted;
  let timeout,onAbort;
  try{
   const cancelled=new Promise((_,reject)=>{
    onAbort=()=>reject(Error('Чтение текущей мини-игры отменено'));
    ac.signal.addEventListener('abort',onAbort,{once:true});
    timeout=setTimeout(()=>{reject(Error('Сервер не ответил за 9 секунд'));ac.abort();},9000);
   });
   const call=(name)=>{const query=tr.client.rpc(name,{p_code:tr.code});return typeof query?.abortSignal==='function'?query.abortSignal(ac.signal):query;};
   const request=(async()=>{
    if(tr.legacyArcadeRead)return call('qwiz_party_arcade');
    let result=await call('qwiz_party_arcade_read');
    const next=arcadeLife?arcadeLife.ar_next(+!!active(),+(result.error?.code==='PGRST202'||result.error?.code==='42883'),+!!result.error,+!!result.data?._write_required):0;
    if(!arcadeLife&&!active())return result;
    if(arcadeLife?next===1:(result.error?.code==='PGRST202'||result.error?.code==='42883')){tr.legacyArcadeRead=true;return call('qwiz_party_arcade');}
    if(arcadeLife?next!==2:(result.error||!result.data?._write_required))return result;
    const prepared=await call('qwiz_arcade_prepare');
    if(prepared.error)return prepared;
    if(!active())return result;
    result=await call('qwiz_party_arcade_read');
    if(result.data?._write_required&&!result.error)throw Error('Раунд инициализируется, повторяем подключение');
    return result;
   })();
   const {data,error}=await Promise.race([request,cancelled]);
   if(!active())return;
   if(error)throw error;
   // A repeated mechanic in a later card is a new game, not a continuation
   // of the previous card's taps, question, selection or pending work.
   const change=arcadeLife?arcadeLife.ar_replace(+(tr.view?.card_position!==undefined),+(tr.view?.card_position===data.card_position),+(tr.view?.consensus?.stage===data.consensus?.stage)):0;
   if(arcadeLife?(change&1):(tr.view?.card_position!==undefined&&tr.view.card_position!==data.card_position)){
     tr.root.querySelector('.arcade-player')?.classList.remove('is-tap-finalizing');tr.pending=0;tr.batch=null;tr.freezeTaps=false;tr.confirmedTaps=0;tr.rejectedTaps=0;tr.finalStateRequested=false;tr.finalRefreshRequested=false;tr.qkey='';tr.consensusKey='';tr.consensusBusy=false;tr.rouletteBusy=false;tr.rouletteAck=null;tr.rouletteError=null;tr.voteBusy=false;tr.voteDismissed=false;tr.answerBusy=false;tr.alertOverride=0;
      tr.memoryKey=null;if(tr.memory)tr.memory.runId+=1;tr.memory=null;tr.lastJumpTarget=null;tr.gameBusy=false;tr.visualTapCount=0;tr.localTaps=0;tr.secretAnswer=[];tr.secretState=null;tr.secretBusy=false;tr.secretBusyPoll=false;tr.secretPanelKey=null;
     if(tr.flushTimer){clearTimeout(tr.flushTimer);tr.flushTimer=null;}
   }
   if(arcadeLife?(change&2):tr.view?.consensus?.stage!==data.consensus?.stage){tr.consensusBusy=false;tr.consensusKey='';}
   tr.failures=0;tr.lastRead=Date.now();tr.view=data;if(data.mode==='sequence_memory'&&data.secret_code){if(window.QwizSecretCode?.accept)window.QwizSecretCode.accept(tr,data.secret_code);else tr.secretState=data.secret_code;}tr.offset=Date.parse(data.server_now)-Date.now();paint(tr);if(tr.kind==='player')paintWallet(data);
    if(tr.kind==='host')tr.observe?.();
  }catch(e){if(!owns())return;tr.failures=(tr.failures||0)+1;const status=tr.root?.querySelector('[data-arcade-personal]');if(status)status.textContent='Связь с серверным таймером прервана. Повторяем подключение…';showMessage(tr,e.message||'Состояние игры недоступно',true);
    if(!tr.closed&&tr.kind==='host')tr.observe?.();
   }finally{
    clearTimeout(timeout);ac.signal.removeEventListener('abort',onAbort);
    if(tr.readController===ac){tr.readController=null;tr.fetching=false;}
   }
 }
 function showMessage(tr,msg,bad=false){
 const el=tr.root?.querySelector('[data-arcade-alert]');if(!el)return;
 if(tr.messageTimer)clearTimeout(tr.messageTimer);
 el.textContent=msg;el.dataset.error=String(!!bad);
 if(bad||/восстанавливаем связь/i.test(msg)){
  const message=msg;
  tr.messageTimer=setTimeout(()=>{if(!tr.closed&&el.textContent===message){el.textContent='';el.dataset.error='false';}},3800);
 }
}
 function promptMarkup(q,allow,shown){if(!q)return '';const images=(q.options||[]).map((o,i)=>{const img=o&&typeof o==='object'&&/^https:\/\/\S+$/.test(o.image_url||'')?'<img class="arcade-choice-image" src="'+escape(o.image_url)+'" alt="Вариант '+(i+1)+'">':'<span>'+escape(typeof o==='string'?o:o?.label||'Флаг')+'</span>';
   return '<button type="button" data-arcade-answer="'+i+'" '+(!allow?'disabled':'')+'><span class="arcade-choice-letter">'+String.fromCharCode(65+i)+'</span>'+img+'</button>'}).join('');
  const figure=/^https:\/\/\S+$/.test(q.media_url||'')?'<img class="arcade-choice-image" style="max-height:140px;max-width:100%" src="'+escape(q.media_url)+'" alt="Флаг для блиц-вопроса">':'';
  return '<article class="arcade-question"><span class="arcade-kicker">ДОПОЛНИТЕЛЬНЫЙ ВОПРОС</span><h3>'+escape(q.prompt)+'</h3>'+figure+'<div class="arcade-choices">'+images+'</div>'+
  (shown?'<div class="arcade-reveal">Верный ответ: '+String.fromCharCode(65+Number(q.correct))+'</div>':'')+'</article>';
 }

 const ballotK=(()=>{try{return new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob('AGFzbQEAAAABRAhgBH9/f38Bf2AAAX9gBX9/f39/AX9gBn9/f39/fAF/YAJ8fwF/YAd/f39/fH98AX9gBn9/f398fAF/YAV/f39/fAF/AwoJAAEAAgMEBQYHBQQBAQEBB3UKBm1lbW9yeQIACWJ2X2Nob2ljZQAACmJ2X2tleV9idWYAAQpjdl9jdXJyZW50AAIHY3ZfdmlldwADB2N2X3ZvdGUABAtydl9kZWFkbGluZQAFB3J2X3BpY2sABgxydl9yZWNvbmNpbGUABwdydl92aWV3AAgK+g4JmgsBAX9BACEEAkAgAEEYSw0AIAFFDQAgAyACcg0AQQAhBAJAAkACQAJAAkAgAEF5ag4MAAECAwUFBQUFBQUEBQtBACEEQQAtAIDAgIAAQfMARw0EQQAtAIHAgIAAQf8BcUH1AEcNBEEALQCCwICAAEH/AXFB8ABHDQRBAC0Ag8CAgABB/wFxQfAARw0EQQAtAITAgIAAQf8BcUHvAEcNBEEALQCFwICAAEH/AXFB8gBHDQRBAC0AhsCAgABB9ABGDwtBACEEAkACQAJAAkACQEEALQCAwICAACIAQY1/ag4CAAECC0EAIQRBAC0AgcCAgABB4QBHDQdBAC0AgsCAgABB/wFxQeIARw0HQQAtAIPAgIAAQf8BcUHvAEcNB0EALQCEwICAAEH/AXFB9ABHDQdBAC0AhcCAgABB/wFxQeEARw0HQQAtAIbAgIAAQf8BcUHnAEcNB0EALQCHwICAAEHlAEYPC0EAIQRBAC0AgcCAgABBm39qDgUBBgYGAgYLIABB7QBHDQVBACEEQQAtAIHAgIAAQe8ARw0FQQAtAILAgIAAQf8BcUHtAEcNBUEALQCDwICAAEH/AXFB5QBHDQVBAC0AhMCAgABB/wFxQe4ARw0FQQAtAIXAgIAAQf8BcUH0AEcNBUEALQCGwICAAEH/AXFB9QBHDQVBAC0Ah8CAgABB7QBGDwtBACEEQQAtAILAgIAAQeEARw0EQQAtAIPAgIAAQf8BcUHtAEcNBEEALQCEwICAAEH/AXFB9wBHDQRBAC0AhcCAgABB/wFxQe8ARw0EQQAtAIbAgIAAQf8BcUHyAEcNBEEALQCHwICAAEHrAEYPC0EAIQRBAC0AgsCAgABB7QBHDQNBAC0Ag8CAgABB/wFxQeUARw0DQQAtAITAgIAAQf8BcUHfAEcNA0EALQCFwICAAEH/AXFB5gBHDQNBAC0AhsCAgABB/wFxQe8ARw0DQQAtAIfAgIAAQecARg8LQQAhBEEALQCAwICAAEHoAEcNAkEALQCBwICAAEH/AXFB5QBHDQJBAC0AgsCAgABB/wFxQeEARw0CQQAtAIPAgIAAQf8BcUHkAEcNAkEALQCEwICAAEH/AXFB8wBHDQJBAC0AhcCAgABB/wFxQfQARw0CQQAtAIbAgIAAQf8BcUHhAEcNAkEALQCHwICAAEH/AXFB8gBHDQJBAC0AiMCAgABB9ABGDwtBACEEQQAtAIDAgIAAQeIARw0BQQAtAIHAgIAAQf8BcUHsAEcNAUEALQCCwICAAEH/AXFB6QBHDQFBAC0Ag8CAgABB/wFxQe4ARw0BQQAtAITAgIAAQf8BcUHkAEcNAUEALQCFwICAAEH/AXFB3wBHDQFBAC0AhsCAgABB/wFxQfoARw0BQQAtAIfAgIAAQf8BcUHvAEcNAUEALQCIwICAAEH/AXFB7gBHDQFBAC0AicCAgABB5QBGDwtBACEEQQAtAIDAgIAAQfIARw0AQQAtAIHAgIAAQf8BcUHlAEcNAEEALQCCwICAAEH/AXFB8wBHDQBBAC0Ag8CAgABB/wFxQe8ARw0AQQAtAITAgIAAQf8BcUH1AEcNAEEALQCFwICAAEH/AXFB8gBHDQBBAC0AhsCAgABB/wFxQeMARw0AQQAtAIfAgIAAQf8BcUHlAEcNAEEALQCIwICAAEH/AXFB3wBHDQBBAC0AicCAgABB/wFxQekARw0AQQAtAIrAgIAAQf8BcUHuAEcNAEEALQCLwICAAEH/AXFB9ABHDQBBAC0AjMCAgABB/wFxQeUARw0AQQAtAI3AgIAAQf8BcUHyAEcNAEEALQCOwICAAEH/AXFB4wBHDQBBAC0Aj8CAgABB/wFxQeUARw0AQQAtAJDAgIAAQf8BcUHwAEcNAEEALQCRwICAAEH0AEYhBAsgBAsIAEGAwICAAAsXACAARSABQQBHcSACQQBHIANBAEdxcQtSAAJAAkAgAEEDRg0AQQhBACAAQQJGGyEDDAELQQZBBCABG0EQQQAgAxtyIQMLIAMgAEECRiABQQBHIAJBAEdxcXJBIEEAIAQbQQAgAEEERhtyC1cBAX9BACEGAkAgBUQAAAAAAAAIQGVFDQAgAyACcg0AIARFDQAgBUQAAAAAAAAAAGZFDQBBASEGAkACQCAAQX5qDgICAAELIAFFDQBBAg8LQQAhBgsgBgsYAEEAQQFBAiABGyAARAAAAAAAAAAAYhsLRAAgBkQAAAAAAAAgQGUgBkQAAAAAAADwP2YgBUEARyAERAAAAAAAAAAAZUF/cyADIAJyRSAAQQJGcSABQQBHcXFxcXELLQEBf0EAIQYCQCAARQ0AIAFFDQBBAUEBQQIgBCAFZBtBASADGyACGyEGCyAGC4MBAQF/QQJBACAAQQFGGyAAQQNGckEEQQAgAEECRhtyQQhBACABG3IhBQJAAkAgAEECRw0AQRBBEEEAIAREAAAAAAAAAABlGyADG0EQIAIbIAVyIQUgAUUNASAFQSBBACACG3IhBQwBCyAFQRByIQULIAVBwABBACABG0EAIABBA0Ybcgs='),c=>c.charCodeAt(0))),{}).exports}catch{return null}})();
 const cStage=s=>s==='reading'?1:s==='voting'?2:s==='captain'?3:s==='completed'?4:0;
 const rStage=s=>s==='intro'?1:s==='betting'?2:s==='result'?3:0;
 const bkey=ballotK?new Uint8Array(ballotK.memory.buffer,ballotK.bv_key_buf(),24):null;
 function ballotChoice(tr,s){if(typeof s!=='string')return false;const n=s.length;if(n<=24)for(let i=0;i<n;i++){const c=s.charCodeAt(i);bkey[i]=c<=127?c:255}return !!ballotK.bv_choice(Math.min(n,25),+!!tr.roomId,+!!tr.closed,+!!tr.voteBusy);}
 function renderConsensus(tr,v){
  const root=tr.root.querySelector('[data-arcade-question]');if(!root)return;
  const state=v.consensus||{},q=v.question;
  const stage=state.stage||'reading';
  const isPlayer=tr.kind==='player',vf=ballotK?ballotK.cv_view(cStage(stage),+isPlayer,+!!state.my_team_id,+!!state.captain,+Number.isInteger(q?.correct)):0,canVote=ballotK?!!(vf&1):isPlayer&&stage==='voting'&&!!state.my_team_id;
  const canFinalize=ballotK?((vf&2)?state.captain:false):isPlayer&&stage==='captain'&&state.captain;
  const selected=(ballotK?(vf&4):stage==='captain')?state.final_choice:state.my_choice;
  const tally=new Map((state.my_team_votes||[]).map(x=>[Number(x.choice),Number(x.votes)||0]));
  const deadline=(ballotK?(vf&8):stage==='voting')?state.vote_ends_at:state.ends_at;
  const time=Math.max(0,Math.ceil(((Date.parse(deadline)||0)-currentTime(tr))/1000));
  const labels={reading:'Знакомимся с вопросом',voting:'ЭТАП 1 / 2 · ГОЛОСОВАНИЕ КОМАНДЫ',
    captain:'ЭТАП 2 / 2 · РЕШЕНИЕ КАПИТАНА',completed:'РЕЗУЛЬТАТЫ КОНСЕНСУСА'};
  const key=JSON.stringify([v.card_position,stage,state.my_choice,state.final_choice,
    state.captain,state.my_team_votes,q?.prompt,q?.correct,state.team_decision,canVote,canFinalize,Boolean(tr.consensusBusy)]);
  if(tr.consensusKey===key)return;
  tr.consensusKey=key;
  if(!q){
   root.hidden=false;
   root.innerHTML='<div class="consensus-wait"><span class="arcade-kicker">БЛИЦ-КОНСЕНСУС</span>'+
    '<strong>Вопрос появится через несколько секунд</strong><p>Все участники увидят одинаковые варианты ответа.</p></div>';
   return;
  }
  const media=/^https:\/\/\S+$/.test(q.media_url||'')?
   '<img class="consensus-flag" src="'+escape(q.media_url)+'" alt="Изображение к вопросу">':'';
  const options=(q.options||[]).map((opt,i)=>{
   const image=opt&&typeof opt==='object'&&/^https:\/\/\S+$/.test(opt.image_url||'')?
    '<img loading="lazy" src="'+escape(opt.image_url)+'" alt="Вариант '+(i+1)+'">':
    '<span>'+escape(typeof opt==='string'?opt:opt?.label||'Вариант '+(i+1))+'</span>';
   const chosen=selected===i;
   const showCounts=ballotK?!!(vf&16):stage==='captain'&&state.captain;
   const showCorrect=ballotK?!!(vf&32):stage==='completed'&&Number.isInteger(q.correct);
   return '<button type="button" class="consensus-option'+(chosen?' is-chosen':'')+
    (showCorrect&&q.correct===i?' is-correct':'')+'" data-consensus-choice="'+i+'" '+
    ((!canVote&&!canFinalize||tr.consensusBusy)?'disabled':'')+
    ' aria-pressed="'+chosen+'"><b class="consensus-letter">'+String.fromCharCode(65+i)+'</b>'+
    image+(showCounts?'<strong class="consensus-votes">'+(tally.get(i)||0)+' гол.</strong>':'')+
    '<span class="consensus-selected" aria-hidden="true">✓</span></button>';
  }).join('');
  const caption=stage==='reading'?'Читайте вопрос. Голосование скоро откроется.':
   stage==='voting'?(isPlayer?'Выберите ответ. До конца этапа можно изменить голос.':'Все участники выбирают ответ одновременно.'):
   stage==='captain'?(state.captain?'Вы — капитан. Сравните голоса и зафиксируйте решение.':'Капитан видит распределение голосов и выбирает ответ команды.'):
   (state.team_decision==null?'Команда не отправила ответ.':
    'Ответ команды: '+String.fromCharCode(65+Number(state.team_decision))+
     (Number.isInteger(q.correct)?(state.team_decision===q.correct?' · верно, +10 баллов':' · неверно, 0 баллов'):''));
  root.hidden=false;
  root.innerHTML='<article class="consensus-question" aria-label="Блиц-консенсус">'+
   '<div class="consensus-phase"><span>'+labels[stage]+'</span><strong data-consensus-clock>'+time+' сек.</strong></div>'+
   '<h3>'+escape(q.prompt)+'</h3>'+media+
   '<div class="consensus-options">'+options+'</div>'+
   ((ballotK?(vf&16):(stage==='captain'&&state.captain))?
     '<p class="consensus-detail">Голоса вашей команды: '+Number(state.my_team_count||0)+
      '. Если капитан не выберет ответ, победит вариант большинства.</p>':'')+
   ((ballotK?(vf&32):(stage==='completed'&&Number.isInteger(q.correct)))?'<div class="consensus-correct">Правильный ответ: '+
      String.fromCharCode(65+q.correct)+'</div>':'')+
   '<p class="consensus-caption" role="status">'+caption+'</p></article>';
 }
 async function consensusVote(tr,choice){
  const phase=tr.view?.consensus?.stage;const dispatch=ballotK?ballotK.cv_vote(cStage(phase),+!!tr.view?.consensus?.captain,+!!tr.closed,+!!tr.consensusBusy,+Number.isInteger(choice),typeof choice==='number'?choice:0):0;
  if(ballotK?!dispatch:(tr.closed||tr.consensusBusy||!Number.isInteger(choice)||choice<0||choice>3||!['voting','captain'].includes(phase)||phase==='captain'&&!tr.view?.consensus?.captain))return;
  const card=tr.view?.card_position,token={};tr.consensusBusy=token;
  const current=()=>ballotK?!!ballotK.cv_current(+!!tr.closed,+(tr.view?.card_position===card),+(tr.view?.consensus?.stage===phase),+(tr.consensusBusy===token)):!tr.closed&&tr.view?.card_position===card&&tr.view?.consensus?.stage===phase&&tr.consensusBusy===token;
  // Selected state responds immediately; server remains authoritative.
  const root=tr.root.querySelector('[data-arcade-question]');
  root?.querySelectorAll('[data-consensus-choice]').forEach(button=>{
    const selected=Number(button.dataset.consensusChoice)===choice;
    button.classList.toggle('is-chosen',selected);
    button.setAttribute('aria-pressed',String(selected));button.disabled=true;
  });
  try{
   const {error}=await tr.client.rpc('qwiz_consensus_vote',
     {p_room:tr.roomId,p_choice:choice,p_phase:(ballotK?dispatch===2:phase==='captain')?'final':'vote'});
   if(error)throw error;
   if(current()){tr.consensusKey='';await fetchState(tr);}
  }catch(e){
   if(current()){tr.consensusKey='';showMessage(tr,e.message||'Голос не принят',true);tr.alertOverride=Date.now()+2500;}
  }finally{if(current()){tr.consensusBusy=false;tr.consensusKey='';renderConsensus(tr,tr.view);}}
 }
 // Memory: the 12 DOM buttons are stable throughout a round. Never rebuild them
 // after each RPC: removing/recreating nodes was swallowing rapid touches.
 // Independent policy state for each actor/room; promises, DOM and RPCs stay in JS.
 let compiledMemoryPolicy;
 function newMemoryPolicy(){
  let w=null;
  if(compiledMemoryPolicy!==null)try{
   if(compiledMemoryPolicy===undefined)compiledMemoryPolicy=new WebAssembly.Module(Uint8Array.from(atob('AGFzbQEAAAABKAhgAX8Bf2ABfwBgAn9/AX9gAn98AXxgAnx/AGAAAX9gAn98AX9gAAADEhEAAAECAwAEAAUAAQEBAAYABwUEAQEBAQeiAQ4GbWVtb3J5AgAGbWVtX2F0AAMJbWVtX2RlbGF5AAQIbWVtX2ZsaXAABQhtZW1faG9sZAAGB21lbV9sZW4ABwltZW1fbW92ZXMACAltZW1fb3RoZXIACQptZW1fcmVtb3ZlAAoJbWVtX3Jlc2V0AAsNbWVtX3NldF9tb3ZlcwAMCW1lbV9zdGFnZQANCG1lbV9zeW5jAA4IbWVtX3Rha2UADwr5CBFzAQN/AkAgAEEMSUEAKAKMwICAACIBQQJJcUEAKAKEwICAACICQQRJcSIDQQFHDQAgASAAOgCIwICAAEEAQQAoAozAgIAAQQFqNgKMwICAACACIAA6AIDAgIAAQQBBACgChMCAgABBAWo2AoTAgIAACyADC24BBH8CQAJAIAAoAgQiAQ0AQX8hAgwBCyAAIAFBf2oiAzYCBCAALQAAIQJBACEBA0AgAyABRg0BIAFBAWohBAJAIAFBA0cNACAEEIKAgIAAAAsgACABaiIBIAFBAWotAAA6AAAgBCEBDAALCyACCwkAEJCAgIAAAAtIAQF/QX8hAgJAAkAgAEECSw0AIAEgAEEDdEGAwICAAGoiACgCBE8NACABQQNLDQEgACABai0AACECCyACDwsgARCCgICAAAALtwEBAXwCQCAADQBEAAAAAABAYEAgASABIAFiGyICRAAAAAAAQGBAIAJEAAAAAABAYEBkG0QAAAAAAACEQCABRAAAAAAAAAAAZCABRAAAAAAAAAAAY3IbDwtEAAAAAACAhkBEAAAAAAAAVEAgAUQAAAAAAMBnQCABRAAAAAAAAAAAZCABRAAAAAAAAAAAY3IbIgEgAUQAAAAAAABUQGMbIgEgAUQAAAAAAICGQGQbRAAAAAAAAD5AoAtrAQJ/QQAhAQJAIABBC0sNAEEAIQECQEEAKAKMwICAAEEBSw0AQQJBACAAEICAgIAAGw8LQQAoApTAgIAAIgJBAk8NACACIAA6AJDAgIAAQQEhAUEAQQAoApTAgIAAQQFqNgKUwICAAAsgAQsjAEEAIABEAAAAAACQikBEAAAAAABQhEAgARugOQOYwICAAAsiAQF/QQAhAQJAIABBAksNACAAQQN0KAKEwICAACEBCyABCwsAQQAoAqDAgIAAC14BA39BACEBQQAoAozAgIAAIQICQANAAkAgAiABRw0AQX8hAwwCCwJAIAFBBEYNACABQYjAgIAAaiEDIAFBAWohASAAIAMtAAAiA0YNAQwCCwtBBBCCgICAAAALIAMLmgEBBH8CQAJAIABBDE8NAEEAIQFBACgCjMCAgAAhAiAAQf8BcSEDQQAhBAJAA0AgAiABRg0BIAFBBEYNAyABQYjAgIAAaiEAIAFBAWohASAALQAAIgAgA0YNAAJAIARBA0sNACAEIAA6AIjAgIAAIARBAWohBAwBCwsgBBCCgICAAAALQQAgBDYCjMCAgAALDwtBBBCCgICAAAALNgBBAEEANgKMwICAAAJAIABFDQBBAEIANwKUwICAAEEAQgA3ApzAgIAAQQBBADYChMCAgAALCw0AQQAgADYCoMCAgAALCgAgABCAgICAAAsyACAAQQAoAoTAgIAAckEAKAKMwICAAHJBACgClMCAgAByQQBHIAFBACsDmMCAgABjcgtDAQJ/QYDAgIAAIQFBfyECAkACQAJAIAAOAwECAAILQQAoAozAgIAAQQFLDQFBkMCAgAAhAQsgARCBgICAACECCyACCwcAA0AMAAsL'),c=>c.charCodeAt(0)));
   w=new WebAssembly.Instance(compiledMemoryPolicy,{}).exports;
  }catch{compiledMemoryPolicy=null;}
  const a=w?null:[[],[],[]];let moves=0,hold=0;
  return {processing:false,runId:0,size:q=>w?w.mem_len(q):a[q].length,
   list:q=>w?Array.from({length:w.mem_len(q)},(_,i)=>w.mem_at(q,i)):a[q].slice(),
   take:q=>w?w.mem_take(q):q===2&&a[1].length>=2?-1:a[q].shift()??-1,
   stage:i=>{if(w){w.mem_stage(i);return}a[1].push(i);a[0].push(i);},
   flip:i=>{if(w)return w.mem_flip(i);if(a[1].length>=2){if(a[2].length>=2)return 0;a[2].push(i);return 1}a[1].push(i);a[0].push(i);return 2;},
   remove:i=>{if(w)w.mem_remove(i);else a[1]=a[1].filter(x=>x!==i);},
   other:i=>w?(v=>v<0?undefined:v)(w.mem_other(i)):a[1].find(x=>x!==i),
   clear:all=>{if(w)w.mem_reset(+!!all);else {a[1]=[];if(all){a[0]=[];a[2]=[];moves=0;hold=0;}}},
   get localMoves(){return w?w.mem_moves():moves},set localMoves(v){if(w)w.mem_set_moves(v);else moves=v;},
   hold:(now,matched)=>{if(w)w.mem_hold(now,+!!matched);else hold=now+(matched?850:650)},
   syncing(now){return w?!!w.mem_sync(+!!this.processing,now):!!(this.processing||a.some(q=>q.length)||now<hold);},
   delay:(retry,x)=>w?w.mem_delay(+retry,x):retry?Math.min(720,Math.max(80,x||190))+30:Math.max(130,x||640)
  };
 }

 function memoryTile(tr,index){
  return tr.root?.querySelector('[data-arcade-memory] [data-arcade-tile="'+index+'"]');
 }
 function memoryFace(tr,index,icon,matched=false){
  const el=memoryTile(tr,index);if(!el)return;
  el.classList.add('is-open');el.classList.remove('is-pending','is-queued');
  el.classList.toggle('is-matched',!!matched);
  el.querySelector('.arcade-memory-front').textContent=icon||'·';
  el.dataset.icon=icon||'';
  el.disabled=true;
  el.setAttribute('aria-label',(matched?'Найденная пара, плитка ':'Открытая плитка ')+(index+1));
  el.removeAttribute('aria-busy');
 }
 function memoryClosed(tr,index){
  const el=memoryTile(tr,index);
  if(!el||el.classList.contains('is-matched'))return;
  el.classList.remove('is-open','is-pending','is-queued');
  el.querySelector('.arcade-memory-front').textContent='';
  el.dataset.icon='';
  el.disabled=false;el.removeAttribute('aria-busy');
  el.setAttribute('aria-label','Закрытая плитка '+(index+1));
 }
 function captainProgressMarkup(pairs=0,moves=0,label='Найдите все пары'){
  pairs=Math.min(6,Math.max(0,Number(pairs)||0));moves=Math.max(0,Number(moves)||0);
  return '<div class="captain-progress-top"><span class="captain-progress-label">'+escape(label)+'</span><strong>'+pairs+'<small>/6 пар</small></strong></div><div class="captain-progress-track" aria-hidden="true">'+Array.from({length:6},(_,i)=>'<i class="'+(i<pairs?'is-found':'')+'"></i>').join('')+'</div><div class="captain-progress-meta"><span>Ходов: '+moves+'</span><span>'+Math.round(pairs/6*100)+'%</span></div>';
 }
 function captainTileMarkup(index,icon='',matched=false,opened=false,preview=false,disabled=false){
  return '<button type="button" class="arcade-memory-tile'+(matched?' is-open is-matched':opened?' is-open':'')+'" '+(preview?'data-card-flip':'data-arcade-tile')+'="'+index+'" aria-label="'+(matched?'Найденная пара, плитка ':opened?'Открытая плитка ':'Закрытая плитка ')+(index+1)+'" '+(disabled||matched||opened?'disabled':'')+'><span class="arcade-memory-tile-inner"><span class="arcade-memory-back"><i aria-hidden="true">✦</i><small aria-hidden="true">'+String(index+1).padStart(2,'0')+'</small></span><span class="arcade-memory-front">'+escape(icon)+'</span></span></button>';
 }
 function memoryStatus(tr,m){
  const el=tr.root.querySelector('[data-memory-info]');if(!el)return;
  const cards=tr.root.querySelectorAll('[data-arcade-memory] .is-matched').length;
  const pairs=Math.max(Number(m?.pairs)||0,Math.floor(cards/2));
  const moves=Math.max(Number(m?.moves)||0,Number(tr.memory?.localMoves)||0);
  const own=(m?.players||[]).find(p=>p.team_id===tr.view?.mine?.team_id);
  const spectator=m?.captain===false;
  const label=spectator?'Играет капитан вашей команды':m?.completed_ms!=null?'Все пары найдены':'Найдите все пары';
  const html=captainProgressMarkup(spectator?own?.pairs??pairs:pairs,spectator?own?.moves??moves:moves,label);
  if(el.innerHTML!==html)el.innerHTML=html;
 }
 function paintMemory(tr,m,valid){
  const board=tr.root.querySelector('[data-arcade-memory]');if(!board)return;
  const serverTiles=Array.isArray(m.tiles)?m.tiles:[];
  const shell=board.closest('[data-arcade-root="captain"]');
  const spectator=m.captain===false;
  shell?.classList.toggle('is-captain-spectator',spectator);
  board.hidden=spectator;
  if(spectator)board.style.setProperty('display','none','important');else board.style.removeProperty('display');
  const gate=domain.memory_gate(+spectator,serverTiles.length,+!!valid,+!!m.captain,+(m.completed_ms!=null));if(!gate){memoryStatus(tr,m);return;}
  const mem=tr.memory||(tr.memory=newMemoryPolicy());
  const enabled=gate===2;
  if(board.children.length!==12){
   board.innerHTML=serverTiles.map(tile=>captainTileMarkup(tile.index)).join('');
  }
  // A background snapshot may predate acknowledged flips; do not rewind local animation.
  const syncing=mem.syncing(Date.now());
  if(!syncing){
   for(const tile of serverTiles){
    const el=memoryTile(tr,tile.index);if(!el)continue;
    const tileState=domain.memory_tile(+enabled,+!!tile.matched,+!!tile.icon,+!!tile.open);if(tileState&1)memoryFace(tr,tile.index,tile.icon,!!tile.matched);
    else memoryClosed(tr,tile.index);
    el.disabled=!!(tileState&2);
   }
   mem.localMoves=0;
  }
  if(!enabled){
   board.querySelectorAll('[data-arcade-tile]').forEach(el=>{el.disabled=true;});
  }
  memoryStatus(tr,m);
 }
 function memoryStage(tr){
  const mem=tr.memory;
  if(!mem||tr.closed)return;
  for(;;){
   const index=mem.take(2);if(index<0)break;
   const tile=memoryTile(tr,index);
   if(!tile||tile.classList.contains('is-matched'))continue;
   tile.classList.remove('is-queued');tile.classList.add('is-open','is-pending');
   tile.querySelector('.arcade-memory-front').textContent='·';
   tile.setAttribute('aria-busy','true');
   mem.stage(index);
  }
 }
 async function processMemory(tr){
  const mem=tr.memory;if(!mem||mem.processing||tr.closed)return;
  mem.processing=true;const runId=mem.runId;
  try{
   while(mem.size(0)&&!tr.closed&&runId===mem.runId){
    const index=mem.take(0);
    let answer=null;
    for(let attempt=0;attempt<3;attempt++){
     const {data,error}=await tr.client.rpc('qwiz_arcade_play',
       {p_room:tr.roomId,p_action:'flip',p_tile:index});
     if(error)throw error;
     if(tr.closed||runId!==mem.runId)return;
     if(data?.wait){
      const delay=mem.delay(true,Number(data.retry_ms));
      await new Promise(resolve=>setTimeout(resolve,delay));
      continue;
     }
     answer=data;break;
    }
    const verdict=domain.memory_verdict(+!!answer?.ok,+!!answer?.completed,+(answer!=null&&Object.hasOwn(answer,'match')),+!!answer?.match);
    if(verdict<2){
     memoryClosed(tr,index);
     mem.remove(index);
     if(verdict===1)break;
     continue;
    }
    memoryFace(tr,index,answer.icon);
    if(verdict!==2){
     const first=mem.other(index);
     if(Number.isInteger(first)&&answer.first_icon)
      memoryFace(tr,first,answer.first_icon,!!answer.match);
     if(verdict>=4){
      memoryFace(tr,index,answer.icon,true);
      mem.localMoves+=1;
      mem.clear(false);mem.hold(Date.now(),true);
      memoryStage(tr);
      memoryStatus(tr,tr.view?.extra||{});
      if(verdict===5){showMessage(tr,'Дуэль завершена. Все пары найдены.');break;}
     }else{
      mem.localMoves+=1;memoryStatus(tr,tr.view?.extra||{});
      // The server holds a mismatched pair for just 640ms (was 1900ms).
      // Queue later touches immediately, then start the next pair in order.
      await new Promise(resolve=>setTimeout(resolve,mem.delay(false,Number(answer.hide_ms))));
      if(tr.closed||runId!==mem.runId)return;
      for(const old of mem.list(1))memoryClosed(tr,old);
      mem.clear(false);mem.hold(Date.now(),false);
      memoryStage(tr);
     }
    }
   }
  }catch(error){
   if(!tr.closed&&runId===mem.runId){
    showMessage(tr,error.message||'Не удалось открыть плитку. Повторите нажатие.',true);
    tr.alertOverride=Date.now()+2200;
    for(const index of [...mem.list(1),...mem.list(2)])memoryClosed(tr,index);
    mem.clear(true);
   }
  }finally{
   if(runId===mem.runId){
    mem.processing=false;
    if(!tr.closed){
     memoryStage(tr);
     if(mem.size(0))void processMemory(tr);
     else void fetchState(tr);
    }
   }
  }
 }

 // On the audience display the whole vote occupies a dedicated scene.
 // The authoritative clock, eligible team and ballot options come from the server,
 // not from a client-side guess about when the next round should begin.
 function paintProjectionVote(tr,v,vote){
  if(tr.kind!=='screen')return;
  const panel=tr.root.querySelector('[data-arcade-vote-screen]');
  const arcade=tr.root.querySelector('.arcade-shell');
  if(!panel||!arcade)return;
  const visible=!!domain.projection_vote(+!!vote?.open,voteStage(vote?.stage),Date.parse(vote?.full_vote_ends_at||vote?.vote_ends_at),currentTime(tr));
  panel.hidden=!visible;
  arcade.hidden=visible;
  panel.classList.toggle('is-solo',(v.teams||[]).length===1);
  if(!visible){tr.projectionVoteKey='';return;}
  const stage1=vote.stage==='strategy';
  const winning=(v.teams||[]).find(x=>String(x.id)===String(vote.winner_team));
  const team=winning?.name||'Команда-победитель';
  const entries=voteMenu(vote.stage,vote.target_name,vote.strategy);
  const key=[v.card_position,vote.stage,vote.strategy,vote.winner_team,vote.target_name].join(':');
  if(tr.projectionVoteKey!==key){
   tr.projectionVoteKey=key;
   const label=stage1?'Выбор стратегии':vote.strategy==='sabotage'?'Выбор штрафа':'Выбор бонуса';
   const heading=stage1?'Как поступит команда-победитель?':
    vote.strategy==='sabotage'?'Какое ограничение получит соперник?':'Какое усиление получит команда?';
   const copy=stage1?'Зелёный маршрут усиливает свою команду. Красный манёвр ограничивает соперника.':
    vote.strategy==='sabotage'?'Команда определяет штраф для '+(vote.target_name||'соперника')+'.':
    'Команда определяет преимущество для следующего раунда.';
   panel.className='arcade-vote-projection '+(vote.strategy==='sabotage'?'is-harm':'is-boost')+((v.teams||[]).length===1?' is-solo':'');
   panel.innerHTML='<div class="arcade-projection-vote-top"><span class="arcade-projection-vote-kicker">КВИЗ-ПРИЗ · РЕШЕНИЕ КОМАНДЫ</span>'+
    '<span class="arcade-projection-vote-step">'+(stage1?'ЭТАП 1 ИЗ 2':'ЭТАП 2 ИЗ 2')+'</span></div>'+
    '<div class="arcade-projection-vote-heading"><span>'+escape(label)+'</span>'+
      '<h1>'+escape(heading)+'</h1><p>'+escape(copy)+'</p></div>'+
    '<div class="arcade-projection-vote-champion"><span aria-hidden="true">✦</span><strong>'+escape(team)+'</strong><small>Выбор делает победившая команда со своих телефонов</small></div>'+
    '<div class="arcade-projection-vote-options" role="list">'+
     (entries.length?entries.map(([id,title,description])=>
      '<article class="arcade-projection-vote-option" role="listitem" data-projection-vote-option="'+escape(id)+'" data-vote-tone="'+(id==='sabotage'||HINDRANCES.some(x=>x[0]===id)?'harm':'boost')+'">'+
      strategyIcon(id)+'<strong>'+escape(title)+'</strong><span>'+escape(description)+'</span>'+
      '<div class="arcade-projection-vote-count"><b data-projection-vote-count="'+escape(id)+'">0</b><span>голосов</span></div></article>').join(''):
      '<p class="arcade-projection-vote-wait">Ожидаем окончательного решения команды.</p>')+'</div>'+
    '<div class="arcade-projection-vote-bottom"><span>Голосование проходит на телефонах участников</span>'+
    '<div class="arcade-projection-vote-timer" role="timer" aria-live="off"><strong data-projection-vote-seconds>—</strong><small>секунд осталось</small></div></div>';
  }
  const counts=vote.counts||{};
  panel.querySelectorAll('[data-projection-vote-count]').forEach(el=>{
   el.textContent=String(Math.max(0,Number(counts[el.dataset.projectionVoteCount])||0));
  });
  const seconds=panel.querySelector('[data-projection-vote-seconds]');
  setText(seconds,left(vote.vote_ends_at,tr));
 }

 // Fictional roulette mini-game. All outcomes come from the authoritative RPC.
 // Front-facing, fictional game emblem. All geometry shares one circular axis.
 let rouletteArtSerial=0;
 function rouletteArt(blocked=null,spin=false){
  const id='roulette-art-'+(++rouletteArtSerial)+'-';
  const paint=name=>'url(#'+id+name+')';
  const cells=Array.from({length:8},(_,i)=>{
   const angle=(i*45-90)*Math.PI/180,x=(140+80*Math.cos(angle)).toFixed(2),y=(140+80*Math.sin(angle)).toFixed(2);
   const tone=Array.isArray(blocked)?blocked.includes(i+1)?'is-red':'is-green':'';
   return '<g class="roulette-cell '+tone+'" data-roulette-position="'+(i+1)+'"><circle class="roulette-cell-rim" cx="'+x+'" cy="'+y+'" r="27" fill="'+paint('bevel')+'"/><circle class="roulette-cell-face" cx="'+x+'" cy="'+y+'" r="23"/><text x="'+x+'" y="'+y+'" dy=".35em">'+(i+1)+'</text></g>';
  }).join('');
  const marks=Array.from({length:24},(_,i)=>'<path d="M140 13V'+(i%3===0?19:16)+'" transform="rotate('+(i*15)+' 140 140)" stroke="#efe8ff" stroke-width="'+(i%3===0?1.9:1)+'" opacity="'+(i%3===0?.85:.34)+'" stroke-linecap="round"/>').join('');
  return '<svg class="roulette-art" data-roulette-perspective="front" viewBox="0 0 280 280" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Фронтальная игровая эмблема рулетки с восемью пронумерованными позициями">'+
   '<defs><linearGradient id="'+id+'case" x1="0%" y1="0%" x2="85%" y2="100%"><stop stop-color="#fbf8ff"/><stop offset=".22" stop-color="#d5c5ed"/><stop offset=".55" stop-color="#806c9e"/><stop offset=".77" stop-color="#53416e"/><stop offset="1" stop-color="#c2aedf"/></linearGradient>'+
   '<linearGradient id="'+id+'bevel" x1="0%" y1="0%" x2="100%" y2="100%"><stop stop-color="#eee5ff"/><stop offset=".45" stop-color="#b6a0d8"/><stop offset="1" stop-color="#614d80"/></linearGradient>'+
   '<radialGradient id="'+id+'face" cx="38%" cy="30%" r="75%"><stop stop-color="#9b85bf"/><stop offset=".55" stop-color="#6c568f"/><stop offset="1" stop-color="#49375f"/></radialGradient>'+
   '<radialGradient id="'+id+'hub" cx="34%" cy="27%" r="75%"><stop stop-color="#f6edff"/><stop offset=".6" stop-color="#b7a0d7"/><stop offset="1" stop-color="#70598f"/></radialGradient></defs>'+
   '<g class="roulette-front-frame"><circle cx="140" cy="140" r="135" fill="'+paint('case')+'" stroke="#b7a5d2" stroke-width="1.5"/><circle cx="140" cy="140" r="129" fill="none" stroke="#e9def8" stroke-width="1.5" opacity=".8"/><circle cx="140" cy="140" r="120" fill="#45345e" stroke="#b7a3d6" stroke-width="2"/>'+marks+'</g>'+
   '<g class="roulette-disc '+(spin?'is-spinning':'')+'"><circle cx="140" cy="140" r="115" fill="'+paint('face')+'" stroke="'+paint('bevel')+'" stroke-width="3"/><circle cx="140" cy="140" r="108" fill="none" stroke="#e4d7fc" opacity=".27"/>'+cells+
   '<circle cx="140" cy="140" r="35" fill="#53416f" stroke="#c9b7e9" stroke-width="2"/><circle cx="140" cy="140" r="29" fill="'+paint('hub')+'"/><circle cx="140" cy="140" r="19" fill="none" stroke="#f9f3ff" opacity=".6"/><path d="M140 127L153 140 140 153 127 140Z" fill="#8065a6" stroke="#e3d5fa" stroke-width="1.5"/><circle cx="140" cy="140" r="4" fill="#f4eaff"/></g></svg>';
 }
 function rouletteMarkup(r,kind='player',seconds=0,busy=false){
  const rf=ballotK?ballotK.rv_view(rStage(r.stage),+(kind==='player'),+!!r.can_pick,+!!busy,seconds):0;const result=ballotK?!!(rf&1):r.stage==='result',intro=ballotK?!!(rf&2):r.stage==='intro',player=ballotK?!!(rf&8):kind==='player',betting=ballotK?!!(rf&4):r.stage==='betting';
  const selected=Number(r.my_pick)||0,blocked=result&&Array.isArray(r.blocked_slots)?r.blocked_slots:null;
  const status=r.my_result==='survived'?'ВЫЖИЛ':r.my_result==='eliminated'?'УБИТ':'СТАВКА НЕ СДЕЛАНА';
  const desc=intro?'Выберите один номер из восьми. Если ваша позиция окажется красной, вы пропустите следующий раунд.':betting?(player?'Выберите номер. До окончания времени можно изменить ставку.':'Участники выбирают один из восьми номеров на своих устройствах.'):'Результаты определены сервером. Красные позиции — пропуск следующего раунда, зелёные — продолжение игры.';
  const choices=Array.from({length:8},(_,i)=>'<button type="button" data-roulette-pick="'+(i+1)+'" class="roulette-choice'+(selected===i+1?' is-picked':'')+'" aria-pressed="'+(selected===i+1)+'" '+((ballotK?(rf&16):(!betting||!r.can_pick||busy||seconds<=0))?'disabled':'')+'><span>№</span><strong>'+(i+1)+'</strong></button>').join('');
  const personal=(ballotK?(rf&64):result&&player)?'<div class="roulette-verdict '+(r.my_result==='survived'?'is-green':r.my_result==='eliminated'?'is-red':'is-neutral')+'" role="status"><strong>'+status+'</strong><span>'+(selected?'Ваша ставка: № '+selected+' · ':'')+(r.my_result==='eliminated'?'Вы пропускаете следующий игровой раунд.':r.my_result==='survived'?'Вы участвуете в следующем раунде.':'Вы продолжаете игру без результата этого испытания.')+'</span></div>':'';
  return '<section class="roulette-game '+(player?'roulette-player':'roulette-audience')+' '+(result?'roulette-reveal':'')+'" data-roulette-stage="'+r.stage+'">'+
    '<header class="roulette-head"><div><span>КВИЗ-ПРИЗ · ИГРОВАЯ МЕХАНИКА</span><h1>Русская рулетка</h1></div><div class="roulette-clock"><small>'+(intro?'ПРАВИЛА':betting?'СТАВКИ':'ИТОГИ')+'</small><strong data-roulette-clock>'+seconds+'</strong><small>сек.</small></div></header>'+
    '<div class="roulette-board"><div class="roulette-count"><span>ЗАРЯЖЕНО</span><b>'+Number(r.blocked_count)+'</b><small>ИЗ 8</small></div>'+rouletteArt(blocked,!result)+'</div>'+
    personal+(intro&&window.QwizStage?.miniRulesList?window.QwizStage.miniRulesList('blitz'):'<p class="roulette-desc">'+desc+'</p>')+
    ((ballotK?(rf&32):(betting&&player&&r.can_pick))?'<div class="roulette-choices">'+choices+'</div>':intro?'<div class="roulette-note">Ставки откроются после отсчёта</div>':betting&&player?'<div class="roulette-note">Вы наблюдаете за этим раундом</div>':'')+
    (result?'<div class="roulette-legend"><span><i class="is-red"></i>Убит · пропуск раунда</span><span><i class="is-green"></i>Выжил · продолжает игру</span></div><div class="roulette-totals"><span><b>'+Number(r.survived||0)+'</b> выжили</span><span><b>'+Number(r.eliminated||0)+'</b> пропускают ход</span></div>':'<div class="roulette-progress"><span data-roulette-progress>Ставки: '+Number(r.accepted||0)+' / '+Number(r.eligible_count||0)+'</span>'+(selected&&player?'<strong>Ваша ставка: № '+selected+'</strong>':'')+'</div>')+
    '<p class="roulette-status" data-arcade-alert role="status"></p></section>';
 }
 function rouletteSound(){window.QwizStage?.audio?.play('shot');}
 function paintRoulette(tr){
  const v=tr.view,r=v.roulette,sec=left(v.ends_at,tr);
  const rec=ballotK?ballotK.rv_reconcile(+!!tr.rouletteAck,+(tr.rouletteAck?.card===v.card_position),+(r.my_pick===tr.rouletteAck?.slot),+(r.stage==='betting'),Date.now(),Number(tr.rouletteAck?.until)):0;
  if(ballotK?rec!==0:(tr.rouletteAck&&tr.rouletteAck.card===v.card_position)){
   if(ballotK?rec===1:(r.my_pick===tr.rouletteAck.slot||r.stage!=='betting'||Date.now()>tr.rouletteAck.until))tr.rouletteAck=null;
   else r.my_pick=tr.rouletteAck.slot;
  }
  if(tr.voteDialog?.open)tr.voteDialog.close();
  const key=JSON.stringify([v.card_position,r,tr.rouletteBusy,tr.kind]);
  if(tr.rouletteKey!==key){
   tr.rouletteKey=key;tr.root.innerHTML=rouletteMarkup(r,tr.kind,sec,!!tr.rouletteBusy);
  }
  if(r.stage==='result'&&tr.rouletteSoundCard!==v.card_position){tr.rouletteSoundCard=v.card_position;if(tr.kind==='screen'||tr.kind==='player')rouletteSound();}
  tr.rouletteLastCard=v.card_position;tr.rouletteLastStage=r.stage;
  tickRoulette(tr);
 }
 function tickRoulette(tr){
  const v=tr.view,sec=left(v.ends_at,tr),clock=tr.root.querySelector('[data-roulette-clock]');
  setText(clock,sec);
  const key=v.card_position+':'+v.roulette.stage,rd=ballotK?ballotK.rv_deadline(sec,+(tr.rouletteDeadline===key)):0;
  if(ballotK?rd!==0:sec===0){
   for(const b of tr.root.querySelectorAll('[data-roulette-pick]'))b.disabled=true;
   if(ballotK?rd===2:tr.rouletteDeadline!==key){tr.rouletteDeadline=key;setTimeout(()=>{if(!tr.closed)void fetchState(tr)},Math.floor(Math.random()*350)+75);}
  }
 }
 async function roulettePick(tr,slot){
  const v=tr.view;if(ballotK?!ballotK.rv_pick(rStage(v?.roulette?.stage),+!!v?.roulette?.can_pick,+!!tr.rouletteBusy,+!!tr.closed,left(v?.ends_at,tr),+Number.isInteger(slot),typeof slot==='number'?slot:0):(tr.closed||tr.rouletteBusy||!v?.roulette?.can_pick||v.roulette.stage!=='betting'||left(v.ends_at,tr)<=0||!Number.isInteger(slot)||slot<1||slot>8))return;
  void window.QwizStage?.audio?.unlock?.();
  const token={};tr.rouletteBusy=token;const current=()=>ballotK?!!ballotK.cv_current(+!!tr.closed,+(tr.view?.card_position===v.card_position),1,+(tr.rouletteBusy===token)):!tr.closed&&tr.view?.card_position===v.card_position&&tr.rouletteBusy===token;paintRoulette(tr);
  try{
   const {data,error}=await tr.client.rpc('qwiz_roulette_pick',{p_room:tr.roomId,p_card:v.card_position,p_slot:slot});
   if(error||!data?.ok)throw error||Error('Ставка не подтверждена');
   if(current()){
    tr.rouletteAck={card:v.card_position,slot,until:Date.now()+6000};tr.view.roulette.my_pick=slot;
    window.QwizStage?.audio?.play('accept');
   }
  }catch(e){if(current())tr.rouletteError=e?.message||'Не удалось сохранить ставку';}
  finally{if(current()){tr.rouletteBusy=false;if(tr.view?.roulette){paintRoulette(tr);if(tr.rouletteError){showMessage(tr,tr.rouletteError,true);tr.rouletteError=null;}void fetchState(tr)}}}
 }

 function paint(tr){const v=tr.view;if(!v?.mode||tr.closed)return;if(v.roulette){paintRoulette(tr);return;}if(tr.mode==='blitz'&&!tr.root.querySelector('[data-arcade-root]'))tr.root.innerHTML=rootMarkup(tr.mode,tr.kind);const now=currentTime(tr),capture=Date.parse(v.capture_until||'')||0,end=Date.parse(v.ends_at||'')||0;
  const board=domain.board_flags(+!!v.running,+!(now<end),roundMode(v.mode),+(now<capture),+!!v.awarded_at,+!!v.vote),valid=!!(board&1),claim=!!(board&2);
  const list=tr.root.querySelector('[data-arcade-ranks]');if(list){
   const finished=!!(board&4),hideLive=!!(board&8);
   list.hidden=hideLive;
   const markup=hideLive?'':finished&&v.mode!=='blitz'&&window.QwizStage?.teamMatrix?window.QwizStage.teamMatrix(v.teams,{value:t=>{
    const d=(v.extra?.players||[]).find(p=>p.team_id===t.id);
    return v.mode==='captain'?(Number(d?.pairs||0)+'/6 пар'+(d?.completed_ms!=null?' · '+Math.ceil(d.completed_ms/1000)+' с':'')):v.mode==='tug'?Number(t.taps??t.points??0).toLocaleString('ru-RU')+' тапов':v.mode==='sequence_memory'?Number(t.points||0).toLocaleString('ru-RU')+' / 10':Number(t.points||0).toLocaleString('ru-RU');
   }}):rankMarkup(v);
   if(list.innerHTML!==markup)list.innerHTML=markup;
  }

  const mine=v.mine||{},myTeam=mine.team_id,leader=(v.teams||[]).find(t=>t.place===1&&Number(t.points)>0),canAnswer=!!domain.can_answer(roundMode(v.mode),+valid,+claim,+(v.blitz_eligible_team===myTeam),+(v.answer_correct===true),+!!v.question);
  if(v.mode==='blitz')renderConsensus(tr,v);
  else {
   const qroot=tr.root.querySelector('[data-arcade-question]');
   if(qroot){const qkey=v.question?JSON.stringify([v.question.prompt,v.answered_at,v.blitz_attempts,false,v.question.correct]):'';
    if(tr.qkey!==qkey){tr.qkey=qkey;qroot.hidden=!v.question;
      qroot.innerHTML=v.question?promptMarkup(v.question,false,v.question.correct!==null&&v.question.correct!==undefined):'';}}
  }
  if(v.mode==='captain'&&tr.kind==='player')paintMemory(tr,v.extra||{},valid);
   if(v.mode==='sequence_memory')window.QwizSecretCode?.render(tr,tr.secretState||v.secret_code||{});
  if(v.mode==='rocket'){const run=v.extra||{},figure=tr.root.querySelector('[data-runner-character]');
   if(figure)figure.classList.toggle('runner-eliminated',!!run.selected&&!run.alive);
   const obstacle=tr.root.querySelector('[data-runner-obstacle]');if(obstacle)obstacle.hidden=!run.next_at||!!run.selected&&!run.alive;}
  const tap=tr.root.querySelector('[data-arcade-tap]');
  if(tap){const eligible=!!domain.tap_enabled(+valid,roundMode(v.mode),+claim,+!!myTeam,+!!tr.freezeTaps,+(v.mode==='tug'&&now<end-tapReserve(v)),+!!v.extra?.selected,+!!v.extra?.alive);
   tap.disabled=!eligible;tap.textContent=META[v.mode].cta;
   const personal=tr.root.querySelector('[data-arcade-personal]');
    if(personal)personal.textContent=v.mode==='captain'?(v.extra?.captain?'Переворачивайте по две плитки.':'Наблюдайте за вашим капитаном.'):v.mode==='rocket'?(v.extra?.selected?(v.extra.alive?'Вы бегун! Прыгайте перед препятствием.':'Столкновение. Сравниваем результаты.'):'От команды выбран один случайный бегун.'):v.mode==='blitz'&&!claim?(canAnswer?'Ваша команда выиграла захват! Выберите ответ.':'Захват завершён. Смотрите рейтинг.'):tapStatus(tr);
  }
  const badges=tr.root.querySelector('[data-arcade-badges]');if(badges)badges.innerHTML=(v.awards||[]).slice(0,12).map(a=>'<span class="arcade-award">'+escape(a.title)+'</span>').join('');
  const vote=v.vote,ballot=tr.kind==='player'?tr.voteDialog?.querySelector('[data-arcade-vote]'):tr.root.querySelector('[data-arcade-vote]');
  // Each voting stage is independent. Closing one ballot must not hide the next stage.
  const voteKey=domain.ballot_key(+!!vote?.open,+!!vote?.can_vote)?[tr.roomId,v.card_position,vote.stage,vote.vote_ends_at].join(':'):'';
  if(voteKey!==tr.voteKey){
   if(tr.voteTimer)clearTimeout(tr.voteTimer);
   tr.voteTimer=null;tr.voteKey=voteKey;tr.voteDismissed=false;tr.voteBusy=false;
   if(voteKey){
    const remaining=Math.max(0,Date.parse(vote.vote_ends_at)-currentTime(tr));
    tr.voteTimer=setTimeout(()=>{
     if(!tr.closed&&tr.voteKey===voteKey){
      tr.voteDismissed=true;
      if(tr.voteDialog?.open)tr.voteDialog.close();
      if(tr.view)paint(tr); // Return to visible scores, never a white scene.
      // The vote phase is determined by server time. Refresh as it crosses
      // the boundary instead of waiting for the next staggered room poll.
      void fetchState(tr);
     }
    },Math.max(100,remaining+100));
   }
  }
  // A ballot is a top-layer <dialog>. Never hide the underlying scene just
  // because vote.can_vote is true: after an accepted vote or between stages
  // the dialog closes and the participant must see team results, not white.

  if(ballot){
   ballot.hidden=!vote;
   if(vote){
    const champion=(v.teams||[]).find(t=>t.id===vote.winner_team);
    const tally=vote.counts||{},mine=vote.my_choice;
    const remaining=Math.max(0,Math.ceil((Date.parse(vote.vote_ends_at)-currentTime(tr))/1000));
    const strategyStage=vote.stage==='strategy';
    const selections=voteMenu(vote.stage,vote.target_name,vote.strategy);
    const canChoose=!!domain.ballot_choose(+(tr.kind==='player'),+!!vote.can_vote,+!!vote.open,remaining);
    const tone=vote.strategy==='sabotage'?'harm':'boost';
    const title=strategyStage?'Что выбирает команда?':vote.strategy==='sabotage'?'Выберите ограничение сопернику':'Выберите усиление своей команде';
    const subtitle=strategyStage?'ЭТАП 1 / 2 · СТРАТЕГИЯ': 'ЭТАП 2 / 2 · КОНКРЕТНЫЙ ЭФФЕКТ';
    ballot.setAttribute('role',tr.kind==='player'?'group':'region');ballot.setAttribute('aria-label','Голосование за командное преимущество');
    ballot.className='arcade-vote '+(strategyStage?'arcade-vote-strategy ':'arcade-vote-effects ')+(vote.strategy==='sabotage'?'is-harm':'is-boost');
    ballot.innerHTML='<div class="arcade-vote-title"><span>'+subtitle+' · 🏆 '+escape(champion?.name||'Лидеры')+'</span>'+
      '<strong>'+escape(title)+'</strong>'+
      '<p>'+(tr.kind==='player'?(strategyStage?'Выберите усиление своей команды или помеху сопернику.':'Выберите эффект. Решение определяется большинством голосов.'):(strategyStage?'Победившая команда выбирает: зелёный путь усиливает себя, красный накладывает штраф на соперника.':'Выберите конкретный бонус или штраф. Он применяется в следующем раунде.')+' Нажмите вариант, голосование решается большинством. Решение принимается в два этапа.')+' '+(vote.target_name?'Соперник: '+escape(vote.target_name)+'. ':'')+'Осталось '+remaining+' сек.</p></div>'+
      (selections.length?'<div class="arcade-boost-grid">'+selections.map(([id,caption,description])=>
        '<button type="button" data-boost-choice="'+id+'" '+(!canChoose||tr.voteBusy?'disabled':'')+
        ' data-vote-tone="'+(id==='sabotage'||HINDRANCES.some(item=>item[0]===id)?'harm':'boost')+'"'+
        ' class="'+(mine===id?'selected':'')+'">'+strategyIcon(id)+'<strong>'+escape(caption)+'</strong>'+
        '<span>'+escape(description)+'</span><b>'+Number(tally[id]||0)+' голосов</b></button>').join('')+'</div>':
        '<p class="arcade-vote-wait">Большинство не выбрало единую стратегию. Раунд продолжится автоматически.</p>')+
      '<p class="arcade-vote-rule">'+(canChoose?'Нажмите карточку. До завершения этапа вы можете изменить голос.':
       vote.can_vote?'Ожидаем голосования команды…':'Голосуют только участники команды-лидера.')+'</p>';

   }
  }
  paintProjectionVote(tr,v,vote);
  // Native modal stays in the top layer, independent from the arcade scene and bottom player bar.
  // Only the winning team's eligible participants see the ballot; no duplicate DOM votes.
  if(tr.voteDialog){
   const open=!!domain.ballot_modal(+!!vote?.can_vote,+!!vote?.open,+!!tr.voteDismissed,Date.parse(vote?.vote_ends_at),currentTime(tr));
   if(open&&!tr.voteDialog.open)tr.voteDialog.showModal();
   else if(!open&&tr.voteDialog.open)tr.voteDialog.close();
  }
  const playerShell=tr.kind==='player'?tr.root.querySelector('.arcade-shell.arcade-player'):null;
  const ballotVisible=Boolean(tr.voteDialog?.open);
  const showingResults=!!domain.transition(+!!vote,+!!v.awarded_at,+ballotVisible);
  playerShell?.classList.toggle('is-boost-voting',ballotVisible);
  playerShell?.classList.toggle('is-vote-transition',showingResults);
  const transition=tr.root.querySelector('[data-arcade-vote-transition]');
  if(transition){
   transition.hidden=!showingResults;
   if(showingResults){
    const heading=transition.querySelector('strong');
    const info=transition.querySelector('p');
    if(heading)heading.textContent=vote?.stage==='strategy'?
      'Считаем голоса за стратегию':'Результаты испытания';
    if(info)info.textContent=vote?.open?
      'Ваш голос принят или ожидается выбор команды. Счёт обновляется по данным сервера.':
      'Голосование завершено. Следующий этап откроется автоматически.';
   }
  }
  const status=['Результат зафиксирован. Награды зачислены.','Соревнование завершено.','','Время вышло. Ведущий продолжит игру.','Раунд идёт. Итоги появятся после завершения.'][domain.board_status(+!!v.awarded_at,+!!v.running,roundMode(v.mode),+valid)];
  if(!tr.alertOverride||Date.now()>tr.alertOverride)showMessage(tr,status);
  tick(tr);
 }
 function tick(tr){const v=tr.view;if(!v||tr.closed)return;if(v.roulette){tickRoulette(tr);return;}
  const clock=tr.root.querySelector('[data-arcade-clock]');const sec=left(v.ends_at,tr);
  if(clock){setText(clock,sec+' сек.');const urgent=String(sec<=3);if(clock.dataset.urgent!==urgent)clock.dataset.urgent=urgent;}
  if(tr.kind==='screen'&&v.vote){
   const projectionSeconds=tr.root.querySelector('[data-projection-vote-seconds]');
   setText(projectionSeconds,left(v.vote.vote_ends_at,tr));
  }
  const consentClock=tr.root.querySelector('[data-consensus-clock]');if(consentClock){const at=tr.view?.consensus?.stage==='voting'?tr.view?.consensus?.vote_ends_at:tr.view?.consensus?.ends_at;setText(consentClock,left(at,tr)+' сек.');}
  if(v.mode==='sequence_memory')window.QwizSecretCode?.tick(tr);
  if(v.mode==='rocket'){const obstacle=tr.root.querySelector('[data-runner-obstacle]');if(obstacle&&!obstacle.hidden){const dt=(Date.parse(v.extra?.next_at)-currentTime(tr))/1000;obstacle.style.left=(20+78*Math.max(0,Math.min(1,dt/2.25)))+'%';}}
  const button=tr.root.querySelector('[data-arcade-tap]');
  if(v.mode==='tug'&&v.running){
   const leftMs=(Date.parse(v.ends_at)||0)-currentTime(tr);
   const reserve=tapReserve(v);const tail=arcadeLife?arcadeLife.ar_final(leftMs,reserve,+!!(tr.batch||tr.pending),+!!tr.sending,+!!tr.flushTimer,+!!tr.finalRefreshRequested,+!!tr.finalStateRequested):0;
   if(arcadeLife?(tail&1):leftMs<=reserve){
    tr.freezeTaps=true;
    tr.root.querySelector('.arcade-player')?.classList.add('is-tap-finalizing');
    if(button)button.disabled=true;
    // Reserve up to five seconds (20% on short rounds) for reliable submission.
    if(arcadeLife?(tail&2):((tr.batch||tr.pending)&&!tr.sending&&!tr.flushTimer))void flush(tr);
    if(arcadeLife?(tail&4):!tr.finalRefreshRequested){
     tr.finalRefreshRequested=true;
     // Stagger classroom clients: don't make 40 phones query at the same instant.
     tr.finalRefreshTimer=setTimeout(()=>{tr.finalRefreshTimer=null;if(!tr.closed)void fetchState(tr);},250+Math.floor(Math.random()*500));
    }
    if(arcadeLife?(tail&8):(leftMs<=0&&!tr.finalStateRequested)){
     tr.finalStateRequested=true;
     tr.finalRefreshTimer=setTimeout(()=>{tr.finalRefreshTimer=null;if(!tr.closed)void fetchState(tr);},650+Math.floor(Math.random()*500));
    }
   }
   updateTapStatus(tr);
  }
  if(button&&sec===0)button.disabled=true;
 }
 function activate(kind,root,code,roomId,client,mode,observe){
  if(!arcadeLife&&(!root||!client||!META[mode]))return;
  const key=code+':'+mode+':'+(kind!=='screen'?roomId||'':'');
  if(arcadeLife?!arcadeLife.ar_mount(+!!root,+!!client,+!!META[mode],+(ui[kind]?.key===key),+(ui[kind]?.root===root),+(ui[kind]?.client===client)):(ui[kind]?.key===key&&ui[kind].root===root&&ui[kind].client===client))return;
  stop(kind);
  const tr={kind,key,root,code,roomId,client,mode,observe,offset:0,closed:false,fetching:false,pending:0,batch:null,sending:false,view:null,flushTimer:null,confirmedTaps:0,rejectedTaps:0,freezeTaps:false,finalStateRequested:false,finalRefreshRequested:false,finalRefreshTimer:null,qkey:'',secretAnswer:[],secretState:null,secretBusy:false};
  ui[kind]=tr;root.innerHTML=mode==='blitz'?'<section class="roulette-game roulette-loading"><span>КВИЗ-ПРИЗ</span><h2>Русская рулетка</h2><p data-arcade-personal>Подключаемся к раунду…</p><p data-arcade-alert role="status"></p></section>':rootMarkup(mode,kind);
  if(kind==='player'){
   // A dedicated browser top-layer dialog prevents bonus cards from being cut off
   // by the previous mini-game, any scroll container or the bottom stats bar.
   const voteDialog=document.createElement('dialog');
   voteDialog.className='arcade-boost-dialog';
   voteDialog.setAttribute('aria-label','Выбор командного усиления или штрафа');
   voteDialog.innerHTML='<section class="arcade-vote" data-arcade-vote hidden></section>';
   document.body.append(voteDialog);tr.voteDialog=voteDialog;
   voteDialog.addEventListener('click',event=>{
    const choice=event.target.closest('[data-boost-choice]');
    if(choice&&!choice.disabled)void voteBoost(tr,choice.dataset.boostChoice);
   });
   voteDialog.addEventListener('cancel',event=>{
    event.preventDefault();
    // Escape/back closes the ballot but MUST immediately restore the scores.
    tr.voteDismissed=true;
    if(voteDialog.open)voteDialog.close();
    if(!tr.closed&&tr.view)paint(tr);
   });
   tr.onClick=e=>{
     const roulette=e.target.closest('[data-roulette-pick]');if(roulette){if(!roulette.disabled)void roulettePick(tr,Number(roulette.dataset.roulettePick));return;}
     if(window.QwizSecretCode?.click(tr,e))return;
    if(e.target.closest('[data-arcade-tap]')){
      if(tr.mode!=='tug'||e.detail===0||Date.now()-(tr.lastPointerTapAt||0)>700)tap(tr);
     }
     const tile=e.target.closest('[data-arcade-tile]');if(tile&&e.detail===0)flip(tr,Number(tile.dataset.arcadeTile));
    const opt=e.target.closest('[data-arcade-answer]');if(opt)answer(tr,Number(opt.dataset.arcadeAnswer));
    const consensus=e.target.closest('[data-consensus-choice]');if(consensus)void consensusVote(tr,Number(consensus.dataset.consensusChoice));
    const boost=e.target.closest('[data-boost-choice]');if(boost)voteBoost(tr,boost.dataset.boostChoice);
   };root.addEventListener('click',tr.onClick);
    tr.onPointerDown=e=>{
     const button=e.target.closest('[data-arcade-tap]');
     if(tr.mode==='captain'){
      const tile=e.target.closest('[data-arcade-tile]');
      if(tile&&!tile.disabled&&e.isPrimary){e.preventDefault();flip(tr,Number(tile.dataset.arcadeTile));}
      return;
     }
     if(!button||tr.mode!=='tug'||button.disabled||!e.isPrimary)return;
     e.preventDefault();
     tr.lastPointerTapAt=Date.now();tap(tr);
    };
    root.addEventListener('pointerdown',tr.onPointerDown,{passive:false});
   }
  // Spread room state reads: 40 devices no longer hit the same RPC 25 times/sec.
  // Actions still refresh immediately. Transient failures back off, preserving the last view.
  const poll=()=>{if(tr.closed)return;const ordinary=arcadeLife?arcadeLife.ar_cadence(+(tr.view?.mode==='blitz'),+!!tr.view?.vote?.open,+(tr.kind==='player'),+(tr.kind==='screen'),+!!tr.observe):tr.view?.mode==='blitz'?(tr.kind==='player'?2400:3300):tr.view?.vote?.open?(tr.kind==='player'?2400:3200):tr.kind==='player'?6200:tr.kind==='screen'?4800:tr.observe?5500:7000;
   const cadence=age=>tr.view?.vote?.auto_vote_seconds===60?voteWatchDelay(tr.kind,tr.code,ordinary,age):ordinary;
   const base=cadence(0);
   const retry=arcadeLife?arcadeLife.ar_retry(base,tr.failures||0):Math.min(20000,base*Math.pow(1.6,Math.min(tr.failures||0,4)));
   const tick=async()=>{if(tr.closed)return;
    if(navigator.onLine&&document.visibilityState!=='hidden'){
     const age=Date.now()-(tr.lastRead||0);
     const interval=cadence(age);
     const pause=arcadeLife?arcadeLife.ar_cached(+!!tr.failures,+!!tr.lastRead,age,interval):-1;
     if(arcadeLife?pause>=0:(!tr.failures&&tr.lastRead&&age>=0&&age<interval)){tr.interval=setTimeout(tick,arcadeLife?pause:interval-age);return;}
     await fetchState(tr);
    }
    poll();
   };
   tr.interval=setTimeout(tick,retry+Math.floor(Math.random()*900));};
  fetchState(tr);poll();window.QwizSecretCode?.start(tr);
  tr.clock=setInterval(()=>tick(tr),mode==='rocket'?250:500);
 }
 async function voteBoost(tr,choice){
  if(ballotK?!ballotChoice(tr,choice):(tr.closed||tr.voteBusy||!tr.roomId||!ALL_VOTES.some(x=>x[0]===choice)))return;
  const card=tr.view?.card_position,key=tr.voteKey,token={};tr.voteBusy=token;
  const current=()=>ballotK?!!ballotK.cv_current(+!!tr.closed,+(tr.view?.card_position===card),+(tr.voteKey===key),+(tr.voteBusy===token)):!tr.closed&&tr.view?.card_position===card&&tr.voteKey===key&&tr.voteBusy===token;
  try{const {error}=await tr.client.rpc('qwiz_vote_boost',{p_room:tr.roomId,p_choice:choice});
   if(error)throw error;
   if(!current())return;
   // Confirmed server vote: close immediately, even if the next state read is slow.
   tr.voteDismissed=true;
   if(tr.voteTimer){clearTimeout(tr.voteTimer);tr.voteTimer=null;}
   if(tr.voteDialog?.open)tr.voteDialog.close();
   // Show authoritative team scores instantly while the next stage arrives.
   // Never retain the class which hides the entire mobile scene.
   if(!tr.closed&&tr.view)paint(tr);
   await fetchState(tr)
  }catch(e){if(current()){showMessage(tr,e.message||'Голос не принят',true);tr.alertOverride=Date.now()+5000}}
  finally{if(current()){tr.voteBusy=false;if(tr.view)paint(tr)}}
 }
 function animateTap(tr){
  const scene=tr.root.querySelector('.arcade-scene'),button=tr.root.querySelector('[data-arcade-tap]');
  if(!scene||!button)return;
  // Only animate compositor properties: no forced reflow or DOM particles on each tap.
  if(tr.mode==='tug'&&typeof button.animate==='function'){
   button.animate([{scale:'1'},{scale:'.955'},{scale:'1'}],{duration:115,easing:'ease-out'});
  }
 }
 function tapReserve(v){const total=Date.parse(v?.ends_at)-Date.parse(v?.started_at);return tapKernel?tapKernel.tap_reserve(total):(Number.isFinite(total)&&total>0?Math.min(5000,Math.max(500,total*.2)):5000);}
 function tapStatus(tr){
  const confirmed=tr.confirmedTaps||0;
  const waiting=(tr.pending||0)+(tr.batch?.count||0);
  const lost=tr.rejectedTaps||0;
  const status=tapKernel?tapKernel.tap_status(+!!lost,+!!tr.freezeTaps,(Date.parse(tr.view?.ends_at)||0)-currentTime(tr),tapReserve(tr.view),+!!waiting):0;
  if(tapKernel?status===1:lost)return 'Подтверждено: '+confirmed+' · не принято сервером: '+lost+(waiting?' · отправляется: '+waiting:'');
  if(tapKernel?(status===2||status===3):(tr.freezeTaps||((Date.parse(tr.view?.ends_at)||0)-currentTime(tr))<=tapReserve(tr.view)))
   return waiting?'Приём нажатий завершён. Подтверждено: '+confirmed+' · отправляется: '+waiting:
    'Приём нажатий завершён. Подтверждено сервером: '+confirmed+'. Ожидаем итоги команд.';
  return 'Нажатия: '+(confirmed+waiting)+(waiting?' · подтверждено: '+confirmed:' · нажимайте!');
 }
 function updateTapStatus(tr){
  if(tr.mode!=='tug')return;
  const label=tr.root?.querySelector('[data-arcade-personal]');
  setText(label,tapStatus(tr));
 }
 function tap(tr){const v=tr.view;if(tr.closed||!v||!v.running||!v.mine)return;
  const now=currentTime(tr),end=Date.parse(v.ends_at)||0;
  const action=tapKernel?tapKernel.tap_action(tapMode(v.mode),now,end,Date.parse(v.ends_at)-Date.parse(v.started_at),+!!tr.freezeTaps,Date.parse(v.capture_until)||0,Number(tr.pending)):0;
  if(tapKernel?action===0:now>end)return;
  if(!tapKernel&&v.mode==='tug'&&(tr.freezeTaps||now>=end-tapReserve(v)))return;
  if(!tapKernel&&v.mode==='blitz'&&now>(Date.parse(v.capture_until)||0))return;
  animateTap(tr);
  if(tapKernel?action===1:v.mode==='captain')return;if(tapKernel?action===2:v.mode==='rocket'){jump(tr);return;}
  if(!tapKernel&&tr.pending>=48)return; // Bounded buffer; never claim a click we cannot submit.
  tr.pending=domain.tap_count(0,0,tr.pending,1);tr.localTaps=domain.tap_count(1,0,tr.localTaps||0,1);
  updateTapStatus(tr);
  // Start the first batch promptly while keeping subsequent batches below
  // the server's eight-clicks-per-second acceptance limit.
  if(tapKernel?tapKernel.tap_schedule(+!!tr.flushTimer,+!!tr.sending):!tr.flushTimer&&!tr.sending)tr.flushTimer=setTimeout(()=>flush(tr),160);
 }
 async function flush(tr){
  if(tr.closed||tr.sending)return;
  tr.flushTimer=null;
  if(!tr.batch){
   if(!tr.pending)return;
   const tug=tr.mode==='tug',now=tug?currentTime(tr):0,end=tug?(Date.parse(tr.view?.ends_at)||0):0;
   const decision=tapKernel?tapKernel.tap_flush_decision(+tug,now,end,Date.now()-(tr.lastTapBatchAt||0)):0;
   if(tapKernel?decision<0:(tug&&now>=end)){
    tr.rejectedTaps=domain.tap_count(3,2,tr.rejectedTaps||0,tr.pending);
    tr.pending=domain.tap_count(0,2,tr.pending,0);
    updateTapStatus(tr);
    showMessage(tr,'Приём завершён. Часть нажатий не удалось подтвердить до истечения времени.',true);
    return;
   }
   const elapsed=tapKernel?0:Date.now()-(tr.lastTapBatchAt||0);
   if(tapKernel?decision>0:elapsed<320){tr.flushTimer=setTimeout(()=>flush(tr),tapKernel?decision:320-elapsed);return;}
   const count=tapKernel?tapKernel.tap_batch_size(tr.pending):Math.min(5,tr.pending);
   tr.pending=domain.tap_count(0,1,tr.pending,count);
   tr.lastTapBatchAt=Date.now();
   // One stable UUID per batch: HTTP retries never create duplicate points.
   tr.batch={id:crypto.randomUUID(),count,attempts:0,card:tr.view?.card_position};
  }
  await sendTap(tr);
 }
 async function sendTap(tr){
  if(tr.sending||tr.closed||!tr.batch)return;
  const batch=tr.batch;tr.sending=true;
  try{
   if(!navigator.onLine)throw Error('Нет подключения к серверу');
   const controller=new AbortController();
   const q=tr.client.rpc('qwiz_arcade_tap_once',
    {p_room:tr.roomId,p_batch:batch.id,p_count:batch.count});
   const request=typeof q?.abortSignal==='function'?q.abortSignal(controller.signal):q;
   let timer;
   let result;
   try{
    result=await Promise.race([request,new Promise((_,reject)=>{
     timer=setTimeout(()=>{controller.abort();reject(Error('Нет ответа сервера'));},8000);
    })]);
   }finally{clearTimeout(timer);}
   if(result?.error)throw result.error;
   if(tr.closed||tr.batch!==batch)return;
   if(result?.data?.ok!==true)throw Error('Нажатия не подтверждены');
   tr.batch=null;tr.batchRetries=0;
   tr.confirmedTaps=domain.tap_count(2,3,tr.confirmedTaps||0,batch.count);
   updateTapStatus(tr);
  }catch(e){
   if(tr.closed||tr.batch!==batch)return;
   batch.attempts=domain.tap_count(4,4,batch.attempts,1);
   const age=Date.now()+(tr.offset||0)-(Date.parse(tr.view?.ends_at)||0);
   const rejected=/Время нажатий истекло|Испытание сейчас не проводится|Здесь нет активной|Некорректный пакет|не найдена|засчитана/i.test(String(e.message||''));
   if(tapKernel?tapKernel.tap_stop_retry(+rejected,age,batch.attempts):(rejected||age>15000||batch.attempts>6)){
    tr.batch=null;tr.rejectedTaps=domain.tap_count(3,5,tr.rejectedTaps||0,batch.count);
    updateTapStatus(tr);
    showMessage(tr,'Не удалось подтвердить '+batch.count+' нажатий. Они не вошли в результат.',true);
   }else{
    showMessage(tr,'Восстанавливаем связь и повторяем пакет без двойного начисления…',true);
   }
   tr.alertOverride=Date.now()+2200;
  }finally{
   tr.sending=false;
   updateTapStatus(tr);
   if(!tr.closed&&(tr.batch||tr.pending)&&!tr.flushTimer){
    const wait=tapKernel?tapKernel.tap_retry_base(+!!tr.batch,batch.attempts):tr.batch?Math.min(5000,400*Math.pow(2,Math.min(3,batch.attempts))):320;
    tr.flushTimer=setTimeout(()=>flush(tr),wait+Math.floor(Math.random()*250));
   }
  }
 }
 async function gameAction(tr,action,tile=null){
  if(!domain.active_action(+!!tr.closed,+!!tr.gameBusy,+!!tr.roomId,1))return;
  const card=tr.view?.card_position,token={};tr.gameBusy=token;
  const current=()=>!!domain.current_action(+!!tr.closed,+(tr.view?.card_position===card),+(tr.gameBusy===token));
  try{const {data,error}=await tr.client.rpc('qwiz_arcade_play',{p_room:tr.roomId,p_action:action,p_tile:tile});if(error)throw error;
   if(!current())return;
   const verdict=domain.game_verdict(+!!data?.early,+!!data?.eliminated,+!!data?.completed);if(verdict===1){tr.lastJumpTarget=null;showMessage(tr,'Рано! Прыгните ближе к препятствию.');}
   else if(verdict===2)showMessage(tr,'Столкновение. Попытка завершена.',true);
   else if(verdict===3)showMessage(tr,'Дуэль завершена. Результат зафиксирован.');
   await fetchState(tr);
  }catch(e){if(current()){showMessage(tr,e.message||'Действие не принято',true);tr.alertOverride=Date.now()+2600}}
  finally{if(current())tr.gameBusy=false}
 }
 function flip(tr,index){
  const v=tr.view,m=v?.extra;
  if(tr.closed||!v?.running||!m?.captain||m.completed_ms!=null||
     !Number.isInteger(index)||index<0||index>=12)return;
  const tile=memoryTile(tr,index);if(!tile||tile.disabled||
    tile.classList.contains('is-open')||tile.classList.contains('is-matched')||
    tile.classList.contains('is-queued'))return;
  const mem=tr.memory||(tr.memory=newMemoryPolicy());
  tile.disabled=true;
  // Immediate touch feedback; the actual hidden face comes from the server.
  const step=mem.flip(index);if(step===0){tile.disabled=false;return;}
  if(step===1){
   tile.classList.add('is-queued');
   tile.setAttribute('aria-label','Плитка '+(index+1)+' в очереди');
   return;
  }
  tile.classList.add('is-open','is-pending');
  tile.querySelector('.arcade-memory-front').textContent='·';
  tile.setAttribute('aria-busy','true');
  void processMemory(tr);
 }
 function jump(tr){const v=tr.view;if(!v?.running||!v.extra?.selected||!v.extra?.alive)return;
  const k=v.extra.next_at;if(tr.lastJumpTarget===k||tr.gameBusy)return;tr.lastJumpTarget=k;
  const sprite=tr.root.querySelector('[data-runner-character]');
  if(sprite){sprite.classList.remove('runner-jump');void sprite.offsetWidth;sprite.classList.add('runner-jump');}
  gameAction(tr,'jump');
 }
 async function answer(tr,choice){if(!domain.active_action(+!!tr.closed,+!!tr.answerBusy,0,0))return;
  const card=tr.view?.card_position,token={};tr.answerBusy=token;
  const current=()=>!!domain.current_action(+!!tr.closed,+(tr.view?.card_position===card),+(tr.answerBusy===token));
  try{const {data,error}=await tr.client.rpc('qwiz_arcade_action',{p_room:tr.roomId,p_action:'answer',p_choice:choice});if(error)throw error;
   if(!current())return;
   showMessage(tr,data.correct?'Правильный ответ! +10 очков и достижение.':'Ответ неверный. Ход переходит следующей команде.',!data.correct);
   tr.alertOverride=Date.now()+3500;await fetchState(tr);
  }catch(e){if(current()){showMessage(tr,e.message||'Ответ отклонён',true);tr.alertOverride=Date.now()+3200}}
  finally{if(current())tr.answerBusy=false}
 }
 function mountPlayer(el,s,ctx){if(!isArcade(s.activity))return false;activate('player',el,s.code,s.room_id,ctx.client,s.activity.settings.arcade_mode);return true;}
 function mountProjector(el,s,client){if(!isArcade(s.activity))return false;activate('screen',el,s.code,null,client,s.activity.settings.arcade_mode);return true;}
 function mountHost(el,s,client,observe){if(!el)return;if(domain.host_panel(+(s.phase==='intermission'),+!!isArcade(s.activity))){el.hidden=false;activate('host',el,s.code,s.room_id,client,s.activity.settings.arcade_mode,observe)}else{el.hidden=true;stop('host')}}
 // The moderator's slide and arcade panel share the authenticated host transport.
 // null means there is no matching transport; a null view is still loading.
 function hostSnapshot(s,client){
  const tr=ui.host;
  return tr&&domain.host_view(+(s.phase==='intermission'),+(tr.code===s.code),+(tr.roomId===s.room_id),+(tr.mode===s.activity?.settings?.arcade_mode),+(tr.client===client))?{view:tr.view,failed:!!tr.failures}:null;
 }
 function paintWallet(view){
  if(view)wallet.view=view;
  const el=document.getElementById('arcadeWalletPanel');
  if(!el)return;
  const effects=(wallet.effects||[]).filter(x=>domain.wallet_effect(+!!wallet.isHost,+(x.team_id===wallet.teamId)));
  const vote=wallet.view?.vote,wf=arcadeLife?arcadeLife.wallet_state(+!!wallet.teamId,+!!wallet.isHost,effects.length,+!!vote,+!!vote?.can_vote,+!!vote?.open):0,canVote=arcadeLife?!!(wf&2):Boolean(vote?.can_vote&&vote?.open);
  if(arcadeLife?!(wf&1):((!wallet.teamId&&!wallet.isHost)||(!effects.length&&!vote))){el.hidden=true;return}
  el.hidden=false;
  const labels={headstart:['Фора +12','+12 очков команды'],teamwork:['Командный рывок','+3 за участника (до 24)'],
   momentum:['Импульс','+15% к счёту (до 30)'],fog:['Туман соперника','−5 очков сопернику'],
   storm:['Штормовой заслон','−8 очков сопернику'],drain:['Энергетический отток','−12 очков сопернику'],time_fog:['Туман времени','−25% времени · 3 вопроса'],blind_zone:['Слепая зона','2 случайных варианта · 3 подходящих вопроса'],resource_intercept:['Перехват ресурсов','10% очков соперника (до 10) переходят победителю']};
  const cards=effects.map(x=>{
   const label=labels[x.choice]||['Командный эффект','Результат голосования'];
   return '<article class="arcade-bonus-card"><span class="arcade-bonus-icon" aria-hidden="true">✦</span>'+
    '<div><strong>'+escape(label[0])+'</strong><span>'+escape(label[1])+'</span></div>'+
    '<span class="arcade-bonus-state">'+(x.applied_at?'Применён':'На следующий раунд')+'</span></article>';
  }).join('');
  let ballot='';
  if(vote){
   const leader=(wallet.view?.teams||[]).find(t=>t.id===vote.winner_team)?.name||'Команда-победитель';
   const strategy=vote.stage==='strategy';
   const menu=arcadeLife?arcadeLife.wallet_options(+strategy,+!!vote.target_name,+(vote.strategy==='sabotage'),+(vote.strategy==='support')):0;
   const items=arcadeLife?(menu===1?STRATEGIES:menu===2?STRATEGIES.filter(v=>v[0]==='support'):menu===3?HINDRANCES:menu===4?BOOSTS:[]):strategy?(vote.target_name?STRATEGIES:STRATEGIES.filter(v=>v[0]==='support')):vote.strategy==='sabotage'?HINDRANCES:vote.strategy==='support'?BOOSTS:[];
   const seconds=Math.max(0,Math.ceil((Date.parse(vote.vote_ends_at||'')-Date.now()-(wallet.clockOffset||0))/1000));
   ballot='<section class="arcade-bonus-ballot"><small>ГОЛОСОВАНИЕ · '+(strategy?'ЭТАП 1 / 2':'ЭТАП 2 / 2')+'</small>'+
    '<h3>'+escape(strategy?'Выберите путь команды':'Выберите конкретный бонус')+'</h3>'+
    '<p>'+escape(leader)+' · '+seconds+' сек. · решение принимается большинством команды.</p>'+
    '<div class="arcade-bonus-ballot-options">'+items.map(([id,title,description])=>
     '<button type="button" data-wallet-boost-choice="'+id+'" '+(!canVote?'disabled':'')+
     ' class="'+(vote.my_choice===id?'selected':'')+'"><strong>'+escape(title)+'</strong><span>'+escape(description)+'</span>'+
     '<b>'+Math.round(Number(vote.counts?.[id]||0))+' голосов</b></button>').join('')+'</div>'+
    '<p class="arcade-bonus-ballot-note">'+(vote.can_vote?'До конца этапа вы можете изменить голос.':'Голосует команда-победитель.')+'</p></section>';
  }
  el.innerHTML='<div class="arcade-bonus-header"><h2>Командные бонусы</h2>'+
   '<p>После победы команда голосует за стратегию и конкретное усиление следующего раунда. Достижения не заменяют голосование.</p></div>'+
   ballot+(cards?'<details class="arcade-bonus-history"><summary>История достижений и эффектов · '+effects.length+'</summary><div class="arcade-bonus-list">'+cards+'</div></details>':'<p class="arcade-bonus-empty">Пока нет активных усилений.</p>');
  if(!el.dataset.voteBound){
   el.dataset.voteBound='true';
   el.addEventListener('click',async event=>{
    const item=event.target.closest('[data-wallet-boost-choice]');
    if(!domain.wallet_vote(+!!item,+!!item?.disabled,+!!wallet.voteBusy,+!!wallet.client,+!!wallet.roomId))return;
    wallet.voteBusy=true;item.disabled=true;
    try{
     const {error}=await wallet.client.rpc('qwiz_vote_boost',{p_room:wallet.roomId,p_choice:item.dataset.walletBoostChoice});
     if(error)throw error;
     if(ui.player&&!ui.player.closed)await fetchState(ui.player);
     else{
      const code=wallet.code;
      const data=await readSnapshot(wallet.client,code,()=>wallet.code===code);
      if(wallet.code===code)paintWallet(data);
     }
    }catch(error){const node=el.querySelector('.arcade-bonus-ballot-note');
     if(node)node.textContent=error?.message||'Голос не принят';}
    finally{wallet.voteBusy=false;if(item.isConnected)item.disabled=false}
   });
  }
 }
 async function readSnapshot(client,code,current=()=>true){
  const call=name=>client.rpc(name,{p_code:code});
  let result=await call('qwiz_party_arcade_read');
  if(domain.read_fallback(+(result.error?.code==='PGRST202'),+(result.error?.code==='42883')))result=await call('qwiz_party_arcade');
  if(result.error)throw result.error;
  if(domain.read_prepare(+!!result.data?._write_required,+(!!result.data?._write_required&&current()))){
   const prepared=await call('qwiz_arcade_prepare');
   if(prepared.error)throw prepared.error;
   if(current())result=await call('qwiz_party_arcade_read');
   if(result.error)throw result.error;
  }
  if(!domain.read_ready(+!!current(),+!!result.data?._write_required))throw Error('Раунд синхронизируется');
  return result.data;
 }
 async function syncWallet(s,ctx){
  if(!s?.code||!ctx?.client)return;
  wallet.phase=s.phase;wallet.code=s.code;wallet.roomId=s.room_id;wallet.client=ctx.client;
  wallet.teamId=s.me?.team_id;wallet.isHost=Boolean(s.host);
  wallet.effects=Array.isArray(s.team_effects)?s.team_effects:[];
  const sync=arcadeLife?arcadeLife.wallet_sync(+!!s.roulette_skip,+(s.phase==='intermission'),+!!isArcade(s.activity),+!!ui.player?.view):0;
  if(arcadeLife?sync===0:s.roulette_skip){wallet.view=null;paintWallet(null);return;}
  if(arcadeLife?(sync===1||sync===2):(s.phase==='intermission'&&isArcade(s.activity))){
   if(arcadeLife?sync===1:ui.player?.view){wallet.clockOffset=ui.player.offset;paintWallet(ui.player.view)}
   return;
  }
  wallet.view=null;wallet.clockOffset=0;paintWallet(null);
 }
 // An interrupted mobile connection must not require a page reload.
 // Pending reads from the old connection cannot block or overwrite the new frame.
 window.addEventListener('offline',()=>{for(const tr of Object.values(ui))if(tr&&!tr.closed)suspendArcadeRead(tr);});
 window.addEventListener('online',()=>{
  for(const tr of Object.values(ui)){
   if(!tr||tr.closed)continue;
   // Only the visible scene needs a fresh snapshot; visibilitychange resumes
   // the others. Previously accepted taps must still be sent before expiry.
   if(!document.hidden)void fetchState(tr);
   if(tr.batch&&!tr.sending)void flush(tr);
  }
 });
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){for(const tr of Object.values(ui)){if(tr&&!tr.closed)fetchState(tr);}}});
 function voteWatchDelay(kind,code,normal,age=0){
  const tr=ui[kind],vote=tr?.view?.vote;
  const active=!!(code&&!tr?.closed&&tr?.code===code&&vote?.open&&vote.auto_vote_seconds===60);if(!active)return normal;
  const left=Date.parse(vote.full_vote_ends_at)-currentTime(tr);if(arcadeLife)return arcadeLife.ar_watch(1,normal,age,left);
  return left>0?Math.max(normal,Math.min(Math.round(normal*6.5),Math.max(0,age)+left+550)):normal;
 }
 return {voteWatchDelay,isArcade,mountPlayer,mountProjector,mountHost,hostSnapshot,readSnapshot,syncWallet,stop,previewArt:mode=>mode==='blitz'?rouletteArt(null,false):art(mode),rouletteMarkup,captainProgressMarkup,captainTileMarkup};
})();
