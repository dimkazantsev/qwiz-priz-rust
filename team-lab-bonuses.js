'use strict';
/*
 QWIZ-PARTY BONUS EXPLORER.
 Local, explicitly labelled simulation. Neither cards nor actions call the server.
 Contract grounded in public.qwiz_apply_round_boost and qwiz_boost_lock (2026-10-28).
 */
window.QwizBonusExplorer=(()=>{
 const byId=id=>document.getElementById(id);
 const html=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const effects=Object.freeze([
  {id:'headstart',title:'Фора',tone:'positive',value:'+12',detail:'Прибавляет 12 очков своей команде.',formula:'Счёт + 12'},
  {id:'teamwork',title:'Командный рывок',tone:'positive',value:'+3 × игроков',detail:'Три очка за каждого участника команды, максимум 24.',formula:'min(24, 3 × участников)'},
  {id:'momentum',title:'Импульс',tone:'positive',value:'+15%',detail:'15% от текущих очков команды; минимум 5, максимум 30.',formula:'min(30, max(5, округлить(счёт × 0,15)))'},
  {id:'time_fog',title:'Туман времени',tone:'negative',value:'−25% времени',detail:'Сокращает время ответа соперника в следующих трёх вопросах.',formula:'Время ответа × 0,75'},
  {id:'blind_zone',title:'Слепая зона',tone:'negative',value:'2 варианта',detail:'Оставляет ровно два случайных ответа, остальные блокируются. Правильный ответ не гарантирован. Три подходящих вопроса.',formula:'2 случайных индекса без повторов'},
  {id:'resource_intercept',title:'Перехват ресурсов',tone:'negative',value:'10% · до 10',detail:'Переводит 10% очков соперника победителю (не более 10).',formula:'min(10, floor(счёт × 0,1))'}
 ]);
 const get=id=>effects.find(x=>x.id===id);
/* GENERATED (wasm2js 123), Rust WASM SHA-256 0255498828f5426f3be48fe342850deee5b75d49a95a261469df0c7543812cc8; do not edit */
function qwizFallbackBonus(){

  var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
    return uint8Array;
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 2048, "/////w==");
}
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
 function $0($0_1) {
  var $1_1 = 0.0, $2_1 = 0, $3_1 = 0;
  block1 : {
   if (Math_abs($0_1) < 4503599627370496.0) {
    $1_1 = $0_1;
    if (Math_abs($1_1) < 9223372036854775808.0) {
     $2_1 = Math_abs($1_1) >= 1.0 ? ~~($1_1 > 0.0 ? Math_min(Math_floor($1_1 * 2.3283064365386963e-10), 4294967295.0) : Math_ceil(($1_1 - +(~~$1_1 >>> 0 >>> 0)) * 2.3283064365386963e-10)) >>> 0 : 0;
     $3_1 = ~~$1_1 >>> 0;
    } else {
     $2_1 = -2147483648;
     $3_1 = 0;
    }
    $0_1 = +($3_1 >>> 0) + +($2_1 | 0) * 4294967296.0;
    if ($0_1 > $1_1) {
     break block1
    }
   }
   return $0_1;
  }
  return $0_1 + -1.0;
 }
 
 function $1($0_1) {
  var $1_1 = 0.0, $2_1 = 0, $3_1 = 0;
  block : {
   if (!($0_1 > 0.0)) {
    break block
   }
   if ($0_1 >= 4503599627370496.0) {
    $1_1 = $0_1;
    break block;
   }
   if ($0_1 < 18446744073709551615.0 & $0_1 >= 0.0) {
    $3_1 = Math_abs($0_1) >= 1.0 ? ~~($0_1 > 0.0 ? Math_min(Math_floor($0_1 * 2.3283064365386963e-10), 4294967295.0) : Math_ceil(($0_1 - +(~~$0_1 >>> 0 >>> 0)) * 2.3283064365386963e-10)) >>> 0 : 0;
    $2_1 = ~~$0_1 >>> 0;
   } else {
    $2_1 = 0
   }
   $1_1 = +($2_1 >>> 0) + +($3_1 >>> 0) * 4294967296.0;
   if (!($0_1 - $1_1 >= .5)) {
    break block
   }
   return $1_1 + 1.0;
  }
  return $1_1;
 }
 
 function $2($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = $0_1 | 0;
  $1_1 = +$1_1;
  $2_1 = +$2_1;
  $3_1 = +$3_1;
  $4_1 = $4_1 | 0;
  $2_1 = $1_1 + $2_1;
  $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
  $2_1 = $2_1 > 0.0 ? $2_1 : 0.0;
  block1 : {
   if ($4_1) {
    if (($0_1 | 0) == 5) {
     break block1
    }
    $2_1 = $3_1;
   }
   return +$2_1;
  }
  return +($3_1 + ($1_1 - $2_1));
 }
 
 function $3($0_1) {
  $0_1 = $0_1 | 0;
  if (($0_1 | 0) == HEAP32[512]) {
   HEAP32[513] = HEAP32[513] + 1
  }
 }
 
 function $4() {
  HEAP32[512] = -1;
  HEAP32[514] = 0;
  HEAP32[513] = 0;
 }
 
 function $5($0_1) {
  $0_1 = $0_1 | 0;
  return (HEAP32[513] <= (($0_1 | 0) / 2 | 0) ? -1 : HEAP32[512]) | 0;
 }
 
 function $6($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0;
  $2_1 = HEAP32[514];
  block1 : {
   if (!$2_1) {
    HEAP32[512] = $0_1;
    $1_1 = 1;
    break block1;
   }
   $1_1 = $2_1 - 1 | 0;
   if (($0_1 | 0) != HEAP32[512]) {
    break block1
   }
   $1_1 = $2_1 + 1 | 0;
  }
  HEAP32[514] = $1_1;
 }
 
 function $7($0_1) {
  $0_1 = +$0_1;
  return +($0($0_1 * .5) + 1.0);
 }
 
 function $8($0_1) {
  $0_1 = +$0_1;
  return +$1($0_1);
 }
 
 function $9($0_1, $1_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  return +$0($0_1 * $1_1);
 }
 
 function $10($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return ($0_1 - 3 >>> 0 < 3 ? 1 - $1_1 | 0 : $1_1) | 0;
 }
 
 function $11($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  $5_1 = $5_1 | 0;
  var $6_1 = 0;
  block3 : {
   block1 : {
    switch ($1_1 | 0) {
    case 2:
     return !$5_1 & ($0_1 | 0) == 2 & $4_1 >>> 0 < 6;
    case 0:
     if ($0_1) {
      break block3
     }
     $6_1 = ($2_1 | 0) != 0 | $3_1 >>> 0 < 2;
     break block3;
    case 1:
     break block1;
    default:
     break block3;
    };
   }
   if (($0_1 | 0) != 1) {
    break block3
   }
   if (!$2_1) {
    return $4_1 - 3 >>> 0 < 3 | 0
   }
   return $4_1 >>> 0 < 3 | 0;
  }
  return $6_1 | 0;
 }
 
 function $12($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = +$1_1;
  $2_1 = +$2_1;
  var $3_1 = 0.0;
  $1_1 = $1($1_1);
  block3 : {
   switch ($0_1 | 0) {
   case 0:
    return 12.0;
   case 1:
    $1_1 = $1($2_1) * 3.0;
    $1_1 = $1_1 != $1_1 ? 24.0 : $1_1;
    return +($1_1 < 24.0 ? $1_1 : 24.0);
   case 2:
    $1_1 = $1($1_1 * .15);
    $1_1 = $1_1 != $1_1 ? 30.0 : $1_1;
    return +Math_max($1_1 < 30.0 ? $1_1 : 30.0, 5.0);
   case 5:
    $1_1 = $0($1_1 / 10.0);
    $1_1 = $1_1 != $1_1 ? 10.0 : $1_1;
    $3_1 = -($1_1 < 10.0 ? $1_1 : 10.0);
    break;
   default:
    break block3;
   };
  }
  return +$3_1;
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 function __wasm_memory_size() {
  return buffer.byteLength / 65536 | 0;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages < newPages) && (newPages < 65536)) {
   var newBuffer = new ArrayBuffer(Math_imul(newPages, 65536));
   var newHEAP8 = new Int8Array(newBuffer);
   newHEAP8.set(HEAP8);
   HEAP8 = new Int8Array(newBuffer);
   HEAP16 = new Int16Array(newBuffer);
   HEAP32 = new Int32Array(newBuffer);
   HEAPU8 = new Uint8Array(newBuffer);
   HEAPU16 = new Uint16Array(newBuffer);
   HEAPU32 = new Uint32Array(newBuffer);
   HEAPF32 = new Float32Array(newBuffer);
   HEAPF64 = new Float64Array(newBuffer);
   buffer = newBuffer;
   bufferView = HEAPU8;
  }
  return oldPages;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "lab_apply": $2, 
  "lab_ballot_check": $3, 
  "lab_ballot_reset": $4, 
  "lab_ballot_result": $5, 
  "lab_ballot_step": $6, 
  "lab_majority": $7, 
  "lab_norm": $8, 
  "lab_rand": $9, 
  "lab_recipient": $10, 
  "lab_select": $11, 
  "lab_value": $12
 };
}

return asmFunc({});
}

 let core_;function policy(){return core_||(core_=(()=>{try{const u=Uint8Array.from(atob('AGFzbQEAAAABOAlgAXwBfGAFf3x8fH8BfGABfwBgAABgAX8Bf2ACfHwBfGACf38Bf2AGf39/f39/AX9gA398fAF8Aw4NAAABAgMEAgAABQYHCAUDAQABB7ABDAZtZW1vcnkCAAlsYWJfYXBwbHkAAhBsYWJfYmFsbG90X2NoZWNrAAMQbGFiX2JhbGxvdF9yZXNldAAEEWxhYl9iYWxsb3RfcmVzdWx0AAUPbGFiX2JhbGxvdF9zdGVwAAYMbGFiX21ham9yaXR5AAcIbGFiX25vcm0ACAhsYWJfcmFuZAAJDWxhYl9yZWNpcGllbnQACgpsYWJfc2VsZWN0AAsJbGFiX3ZhbHVlAAwK2gYNOQEBfAJAAkAgAJlEAAAAAAAAMENjRQ0AIAAgAPwGuSIBYw0BIAEhAAsgAA8LIAFEAAAAAAAA8L+gC18BAXxEAAAAAAAAAAAhAQJAIABEAAAAAAAAAABkRQ0AAkAgAEQAAAAAAAAwQ2ZFDQAgACEBDAELIAAgAPwHuiIBoUQAAAAAAADgP2ZFDQAgAUQAAAAAAADwP6APCyABC1MARAAAAAAAAAAAIAEgAqAiAiACIAJiGyICRAAAAAAAAAAAIAJEAAAAAAAAAABkGyECAkACQCAERQ0AIABBBUYNASADIQILIAIPCyADIAEgAqGgCygAAkAgAEEAKAKAkICAAEcNAEEAQQAoAoSQgIAAQQFqNgKEkICAAAsLIwBBAEF/NgKAkICAAEEAQQA2AoiQgIAAQQBBADYChJCAgAALHQBBACgCgJCAgABBf0EAKAKEkICAACAAQQJtShsLVAEBfwJAAkBBACgCiJCAgAAiAQ0AQQAgADYCgJCAgABBASEADAELAkAgAEEAKAKAkICAAEYNACABQX9qIQAMAQsgAUEBaiEAC0EAIAA2AoiQgIAACx4AIABEAAAAAAAA4D+iEICAgIAARAAAAAAAAPA/oAsKACAAEIGAgIAACw0AIAAgAaIQgICAgAALEgBBASABayABIABBfWpBA0kbC14BAX9BACEGAkACQAJAAkAgAQ4DAQIAAwsgAEECRiAFRXEgBEEGSXEPCyAADQEgAkEARyADQQJJciEGDAELIABBAUcNAAJAIAINACAEQX1qQQNJDwsgBEEDSQ8LIAYL/wEBAXxEAAAAAAAAAAAhAyABEIGAgIAAIQECQAJAAkACQAJAIAAOBgABAgQEAwQLRAAAAAAAAChADwtEAAAAAAAAOEAgAhCBgICAAEQAAAAAAAAIQKIiASABIAFiGyIBRAAAAAAAADhAIAFEAAAAAAAAOEBjGw8LRAAAAAAAAD5AIAFEMzMzMzMzwz+iEIGAgIAAIgEgASABYhsiAUQAAAAAAAA+QCABRAAAAAAAAD5AYxtEAAAAAAAAFEClDwtEAAAAAAAAJEAgAUQAAAAAAAAkQKMQgICAgAAiASABIAFiGyIBRAAAAAAAACRAIAFEAAAAAAAAJEBjG5ohAwsgAwsLCwEAQYAQCwT/////'),c=>c.charCodeAt(0));return new WebAssembly.Instance(new WebAssembly.Module(u),{}).exports}catch{return qwizFallbackBonus()}})());}
 const kind=k=>effects.findIndex(e=>e.id===k);
 const phase=t=>!t?-1:t.stage==='strategy'?0:t.stage==='option'?1:t.stage==='result'?2:-1;
 const rand=n=>policy().lab_rand(n,Math.random());
 let trial=null,used=0,initialised=false,quickScores=[0,0];
 const randomMembers=()=>2+rand(19);
 const voterCount=()=>trial.members[trial.winner];
 const majority=()=>policy().lab_majority(voterCount());
 function scores(){
  const snap=window.QwizTeamLab?.snapshot?.();
  return Array.isArray(snap?.scores)&&snap.scores.length===2?snap.scores.slice():quickScores.slice();
 }
 function value(key,before,members){return policy().lab_value(kind(key),Number(before)||0,Number(members)||0)}
 function winningChoice(votes){
  const labels=[],keys=new Map(),ids=[];
  for(const v of votes){if(!keys.has(v)){keys.set(v,labels.length);labels.push(v)}ids.push(keys.get(v));}
  policy().lab_ballot_reset();for(const id of ids)policy().lab_ballot_step(id);for(const id of ids)policy().lab_ballot_check(id);
  const winner=policy().lab_ballot_result(ids.length);return winner<0?null:labels[winner];
 }
 function voteLabel(key){
  if(key==='support')return 'Усилить свою команду';
  if(key==='sabotage')return 'Ослабить соперника';
  return get(key)?.title||'Неизвестный выбор';
 }
 function votesSummary(votes){
  if(!Array.isArray(votes)||votes.length===0)return 'Не проводилось';
  const counts=new Map();
  for(const choice of votes){
   const label=voteLabel(choice);
   counts.set(label,(counts.get(label)||0)+1);
  }
  return [...counts].map(([label,count])=>label+' — '+count+' из '+votes.length).join('; ');
 }
 function votesBlock(){
  const votes=trial.votes||[];
  const keys=trial.stage==='strategy'?['support','sabotage']:effects.filter(e=>e.tone===(trial.strategy==='support'?'positive':'negative')).map(e=>e.id);
  return '<div class="team-lab-vote-counts" aria-live="polite">'+
   keys.map(key=>{
    const count=votes.filter(v=>v===key).length;
    const name=key==='support'?'Усилить себя':key==='sabotage'?'Ослабить соперника':get(key)?.title||key;
    return '<div><span>'+html(name)+'</span><b>'+count+'/'+voterCount()+'</b><span class="team-lab-vote-track"><i style="width:'+(count/voterCount()*100)+'%"></i></span></div>';
   }).join('')+'</div>';
 }
 function display(){
  const panel=byId('teamLabBonusDemo');if(!panel||!trial)return;
  const winner=trial.winner===0?'Преподаватель':'Случайная команда';
  const rival=trial.winner===0?'Случайная команда':'Преподаватель';
  const n=voterCount();
  const who=trial.winner===0?'Одно нажатие — все '+n+' голосов за ваш выбор.':'Система независимо генерирует '+n+' голосов. При отсутствии большинства эффект не применяется.';
  const head='<div class="team-lab-demo-header"><span class="team-lab-demo-stage">ШАГ '+
   (trial.stage==='strategy'?'1/3':trial.stage==='option'?'2/3':'3/3')+
   ' · '+html(winner)+'</span><button type="button" data-bonus-reset>↻ Новое голосование</button></div>'+
   '<div class="team-lab-demo-roster"><span>Преподаватель: <b>'+trial.members[0]+'</b></span><span>Соперники: <b>'+trial.members[1]+'</b></span><span>Для большинства: <b>'+majority()+' из '+n+'</b></span></div><p class="team-lab-demo-detail">'+html(who)+'</p>';
  if(trial.stage==='strategy'){
   panel.innerHTML=head+'<h4>Команда-победитель выбирает стратегию</h4><div class="team-lab-demo-options">'+
   '<button type="button" data-demo-strategy="support"><strong>Усилить себя</strong><small>Зелёный маршрут · получить очки</small></button>'+
   '<button type="button" data-demo-strategy="sabotage"><strong>Ослабить соперника</strong><small>Красный манёвр · ограничить соперника</small></button></div>'+votesBlock();
  }else if(trial.stage==='option'){
   const arr=effects.filter(e=>e.tone===(trial.strategy==='support'?'positive':'negative'));
   panel.innerHTML=head+'<h4>Большинство определило маршрут: '+(trial.strategy==='support'?'усиление':'штраф')+'</h4>'+
    '<p class="team-lab-demo-detail">Голоса за стратегию «'+(trial.strategy==='support'?'усилить себя':'ослабить соперника')+'»: '+trial.strategyVotes.filter(v=>v===trial.strategy).length+'/'+n+'. Теперь выбирается конкретный эффект; требуется минимум '+majority()+' из '+n+'.</p>'+
    '<div class="team-lab-demo-options">'+arr.map(e=>'<button type="button" data-demo-option="'+e.id+'"><strong>'+
       html(e.title)+' · '+html(e.value)+'</strong><small>'+html(e.detail)+'</small></button>').join('')+'</div>'+votesBlock();
  }else{
   const effect=get(trial.effect);
   const target=trial.target===0?'Преподаватель':'Случайная команда';
   const colors=trial.delta>=0?'is-positive':'is-negative';
   panel.innerHTML=head+(effect?
    '<h4>'+html(effect.title)+' · '+html(target)+'</h4>'+
    (trial.effect==='time_fog'||trial.effect==='blind_zone'?'<p class="team-lab-demo-detail">Эффект действует на вопросы; очки не списываются.</p>':'<div class="team-lab-demo-timeline">'+
     '<div><small>ДО</small><b>'+trial.before+'</b></div>'+
     '<span aria-hidden="true">→</span><div><small>ИЗМЕНЕНИЕ</small><b class="'+colors+'">'+(trial.delta>0?'+':'')+trial.delta+'</b></div>'+
     '<span aria-hidden="true">→</span><div><small>ПОСЛЕ</small><b>'+trial.after+'</b></div></div>')+
     '<p class="team-lab-demo-detail">Расчёт: '+html(effect.formula)+'. '+html(effect.detail)+'</p>'+
     '<p class="team-lab-demo-note">В настоящей комнате эффект возникает после двух голосований большинства победившей команды и применяется в следующем обычном раунде с вопросами. Здесь — моментальный локальный расчёт для проверки.</p>'+
     (['time_fog','blind_zone'].includes(trial.effect)?'<p class="team-lab-demo-note">Симуляция показывает правило; применение к живым вопросам и перевод между командами выполняет сервер.</p>':trial.applied?'<div class="team-lab-feedback" role="status">Тестовый счёт изменён на '+(trial.delta>0?'+':'')+trial.delta+(window.QwizTeamLab?.snapshot?.()?'; в журнале зафиксирован эффект.':'.')+'</div>':
       '<button class="team-lab-primary" type="button" data-demo-apply>Применить к тестовому счёту</button>'):
    '<h4>Эффект не получен</h4><p class="team-lab-demo-note">Голоса распределились без строгого большинства. В настоящей игре бонус не начисляется.</p>')+
    '<div class="team-lab-demo-votes-summary" aria-label="Итоги голосований">'+
     '<div><strong>Этап 1 · Стратегия:</strong> '+html(votesSummary(trial.strategyVotes))+'</div>'+
     '<div><strong>Этап 2 · Эффект:</strong> '+html(votesSummary(trial.optionVotes))+'</div>'+
    '</div>';
  }
  panel.hidden=false;
 }
 function effectComplete(id){
  const effect=get(id);
  if(!effect){trial={...trial,stage:'result',effect:null,strategyVotes:trial.strategyVotes||[],optionVotes:trial.votes||[]};display();return}
  const recipient=policy().lab_recipient(kind(id),trial.winner);
  const before=policy().lab_norm(Number(scores()[recipient])||0);
  const change=value(id,before,trial.members[recipient]);
  trial={...trial,stage:'result',effect:id,target:recipient,before,delta:change,after:before+change,
   optionVotes:trial.votes.slice(),applied:false};
  display();
 }
 function selectStrategy(strategy){
  if(!policy().lab_select(phase(trial),0,Number(strategy==='support'),trial?.winner??-1,-1,0))return;
  trial.votes=trial.winner===0?Array(voterCount()).fill(strategy):
   Array.from({length:voterCount()},()=>rand(2)===0?'support':'sabotage');
  const picked=winningChoice(trial.votes);
  trial.strategyVotes=trial.votes.slice();
  if(!picked){trial.stage='result';trial.effect=null;trial.optionVotes=[];display();return}
  trial.strategy=picked;trial.stage='option';trial.votes=[];display();
 }
 function selectOption(choice){
  if(!policy().lab_select(phase(trial),1,Number(trial?.strategy==='support'),trial?.winner??-1,kind(choice),0))return;
  const opts=effects.filter(x=>x.tone===(trial.strategy==='support'?'positive':'negative')).map(x=>x.id);
  trial.votes=trial.winner===0?Array(voterCount()).fill(choice):
   Array.from({length:voterCount()},()=>opts[rand(opts.length)]);
  effectComplete(winningChoice(trial.votes));
 }
 function restart(){
  const winner=Number(byId('teamLabBonusWinner')?.value||0);
  const liveMembers=window.QwizTeamLab?.snapshot?.()?.members;
  const members=Array.isArray(liveMembers)&&liveMembers.length===2?liveMembers.slice():[randomMembers(),randomMembers()];
  trial={stage:'strategy',winner:winner===1?1:0,members,strategy:null,strategyVotes:[],optionVotes:[],votes:[],effect:null,applied:false};
  byId('teamLabBonusFeedback').textContent=window.QwizTeamLab?.snapshot?.()?'Используется счёт запущенной симуляции. Эффект применяется только после подтверждения.':'Отдельный локальный счёт: преподаватель '+quickScores[0]+' · соперники '+quickScores[1]+'. Сборка не требуется.';
  display();
 }
 function reset(){trial=null;quickScores=[0,0];const panel=byId('teamLabBonusDemo');if(panel){panel.hidden=true;panel.replaceChildren()}const msg=byId('teamLabBonusFeedback');if(msg)msg.textContent='';}
 function init(){
  if(initialised||!byId('teamLabBonusExplorer'))return;
  initialised=true;
  const cardHtml=e=>'<article class="team-lab-catalog-card '+(e.tone==='positive'?'is-positive':'is-negative')+'">'+
    '<div class="team-lab-catalog-title"><strong>'+html(e.title)+'</strong><b>'+html(e.value)+'</b></div>'+
    '<p>'+html(e.detail)+'</p></article>';
  byId('teamLabBonusPositive').innerHTML=effects.filter(e=>e.tone==='positive').map(cardHtml).join('');
  byId('teamLabBonusNegative').innerHTML=effects.filter(e=>e.tone==='negative').map(cardHtml).join('');
  const root=byId('teamLabQuickVote');
  root.addEventListener('click',event=>{
   const button=event.target.closest('button');if(!button)return;
   if(button.hasAttribute('data-bonus-start')||button.hasAttribute('data-bonus-reset'))restart();
   else if(button.hasAttribute('data-demo-strategy'))selectStrategy(button.dataset.demoStrategy);
   else if(button.hasAttribute('data-demo-option'))selectOption(button.dataset.demoOption);
   else if(button.hasAttribute('data-demo-apply')&&policy().lab_select(phase(trial),2,0,0,kind(trial?.effect),Number(Boolean(trial?.applied)))){
    const lab=window.QwizTeamLab;
    if(lab?.snapshot?.()&&lab?.applyDemoEffect){
     const result=lab.applyDemoEffect({key:trial.effect,target:trial.target,delta:trial.delta,source:'catalogue',expected:trial.before});
     if(result?.ok){
      trial.applied=true;trial.before=result.before;trial.delta=result.delta;trial.after=result.after;
     }else{byId('teamLabBonusFeedback').textContent=result?.message||'Сначала запустите тест команды.'}
    }else{
     const before=quickScores[trial.target],delta=value(trial.effect,before,trial.members[trial.target]);
     const key=kind(trial.effect),other=quickScores[1-trial.target];
     quickScores[trial.target]=policy().lab_apply(key,before,delta,other,0);
     quickScores[1-trial.target]=policy().lab_apply(key,before,delta,other,1);
     trial.applied=true;trial.before=before;trial.delta=delta;trial.after=quickScores[trial.target];
     byId('teamLabBonusFeedback').textContent='Отдельный локальный счёт: преподаватель '+quickScores[0]+' · соперники '+quickScores[1]+'. Сборка не требуется.';
    }
    display();
   }
  });
  byId('teamLabBonusWinner').addEventListener('change',()=>{
   if(trial&&!byId('teamLabQuickVote').hidden)restart();
  });
 }
 document.addEventListener('DOMContentLoaded',init);
 return Object.freeze({effects,calc:value,init,start:restart,reset});
})();