'use strict';
// КВИЗ-ПРИЗ 3 — no dependency on old app.js and no client-side answer checking.
const URL_SUPABASE='https://example.invalid';
const KEY_SUPABASE='UNCONFIGURED_PUBLIC_BACKEND';
const livePlayerKernel=(()=>{try{return new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob('AGFzbQEAAAABHgRgCH9/f39/f39/AX9gA39/fwF/YAJ/fwF/YAABfwMHBgABAgMCAAUEAQEBAQdqBwZtZW1vcnkCAA5wbGF5ZXJfYWxsb3dlZAAADXBsYXllcl9iYWxsb3QAAQtwbGF5ZXJfa2luZAACD3BsYXllcl9raW5kX2J1ZgADDXBsYXllcl9sZWdhY3kABAxwbGF5ZXJfbG9iYnkABQrtCgYmACAAQQBHIAFBAEdxIAJBAEdxIANBAEdxIAUgBHIgBnIgB3JFcQsRACAAQQBHIAJBAEdxIAFFcQuRCAEDf0EAIQICQAJAIABBEE0NAEEBIQNBACEADAELQYDAgIAAIQMCQAJAAkACQAJAIABBfGoOBQIEAAEDBQtBACECQQYhAEEALQCAwICAAEHzAEcNBEEALQCBwICAAEH/AXFB6QBHDQRBAC0AgsCAgABB/wFxQe4ARw0EQQAtAIPAgIAAQf8BcUHnAEcNBEEALQCEwICAAEH/AXFB7ABHDQRBAC0AhcCAgABB5QBGIQIMBAtBACECQQchAEEALQCAwICAAEHiAEcNA0EALQCBwICAAEH/AXFB7wBHDQNBAC0AgsCAgABB/wFxQe8ARw0DQQAtAIPAgIAAQf8BcUHsAEcNA0EALQCEwICAAEH/AXFB5QBHDQNBAC0AhcCAgABB/wFxQeEARw0DQQAtAIbAgIAAQe4ARiECDAMLQQAhAkEEIQBBAC0AgMCAgABB5gBHDQJBAC0AgcCAgABB/wFxQewARw0CQQAtAILAgIAAQf8BcUHhAEcNAkEALQCDwICAAEHnAEYhAgwCC0EAIQJBCCEAQQAtAIDAgIAAQfAARw0BQQAtAIHAgIAAQf8BcUHvAEcNAUEALQCCwICAAEH/AXFB8gBHDQFBAC0Ag8CAgABB/wFxQfQARw0BQQAtAITAgIAAQf8BcUHyAEcNAUEALQCFwICAAEH/AXFB4QBHDQFBAC0AhsCAgABB/wFxQekARw0BQQAtAIfAgIAAQfQARiECDAELQQAhAkEFIQBBAC0AgMCAgABB6QBHDQBBAC0AgcCAgABB/wFxQe0ARw0AQQAtAILAgIAAQf8BcUHhAEcNAEEALQCDwICAAEH/AXFB5wBHDQBBAC0AhMCAgABB5QBGIQILQQYhBAJAIAENAEEFIQQCQAJAAkACQCAAQXtqDgQABAMBBAsCQAJAAkAgAy0AAEGTf2oOAwAGAQYLIAMtAAEiAEHhAEYNASAAQfUARw0FIAMtAAJB7ABHDQUgAy0AA0H0AEcNBUEBQQUgAy0ABEHpAEYbIQQMBQsgAy0AAUHyAEcNBCADLQACQeQARw0EIAMtAANB5QBHDQQgAy0ABEHyAEYNAgwECyADLQACQfQARw0DIAMtAANB4wBHDQNBAkEFIAMtAARB6ABGGyEEDAMLIAMtAABB8wBHDQIgAy0AAUHlAEcNAiADLQACQfEARw0CIAMtAANB9QBHDQIgAy0ABEHlAEcNAiADLQAFQe4ARw0CIAMtAAZB4wBHDQIgAy0AB0HlAEcNAgtBAyEEDAELIAMtAABB6ABHDQAgAy0AAUHvAEcNACADLQACQfQARw0AIAMtAANB8wBHDQAgAy0ABEHwAEcNACADLQAFQe8ARw0AQQRBBSADLQAGQfQARhshBAsgBEEQQQAgAhtyCwgAQYDAgIAACwsAIABBBHYgAUVxC4kCAQN/IABBAUYiCCAAQQNGIglzIAJFcSEKAkACQAJAIAENAAJAIAkNACAAQQFGDQIMAwtBBEEAIAIbIApyIQoMAQsCQAJAIAgNACAAQQNGDQFBAEECIAMbQQAgAEECRhsgCnIhCgwDCyAKQQJyIQoMAQtBBkECIAIbIApyIQoLIApBAEEIIAIbciEKCyAKQeAAQcAAIAQbQQBBECADG0EAIABBAkYiARtyQQAgARtyQYABQQAgAyACchtyIQoCQCAAQQJHDQACQCADRQ0AIApBgAJBACAFG0EAIAQbciEKDAELQQBBgARBACAGGyAEG0GACEEAIAQbciAKciEKCyAKQYAQQQAgBxtyCw=='),c=>c.charCodeAt(0))),{}).exports}catch{return null}})();
const liveKindBuf=livePlayerKernel?new Uint8Array(livePlayerKernel.memory.buffer,livePlayerKernel.player_kind_buf(),16):null;
function liveKind(kind,assembly){const k=typeof kind==='string'?kind:'',n=k.length;if(n<=16)for(let i=0;i<n;i++){const c=k.charCodeAt(i);liveKindBuf[i]=c<128?c:255;}return livePlayerKernel.player_kind(Math.min(n,17),+!!assembly);}
function liveLobby(s,team){const lb=s.team_lobby;return livePlayerKernel.player_lobby(lb?.mode==='random'?1:lb?.mode==='captain'?2:lb?.mode==='election'?3:0,+(s.phase==='lobby'),+!!lb?.confirmed,+!!lb?.captains_ready,+!!lb?.my_captain,+!!team,+!!lb?.can_claim,+!!lb?.can_vote);}
function liveAnswerOK(s,hasQuestion){return !!livePlayerKernel.player_allowed(+(ctx.mode==='game'),+!!s,+!!hasQuestion,+(s?.phase==='question'),+!!s?.paused,+!!s?.has_answer,+(s?.eligible===false),+!!ctx.answerPending);}
const $=id=>document.getElementById(id);
const q=(selector,root=document)=>root.querySelector(selector);
const qa=(selector,root=document)=>[...root.querySelectorAll(selector)];
const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
// Canonical names for legacy saved arcade cards and all player intro screens.
const ARCADE_VISIBLE_NAMES={tug:'Тап-баттл',blitz:'Русская рулетка',captain:'Дуэль капитанов',sequence_memory:'Секретный код'};
const playerArcadeActivity=a=>{const mode=a?.settings?.arcade_mode||a?.settings?.queued_settings?.arcade_mode;return mode&&ARCADE_VISIBLE_NAMES[mode]?{...a,title:ARCADE_VISIBLE_NAMES[mode],icon:mode==='blitz'?'arcade_roulette':a.icon}:a};
const cardPreview=window.parent!==window&&new URLSearchParams(location.search).get('card-preview')==='1';
const storage={get(k){if(cardPreview)return null;try{return sessionStorage.getItem('qwiz-pages:dimkazantsev:qwiz-priz-rust:org2:'+k)}catch{return null}},set(k,v){if(cardPreview)return;try{sessionStorage.setItem('qwiz-pages:dimkazantsev:qwiz-priz-rust:org2:'+k,v)}catch{}},del(k){if(cardPreview)return;try{sessionStorage.removeItem('qwiz-pages:dimkazantsev:qwiz-priz-rust:org2:'+k)}catch{}}};
const ctx={client:null,role:'player',roomCode:null,room:null,quizzes:[],channel:null,refreshing:false,lastRefresh:0,releaseAttemptAt:0,refreshTimer:null,clock:null,mode:'home',visibleTab:'library',clockOffset:0,gameCue:'',get answerPending(){return ownsAnswerClaim(this.answerClaim)}};
function text(id,value){const el=$(id),next=value==null?'':String(value);if(el&&el.textContent!==next)el.textContent=next}
const noticeTimers=new Map();
function notice(id,value,type=''){
 const el=$(id);if(!el)return;
 // There must be NO pending/sent/accepted notification above the choices.
 // The single persistent footer inside #gameContent is the only receipt.
 const suppress=id==='gameNotice'&&/^(?:отправляем(?:ся)?\s+ответ|отправка\s+ответа|ответ\s+(?:записан|сохран[её]н|принят))/iu.test(String(value||'').trim());
 el.textContent=suppress?'':(value||'');
 el.classList.toggle('error',!suppress&&type==='error');
 el.classList.toggle('success',!suppress&&type==='success');
 if(noticeTimers.has(id))clearTimeout(noticeTimers.get(id));
 noticeTimers.delete(id);
 if(type==='error'&&el.textContent.trim()&&id==='gameNotice'){
  const displayed=el.textContent;
  noticeTimers.set(id,setTimeout(()=>{if(el.textContent===displayed){el.textContent='';el.classList.remove('error','success');}noticeTimers.delete(id);},3800));
 }
}
function showScreen(name){if(name!=='game')QwizStage.cancelAssemblyDrag?.($('gameContent'));ctx.mode=name;for(const id of ['home','studio','game'])$(id+'View').hidden=id!==name;window.scrollTo({top:0,behavior:'auto'})}
function setRole(role){ctx.role=role;storage.set('entry-role',role);for(const [name,id] of [['player','rolePlayer'],['host','roleHost']]){$(id).setAttribute('aria-selected',String(role===name));$(id).tabIndex=role===name?0:-1}$('playerEntry').hidden=role!=='player';$('hostEntry').hidden=role!=='host'}
function teacherSession(session){
 ctx.teacherSession=session||null;
 $('hostSession').hidden=!session;$('loginForm').hidden=!!session;
 text('hostSessionEmail',session?.user?.email||'Аккаунт преподавателя');
 text('hostEntryDescription',session?'Авторизация сохранена. Выберите, когда открыть кабинет.':'Войдите, чтобы подготовить и провести квиз.');
}
// This marker is only a hint. Supabase must still confirm the same device's
// existing player membership before we show the game. Never call join on resume.
const playerRoomKey='qwiz-pages:dimkazantsev:qwiz-priz-rust:org2:player-room';
const entryK=(()=>{try{return new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob('AGFzbQEAAAABHwRgAn9/AX9gBH9/f38Bf2AFf39/f38Bf2ADf39/AX8DCwoAAAECAAADAQMBBQQBAQEBB3gLBm1lbW9yeQIACmVuX2NyZWF0ZWQAAAZlbl9lcnIAAQllbl9mb3JnZXQAAgdlbl9ob21lAAMFZW5faWQABAhlbl9pbnB1dAAFCWVuX21hcmtlcgAGCGVuX25hbWVkAAcKZW5fc2Vzc2lvbgAICGVuX3N0b3JlAAkKzQEKCwAgAEEARyABRXELCgAgASAAckEARwsXACAARSABQQBHcSACQQBHIANBAEdxcQsdAEEHQQMgAxtBASAEG0EAIAIbQQAgARtBACAAGwsRACAAQQBHIAFBf2pBgAFJcQsWAEECQQAgAUGbf2pBnX9JG0EBIAAbCxMAIABBAEcgAUEARyACQQBHcXELFAAgAiABckEARyAAQQBHcSADRXELEwBBA0EBQQJBASACGyABGyAAGwsYAEEAQQFBAiADG0ECIAIbIAEbQQAgABsL'),c=>c.charCodeAt(0))),{}).exports}catch{return null}})();
const returnK=(()=>{try{return new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob('AGFzbQEAAAABKQVgAn9/AX9gBH9/f38Bf2ADf39/AX9gBn9/f39/fwF/YAV/f39/fwF/AwwLAAECAwQEAgQDBAMFBAEBAQEHuQEMBm1lbW9yeQIAD3JldHVybl9jb25mbGljdAAAC3JldHVybl9oaW50AAEOcmV0dXJuX2lzb2xhdGUAAgpyZXR1cm5fbm93AAMNcmV0dXJuX3BhcmtlZAAED3JldHVybl9wb3NzaWJsZQAFDnJldHVybl9wcmltYXJ5AAYMcmV0dXJuX3JldHJ5AAcMcmV0dXJuX3JvdXRlAAgMcmV0dXJuX3NhdmVkAAkOcmV0dXJuX3dpdG5lc3MACgr6AgsLACAAQQBHIAFFcQsjAAJAIAANAEEBDwtBACEAAkAgAUUNACACDQAgA0UhAAsgAAsNACABIAByIAJyQQBHCzMBAX9BACEGAkAgAEUNACABRQ0AIAJFDQACQCADDQBBASEGDAELIAQNACAFQQBHDwsgBgsfACAAQQBHIAFBAEdxIAJBAEdxIANBAEcgBEEAR3FxCxgAIAFBAEcgAiAAckVxIANBAEcgBEVxcQsRACABQQBHIABBAEdxIAJFcQslAAJAIAANAEEADwsCQCABIAJJDQBBAQ8LQQJBAyAEG0ECIAMbCzYBAX9BACEGAkACQCAADQAgAUUNAUEBIQYgAkUNACADRQ0BIAUgBHINAQsgBg8LQQJBAyACGwssAQF/QQAhBQJAIABFDQAgAQ0AAkAgAg0AQQJBACAEGw8LIANBAEchBQsgBQsxAQF/QQEhBgJAAkAgAEUNACACIAFyIANyRQ0AIAUNAUEAIQYLIAYPCyAEIANyQQBHCw=='),c=>c.charCodeAt(0))),{}).exports}catch{return null}})();
const validRoomCode=code=>/^[A-F0-9]{8}$/.test(code||'');
function storedPlayerRoom(){
 if(cardPreview)return null;
 try{
  const saved=JSON.parse(localStorage.getItem(playerRoomKey));
  return (entryK?entryK.en_marker(+(typeof saved?.user==='string'),+!!saved?.user,+validRoomCode(saved?.code)):(typeof saved?.user==='string'&&!!saved.user&&validRoomCode(saved.code)))?saved:null;
 }catch{return null;}
}
function savedPlayerRoom(session){
 if(!session?.user?.id||cardPreview)return null;
 const saved=storedPlayerRoom();
 if(returnK){const legacy=saved?null:storage.get('room');const choice=returnK.return_saved(+!!session.user.id,+!!cardPreview,+!!saved,+(saved?.user===session.user.id),+validRoomCode(legacy));return choice===1?saved.code:choice===2?legacy:null;}
 if(saved)return saved.user===session.user.id?saved.code:null;
 const legacy=storage.get('room');
 return validRoomCode(legacy)?legacy:null;
}
let parkedPlayerRoom=null,playerRoomWitness=null;
const observedId=id=>(entryK?entryK.en_id(+(typeof id==='string'),typeof id==='string'?id.length:0):(typeof id==='string'&&id.length>0&&id.length<=128))?id:null;
function rememberPlayerRoom(code,session,{roomId=null,playerId=null}={}){
 roomId=observedId(roomId);playerId=observedId(playerId);
 const marker=entryK?entryK.en_store(+!!session?.user?.id,+!!cardPreview,+!!roomId,+!!playerId):0;
 if(entryK?marker===0:(!session?.user?.id||cardPreview))return;
 parkedPlayerRoom=null;
 ctx.playerRoomUser=session.user.id;
 playerRoomWitness={code,user:session.user.id,roomId,playerId};
 storage.set('room',code);
 try{localStorage.setItem(playerRoomKey,JSON.stringify({...playerRoomWitness,...((entryK?marker===2:!roomId||!playerId)?{pending:true}:{})}));}catch{}
}
function forgetPlayerRoom(code,user=ctx.playerRoomUser){
 if(cardPreview||!code)return;
 if(storage.get('room')===code)storage.del('room');
 try{
  const saved=JSON.parse(localStorage.getItem(playerRoomKey));
  if(entryK?entryK.en_forget(+!!cardPreview,+!!code,+(saved?.code===code),+(saved?.user===user)):(saved?.code===code&&saved.user===user))localStorage.removeItem(playerRoomKey);
 }catch{}
}
function consumePlayerInvite(code){
 const url=new URL(location.href);
 if(url.searchParams.get('room')?.toUpperCase()!==code)return;
 for(const key of ['room','team','via'])url.searchParams.delete(key);
 history.replaceState(history.state,'',url);
 $('teamInvitationNotice').hidden=true;
}
function resumeOffer(){const code=parkedPlayerRoom?.code||(playerRoomWitness?.roomId&&playerRoomWitness?.playerId&&ctx.roomCode);$('resumeGame').hidden=!code;text('resumeCode',code);}
async function resumeGame(){
 if(!ctx.roomCode&&parkedPlayerRoom){
  const place=parkedPlayerRoom,saved=storedPlayerRoom();
  if(returnK?!returnK.return_parked(+(ctx.client===place.client),+(saved?.user===place.user),+(saved?.code===place.code),+(saved?.roomId===place.roomId),+(saved?.playerId===place.playerId)):(ctx.client!==place.client||saved?.user!==place.user||saved.code!==place.code||saved.roomId!==place.roomId||saved.playerId!==place.playerId)){parkedPlayerRoom=null;resumeOffer();return;}
  ctx.roomCode=place.code;ctx.playerRoomUser=place.user;playerRoomWitness=place;
 }
 if(!ctx.roomCode||!ctx.playerRoomUser)return;
 ctx.resumePlayer=true;
 const button=$('resumeGameButton');busy(button,true);
 try{await refreshRoom(false,{queueIfChecking:false})}
 finally{busy(button,false)}
}
function tab(name){ctx.visibleTab=name;for(const id of ['library','room','results'])$(id+'Tab').hidden=id!==name;for(const el of qa('[data-tab]'))el.setAttribute('aria-current',name===el.dataset.tab?'page':'false');text('studioHeading',({library:'Библиотека',room:'Провести игру',results:'Результаты'})[name]);text('studioDescription',({library:'Все наборы вопросов в одном месте.',room:'Комната, команды и управление раундами.',results:'Командный рейтинг и результаты.'})[name]);if(name==='results')renderResults();if(name==='room')renderRoom()}
function busy(button,active){if(!button)return;button.disabled=active;button.setAttribute('aria-busy',String(active))}
async function rpc(name,params={}){if(!ctx.client)throw Error('Нет соединения с игрой. Проверьте подключение к интернету.');const {data,error}=await ctx.client.rpc(name,params);if(error)throw Error(error.message||'Ошибка запроса');return data}
// A stalled PostgREST call must never block all subsequent room updates.
// Supabase's PostgrestBuilder supports abortSignal; Promise mocks in tests do not.
const accessK=(()=>{try{return new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob('AGFzbQEAAAABHwVgAn9/AX9gBH9/f38Bf2AAAX9gAX8Bf2ADf39/AX8DCgkAAAECAwQAAAQFBAEBAQEGCAF/AUGAwAALB3gJBm1lbW9yeQIACmFjX2NsZWFudXAAAQphY19jdXJyZW50AAIMYWNfZXJyb3JfYnVmAAMKYWNfZmFpbHVyZQAEC2FjX3NuYXBzaG90AAUKb3duZXJfZXhpdAAGDW93bmVyX3BlbmRpbmcABwpvd25lcl9zdGVwAAgK5AQJyQIBB38gACgCBCECIAAoAgAhAyAALwEIIQRBysCAgAAhAAJAAkADQEEAIQUCQAJAAkAgBEH//wNxDQAgAyACRg0EAkAgAywAACIEQX9MDQAgA0EBaiEDIARB/wFxIQQMAQsgAy0AAUE/cSEGIARBH3EhBwJAIARBX0sNACAHQQZ0IAZyIQQgA0ECaiEDDAELIAZBBnQgAy0AAkE/cXIhBgJAAkAgBEFwTw0AIAYgB0EMdHIhBCADQQNqIQMMAQsgBkEGdCADLQADQT9xciAHQRJ0QYCA8ABxciEEIANBBGohAwsgBEH//wNLDQELQQAhBgwBCyAEQf8HcUGAuH9yIQYgBEEKdkHA/wBqQYCwf3IhBAsgACABRg0CIARB//8DcSEHIAAvAQAhCCAAQQJqIQAgBiEEIAcgCEYNAAwCCwsgACABRiEFCyAFCw4AQQBBA0EBIAEbIAAbCxcAIABBAEcgAUEAR3EgAkEARyADRXFxCwgAQcrAgIAAC5gBAQJ/I4CAgIAAQRBrIgEkgICAgABBACECAkAgAEEwSw0AIAFBADsBDCABQaLAgIAANgIIIAFBgMCAgAA2AgRBASECIAFBBGogAEEBdEHKwICAAGoiABCAgICAAA0AIAFBADsBDCABQcnAgIAANgIIIAFBosCAgAA2AgQgAUEEaiAAEICAgIAAIQILIAFBEGokgICAgAAgAgsTAEEAQQJBASACG0EBIAEbIAAbCw4AQQFBAiABG0EAIAAbCwsAIABFIAFBAEdyCx4AAkAgAUUNAEEADwsCQCAADQBBAQ8LQQNBAiACGwsLUQEAQYDAAAtJ0JrQvtC80L3QsNGC0LAg0L3QtSDQvdCw0LnQtNC10L3QsNCd0LXRgiDQtNC+0YHRgtGD0L/QsCDQuiDQutC+0LzQvdCw0YLQtQ=='),c=>c.charCodeAt(0))),{}).exports}catch{return null}})();
const roomErrBuf=accessK?new Uint16Array(accessK.memory.buffer,accessK.ac_error_buf(),48):null;
function exactRoomError(message){const n=message.length;if(n<=48)for(let i=0;i<n;i++)roomErrBuf[i]=message.charCodeAt(i);return !!accessK.ac_failure(Math.min(n,49));}
async function fetchRoomSnapshot(code,timeoutMs=10000){
 if(!ctx.client)throw Error('Нет соединения с игрой.');
 const controller=new AbortController();
 ctx.roomSnapshotController=controller;
 let timer=null,onAbort;
 const client=ctx.client,epoch=ctx.connectionEpoch;
 const current=()=>accessK?!!accessK.ac_current(+(ctx.client===client),+(ctx.connectionEpoch===epoch),+(code===ctx.roomCode),+!!controller.signal.aborted):ctx.client===client&&ctx.connectionEpoch===epoch&&code===ctx.roomCode&&!controller.signal.aborted;
 const call=(method,args,signal=controller.signal)=>{const request=client.rpc(method,args);return typeof request?.abortSignal==='function'?request.abortSignal(signal):request;};
 try{
  const pending=globalThis.QwizRoomRead
   ?(ctx.roomReader??=globalThis.QwizRoomRead.create({read:'qwiz_party_state_read',legacy:'qwiz_party_state'}))({
    rpc:call,code,previous:ctx.room,current,signal:controller.signal,
    defer:delay=>{if(current())scheduleRefresh(delay);}
   })
   :call('qwiz_party_state',{p_code:code});
  const cancelled=new Promise((_,reject)=>{
   onAbort=()=>reject(Error('Чтение предыдущего подключения отменено.'));
   if(controller.signal.aborted){onAbort();return;}
   controller.signal.addEventListener('abort',onAbort,{once:true});
   timer=setTimeout(()=>{
    reject(Error('Сервер игры не ответил за 10 секунд. Пробуем восстановить соединение.'));
    controller.abort();
   },timeoutMs);
  });
  const result=await Promise.race([pending,cancelled]);const validation=accessK?accessK.ac_snapshot(+!!result?.error,+!!result?.data,+(result?.data?.code===code)):0;
  if(accessK?validation===0:result?.error){
   const error=Error(result.error.message||'Ошибка получения состояния комнаты');
   // Domain errors from the room RPC, not transport errors or expired tokens.
   error.playerRoomUnavailable=accessK?exactRoomError(error.message):['Комната не найдена','Нет доступа к комнате'].includes(error.message);
   throw error;
  }
  if(accessK?validation!==2:(!result?.data||result.data.code!==code))throw Error('Не удалось подтвердить состояние выбранной комнаты');
  return result.data;
 }finally{
  if(timer!==null)clearTimeout(timer);
  if(onAbort)controller.signal.removeEventListener('abort',onAbort);
  if(ctx.roomSnapshotController===controller)ctx.roomSnapshotController=null;
 }
}
async function sendAnswerOnce(name,params,claim){
 const controller=claim.controller;
 const query=claim.client.rpc(name,params);
 const request=typeof query?.abortSignal==='function'?query.abortSignal(controller.signal):query;
 let timer,onAbort;
 try{
  const res=await Promise.race([request,new Promise((_,reject)=>{
   onAbort=()=>queueMicrotask(()=>reject(Error('Отправка завершена для предыдущего вопроса.')));
   controller.signal.addEventListener('abort',onAbort,{once:true});
   timer=setTimeout(()=>{controller.abort();reject(Error('Подтверждение ответа задерживается. Проверяем сервер…'));},9000);
  })]);
  if(res?.error)throw Error(res.error.message||'Не удалось подтвердить ответ');
  return res?.data;
 }finally{clearTimeout(timer);controller.signal.removeEventListener('abort',onAbort);}
}
// Player RPCs must never carry the owner's teacher JWT. Keep old anonymous
// memberships on their original identity; use a separate persisted session
// whenever the default auth storage belongs to a signed-in teacher.
const PLAYER_AUTH_KEY="qwiz-pages:dimkazantsev:qwiz-priz-rust:player-auth-hint-v1";
const namedSession=s=>entryK?!!entryK.en_named(+!!s?.user,+(s?.user?.is_anonymous===false),+!!s?.user?.email,+(s?.user?.is_anonymous===true)):!!s?.user&&(s.user.is_anonymous===false||!!s.user.email)&&s.user.is_anonymous!==true;
function hasIsolatedPlayer(){try{return !!localStorage.getItem(PLAYER_AUTH_KEY)}catch{return false}}
async function authSession(client){const {data,error}=await client.auth.getSession();if(error)throw Error(error.message);return data?.session||null}
async function selectPlayerClient(primary,create=false,readSession=authSession){
 const named=namedSession(primary);const isolated=returnK?!!returnK.return_isolate(+!!named,+!!(!named&&hasIsolatedPlayer()),+!!ctx.isolatedPlayerClient):(named||hasIsolatedPlayer()||!!ctx.isolatedPlayerClient);
 const client=isolated?(ctx.isolatedPlayerClient??=window.supabase.createClient(URL_SUPABASE,KEY_SUPABASE,{auth:{storageKey:PLAYER_AUTH_KEY}})):ctx.teacherClient;
 let session=isolated?await readSession(client):primary;
 const after=entryK?entryK.en_session(+!!namedSession(session),+!!session,+!!create):0;
 if(entryK?after===3:namedSession(session))throw Error('Не удалось отделить сессию участника. Войдите повторно.');
 if(entryK?after===2:!session&&create){
  const r=await client.auth.signInAnonymously();
  if(r.error){
   const error=Error(r.error.message);
   if(entryK?entryK.en_err(+(r.error.status===429),+(r.error.code==='over_request_rate_limit')):(r.error.status===429||r.error.code==='over_request_rate_limit'))error.authRateLimited=true;
   throw error;
  }
  session=r.data.session;if(entryK?!entryK.en_created(+!!session,+!!namedSession(session)):(!session||namedSession(session)))throw Error('Не удалось создать сессию участника.');
 }
 return {client,session};
}
function usePlayerClient(client){if(ctx.client!==client){clearAnswerClaim();ctx.answerAck=null;ctx.pickedAnswer=null;if(ctx.channel){(globalThis.QwizRoomEvents?QwizRoomEvents.remove(ctx.client,ctx.channel):ctx.client?.removeChannel(ctx.channel));ctx.channel=null}ctx.connectionEpoch=(ctx.connectionEpoch||0)+1;ctx.roomSnapshotController?.abort();ctx.roomReader=null;ctx.client=client}}
async function ensureAuth(){const primary=await authSession(ctx.teacherClient);const {client,session}=await selectPlayerClient(primary,true);usePlayerClient(client);return session}
const ackK=(()=>{try{return new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob('AGFzbQEAAAABRwdgB39/f39/f38Bf2AFf39/f38Bf2AGf39/f39/AX9gBn9/f39/fAF/YAd/f39/f3x8AXxgAn9/AX9gCX9/f39/f39/fwF/AwoJAAECAwAEBQYCBQQBAQEBB5QBCgZtZW1vcnkCAAthY2tfY29udHJvbAAADGFja19kZWFkbGluZQABEmFja19kZWFkbGluZV9zdGlsbAACDWFja19sYXRlX3JlYWQAAwphY2tfbG9ja2VkAAQOYWNrX3JlYWRfZGVsYXkABQxhY2tfcmVzcG9uc2UABglhY2tfc2NvcGUABwxhY2tfc25hcHNob3QACAqhAwkrAAJAAkAgAA0AIAFFDQEgAyACciAEckUNAQtBAQ8LQQJBACAGG0EAIAUbCxoAIARBAEcgAEEARyABQQBHcSADIAJyRXFxCx0AIAVBAEcgAEEARyABQQBHcSADIAJyIARyRXFxCyQAIAVEAAAAAACIo0BkIABBAEcgAUEAR3EgAyACciAEckVxcQspAAJAIAEgAHIgAnIgA3IgBHJFDQBBAQ8LAkAgBUUNAEEADwsgBkEARwtfAEQAAAAAAAAAACAGIAWhIAQgA3IbRAAAAAAAAAAAIAIbRAAAAAAAAAAAIAEbRAAAAAAAAAAAIAAbRAAAAAAAAAAAIAVEAAAAAAAAAABmG0QAAAAAAAAAACAFIAZjGwsOAEECQQEgARtBACAAGws3ACAIQQBHIABBAEcgAUEAR3EgAkEAR3EgA0EAR3EgBEEAR3EgBUEAR3EgBkEAR3EgB0EAR3FxC0QAAkAgAA0AQQAPCwJAAkACQAJAIAFFDQAgAg0BC0EAIQAgAw0BDAILIANFDQEgBUEARyEAC0EGQQAgBBsgAHIPC0ECCw=='),c=>c.charCodeAt(0))),{}).exports}catch{return null}})();
function questionGeneration(room){
 const generation=room?.question_generation;
 return typeof generation==='string'&&/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(generation)?generation:null;
}
function guardedChoice(claim,payload){
 return claim.generation?{...payload,expected_question_index:claim.index,expected_question_generation:claim.generation}:payload;
}
function dataState(room,answerCheck=null){
 if(room?.activity)room={...room,activity:playerArcadeActivity(room.activity)};
 if(room?.server_now)ctx.clockOffset=Date.parse(room.server_now)-Date.now();
 // The answer RPC already returned accepted:true. A slower, pre-commit state
 // snapshot must not make that confirmed answer appear unsent on this phone.
 const ack=ctx.answerAck;
 const flags=globalThis.QwizStage?.roomReconcileFlags?.(ctx.room,room,ack,questionGeneration);
 if(flags===undefined?(room?.phase==='question'&&ctx.room?.phase==='question'&&room.room_id===ctx.room.room_id&&room.index===ctx.room.index&&questionGeneration(room)!==questionGeneration(ctx.room)):(flags&1)){
  ctx.answerAck=null;ctx.pickedAnswer=null;ctx.hotspotPoint=null;ctx.hotspotQuestion=null;ctx.gameRenderKey='';
 }
 if(flags===undefined?(room&&ctx.room&&room.room_id===ctx.room.room_id&&(Number(room.index)<Number(ctx.room.index)||(room.phase==='countdown'&&ctx.room.phase!=='countdown'))):(flags&2)){ctx.answerAck=null;ctx.pickedAnswer=null;ctx.gameRenderKey='';}
 if(ctx.answerAck&&ack?.scope&&!matchesAnswerQuestion(ack.scope,room))ctx.answerAck=null;
 if(ctx.answerAck&&room&&ack){
  if(flags===undefined?(room.room_id===ack.room_id&&room.index===ack.index&&room.phase==='question'):(flags&4))
   room={...room,has_answer:true};
  else
   ctx.answerAck=null;
 }
 const claim=ctx.answerClaim;
 const rc=ackK?ackK.ack_snapshot(+!!claim,+(claim===answerCheck),+!!claim?.checking,+matchesAnswerQuestion(claim,room),+!!room?.has_answer,+(room?.has_answer===false)):0;
 const checked=ackK?!!(rc&1):claim&&claim===answerCheck&&claim.checking&&matchesAnswerQuestion(claim,room)&&room.has_answer===false;
 if(ackK?(rc&2):(claim&&(!matchesAnswerQuestion(claim,room)||room.has_answer))){
  if(ackK?(rc&4):(room?.has_answer&&matchesAnswerQuestion(claim,room)))ctx.answerAck={room_id:claim.room,index:claim.index,scope:answerClaimScope(claim)};
  clearAnswerClaim(claim);
  ctx.gameRenderKey='';
 }
 if(assemblyVerdictKey(room)!==ctx.assemblyVerdictRead?.key)ctx.assemblyVerdictRead=null;
 ctx.room=room;
 if(checked&&ownsAnswerClaim(claim))reopenCheckedAnswer(claim);
 if(!room)return;
 renderQrPanels();connectRoom(room.code);
 if(ctx.mode==='studio'){renderRoom();renderResults()}else if(ctx.mode==='game')renderGame();
}
// Preserve draft inputs across short and long outages. Only the server can
// confirm that the current answer window is still open after reconnection.
const connectionControls='#gameContent [data-answer],#gameContent [data-submit-rich],#gameContent [data-multi],#gameContent .rich-match,#gameContent .rich-order,#gameContent #richTextAnswer,#gameContent #richSpot';
const syncK=(()=>{try{return new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob('AGFzbQEAAAABRAdgDH9/f39/f39/f39/fwF/YAZ/f39/fHwBf2AFf39/f38Bf2ABfAF8YAh/f39/f39/fwF/YAN/f38Bf2AEf39/fwF/AwoJAAECAwQFAgYGBQQBAQEBB4wBCgZtZW1vcnkCAA5zeW5jX2R1cGxpY2F0ZQAACnN5bmNfZXZlbnQAAQtzeW5jX2hlYWx0aAACD3N5bmNfbmV4dF9kZWxheQADCnN5bmNfcGxhY2UABAtzeW5jX3JlcGVhdAAFDHN5bmNfcmVxdWVzdAAGC3N5bmNfcmV0dXJuAAcJc3luY193YWtlAAgK3wMJRQAgC0UgCkUgAEEARyABQQBHcSACQQBHcSADQQBHcSAEQQBHcSAFQQBHcSAGQQBHcSAHQQBHcSAIQQBHcSAJQQBHcXFxCzABAX9BACEGAkAgAEUNACABDQAgAkUNAAJAIAMNAEEBDwsgBCAFZQ0AQQIhBgsgBgtBAAJAAkAgAQ0AAkAgAEUNAEEIDwsgAkEARyEADAELAkAgAEUNAEEJDwtBAyEACyAAQQBBBCAEIAFyG0EAIAMbcgswAEQAAAAAAIjTQCAAIACgIgAgACAAYhsiAEQAAAAAAIjTQCAARAAAAAAAiNNAYxsLSwACQCAADQBBAA8LQQMhAAJAIAENACACRQ0AIANFDQACQCAERQ0AIAZFDQELAkAgBUUNACAHRQ0BC0EBQQIgBRtBAiAEGyEACyAACxEAIAFBAEcgAEEAR3EgAkVxCzQBAX9BACEFAkACQCAARQ0AIAFFDQAgAg0BQQEhBQsgBQ8LAkAgAw0AQQQPC0EDQQIgBBsLSAACQAJAAkACQAJAIAANACACRQ0BQQAhACABRQ0CIAMNAgwECwJAIAENAEEBDwsgAg0CC0ECIQALIAAPCyADRQ0AQQAPC0EDCxcAIABBAEcgAUEAR3EgAkVxIANBAEdxCw=='),c=>c.charCodeAt(0))),{}).exports}catch{return null}})();
function lockDisconnectedAnswers(){
 if((!ctx.connectionStale&&!ctx.reconnectRequiresState)||ctx.mode!=='game')return;
 for(const input of qa(connectionControls)){input.dataset.connectionHold='true';input.disabled=true;}
}
function updateConnectionHealth(connected){
 // A failed state-poll is NOT proof that the answer RPC is unreachable.
 // Browsers can lose one HTTP request while a later write is accepted.
 // Server-side answer validation remains authoritative.
 const offline=!navigator.onLine;
 // A genuine offline interval needs one fresh server snapshot before
 // previously blocked controls can reopen (the question may have advanced).
 const health=syncK?syncK.sync_health(+!!connected,+offline,+!!ctx.reconnectRequiresState,+!!ctx.roomCode,+!!ctx.reconnectRetryTimer):0;
 if(syncK){if(offline||connected)ctx.reconnectRequiresState=!!(health&1);ctx.connectionStale=!!(health&2);}else{if(offline)ctx.reconnectRequiresState=true;else if(connected)ctx.reconnectRequiresState=false;ctx.connectionStale=!connected&&offline;}
 ctx.snapshotFailures=connected?0:(ctx.snapshotFailures||0)+1;
 if(syncK?(health&8):connected){
  if(ctx.reconnectRetryTimer)clearTimeout(ctx.reconnectRetryTimer);
  ctx.reconnectRetryTimer=null;
  ctx.reconnectDelay=2000;
  ctx.lastVerifiedAt=Date.now();
 }else if(syncK?(health&4):(ctx.roomCode&&!offline&&!ctx.reconnectRetryTimer)){
  // Retry reads with per-device jitter. A brief failed read cannot lock answers.
  const delay=ctx.reconnectDelay||2000;
  ctx.reconnectDelay=syncK?syncK.sync_next_delay(delay):Math.min(delay*2,20000);
  ctx.reconnectRetryTimer=setTimeout(()=>{
   ctx.reconnectRetryTimer=null;
   if(ctx.roomCode&&!document.hidden)refreshRoom(false);
  },delay+Math.floor(Math.random()*650));
 }
 if(ctx.mode!=='game')return;
 if(offline){
  lockDisconnectedAnswers();
  if(!ctx.connectionNotice)notice('gameNotice','Нет интернета. После восстановления сети ответы снова станут доступны.','error');
  ctx.connectionNotice=true;
  return;
 }
 // No warning banner or disabled choices for a transient failed room snapshot.
 if(ctx.connectionNotice){notice('gameNotice','');ctx.connectionNotice=false;}
 if(ctx.reconnectRequiresState)return; // Wait for the actual fresh room response.
 const room=ctx.room;
 const canAnswer=!$('gameContent').dataset.cinemaHold&&!!room&&room.phase==='question'&&!room.paused&&!room.has_answer&&room.eligible!==false&&!ctx.answerPending&&(remaining(room.ends_at)>0||cinemaAnswerOpen(room));
 if(room?.phase==='question')QwizStage.updateClock(room,ctx.clockOffset,document,'playerTimer',false);
 const memoryLocked=!!room?.question?.flag_memory&&Number.isFinite(Date.parse(room.question.memory_until))&&Date.parse(room.question.memory_until)>Date.now()+ctx.clockOffset;
 for(const input of qa(connectionControls)){
  if(input.dataset.connectionHold!=='true')continue;
  input.disabled=!canAnswer||memoryLocked||input.dataset.penaltyFrozen==='true';
  delete input.dataset.connectionHold;
 }
}
function cleanupRoom({keepPlayerMarker=false}={}){
 const forget=accessK?accessK.ac_cleanup(+!!keepPlayerMarker,+!!parkedPlayerRoom):0;
 if(accessK?(forget&2):(!keepPlayerMarker&&parkedPlayerRoom))forgetPlayerRoom(parkedPlayerRoom.code,parkedPlayerRoom.user);
 parkedPlayerRoom=playerRoomWitness=null;ctx.assemblyVerdictRead=null;clearAnswerClaim();window.QwizArcade?.stop('player');window.QwizGeo?.stop('player');window.QwizNoiseRound?.stop('player');ctx.connectionEpoch=(ctx.connectionEpoch||0)+1;ctx.roomSnapshotController?.abort();ctx.roomChannelGeneration=(ctx.roomChannelGeneration||0)+1;ctx.deadlineRefreshKey=null;ctx.lastRefreshCode=null;ctx.lastRealtimeStatus=null;if(ctx.refreshTimer)clearTimeout(ctx.refreshTimer);ctx.refreshTimer=null;if(ctx.releaseTimer)clearTimeout(ctx.releaseTimer);ctx.releaseTimer=null;if(ctx.channel){(globalThis.QwizRoomEvents?QwizRoomEvents.remove(ctx.client,ctx.channel):ctx.client?.removeChannel(ctx.channel));ctx.channel=null}if(ctx.reconnectRetryTimer)clearTimeout(ctx.reconnectRetryTimer);ctx.reconnectRetryTimer=null;ctx.connectionStale=false;ctx.connectionNotice=false;ctx.reconnectRequiresState=false;ctx.reconnectDelay=2000;ctx.answerAck=null;ctx.pickedAnswer=null;if(accessK?(forget&1):!keepPlayerMarker)forgetPlayerRoom(ctx.roomCode);ctx.playerRoomUser=null;ctx.resumePlayer=false;ctx.room=null;ctx.roomCode=null;renderQrPanels();}
function connectRoom(code){if(!ctx.client||!code)return;if(ctx.channel&&ctx.channel.topic==='realtime:org-next-'+code)return;ctx.lastRealtimeStatus=null;const generation=ctx.roomChannelGeneration=(ctx.roomChannelGeneration||0)+1;
 const current=()=>ctx.roomCode===code&&ctx.roomChannelGeneration===generation;
 if(ctx.channel)(globalThis.QwizRoomEvents?QwizRoomEvents.remove(ctx.client,ctx.channel):ctx.client.removeChannel(ctx.channel));
 ctx.channel=(globalThis.QwizRoomEvents?.channel(ctx.client,code,ctx.room?.room_id,ctx.mode==='studio'?'host':'player')??ctx.client.channel('org-next-'+code,{config:{broadcast:{ack:false}}}))
 .on('broadcast',{event:'phase'},()=>{if(current())scheduleRefresh(350+Math.floor(Math.random()*850))})
 .on('broadcast',{event:'team'},message=>{
  if(!current())return;
  const snapshot=ctx.room;
  const lobby=snapshot?.team_lobby;
  // Only ignore a raw insert when our own accepted state already shows the
  // unassigned waiting screen. Explicit team actions and legacy packets stay live.
  if(syncK?syncK.sync_duplicate(+(message?.payload?.changed===1),+(ctx.mode==='game'),+(ctx.reconnectRequiresState===false),+(snapshot?.code===code),+(snapshot?.phase==='lobby'),+(snapshot?.host===false),+!!snapshot?.me?.id,+(snapshot?.me?.team_id==null),+(lobby?.confirmed===false),+(lobby?.mode==='random'||lobby?.mode==='election'),+!!lobby?.can_vote,+!!lobby?.my_captain):(message?.payload?.changed===1&&ctx.mode==='game'&&ctx.reconnectRequiresState===false&&snapshot?.code===code&&snapshot.phase==='lobby'&&snapshot.host===false&&snapshot.me?.id&&snapshot.me.team_id==null&&lobby?.confirmed===false&&(lobby.mode==='random'||lobby.mode==='election')&&!lobby.can_vote&&!lobby.my_captain))return;
  scheduleRefresh(500+Math.floor(Math.random()*1000));
 })
 .on('broadcast',{event:'answer'},()=>{if(current()&&ctx.mode==='studio')scheduleRefresh(1300)})
 .subscribe((status,error)=>{
   if(!current())return;
   ctx.lastRealtimeStatus=status;
   if(status==='SUBSCRIBED')scheduleRefresh(250+Math.floor(Math.random()*450));
   else if(['CHANNEL_ERROR','TIMED_OUT','CLOSED'].includes(status)){
    // Supabase handles WS reconnection. HTTP state polling remains authoritative.
    // Avoid immediately recreating channels or sending more broadcasts.
    ctx.lastRealtimeStatus=status;
    scheduleRefresh(900+Math.floor(Math.random()*1600));
   }
  });
}
function signal(event){
 ctx.channel?.send({type:'broadcast',event,payload:{changed:true}})?.catch(()=>{});
 if(ctx.roomCode&&'BroadcastChannel' in window){
   const channel=new BroadcastChannel('qwiz-projector-'+ctx.roomCode);
   channel.postMessage({event,code:ctx.roomCode}); channel.close();
 }
}
function scheduleRefresh(delay=800){
 if(!syncK&&(!ctx.roomCode||document.hidden||!navigator.onLine))return;
 // Keep the earliest deadline: reconnect/phase events must preempt slow fallback.
 const due=Date.now()+delay;
 const plan=syncK?syncK.sync_event(+!!ctx.roomCode,+!!document.hidden,+!!navigator.onLine,+!!ctx.refreshTimer,Number(ctx.refreshTimerDue),due):0;
 if(syncK?plan===0:(ctx.refreshTimer&&ctx.refreshTimerDue<=due))return;
 if(syncK?plan===2:ctx.refreshTimer)clearTimeout(ctx.refreshTimer);
 const code=ctx.roomCode,epoch=ctx.connectionEpoch;
 ctx.refreshTimerDue=due;
 ctx.refreshTimer=setTimeout(()=>{ctx.refreshTimer=null;ctx.refreshTimerDue=null;if(syncK?syncK.sync_wake(+(code===ctx.roomCode),+(epoch===ctx.connectionEpoch),+!!document.hidden,+!!navigator.onLine):(code===ctx.roomCode&&epoch===ctx.connectionEpoch&&!document.hidden&&navigator.onLine))refreshRoom(false)},delay);
}
async function refreshRoom(showError=true,{queueIfChecking=true}={}){
 const req=syncK?syncK.sync_request(+!!ctx.roomCode,+!!ctx.client,+!!navigator.onLine,+!!ctx.refreshPromise,+!!queueIfChecking):0;
 if(syncK?req===0:(!ctx.roomCode||!ctx.client))return;
 if(syncK?req===1:!navigator.onLine){updateConnectionHealth(false);return null;}
 // Keep one request in flight. Events received during it request one fresh read,
 // rather than being lost until the next poll. A periodic poll is not an event.
 if(syncK?(req===2||req===3):ctx.refreshPromise){if(syncK?req===3:queueIfChecking)ctx.refreshQueued=true;return ctx.refreshPromise;}
 if(ctx.refreshTimer){clearTimeout(ctx.refreshTimer);ctx.refreshTimer=null;}
 ctx.refreshing=true;
 const task=(async()=>{
  let latest=null;
  do{
   ctx.refreshQueued=false;
   const code=ctx.roomCode, connectionEpoch=ctx.connectionEpoch;
   if(!code)break;
   try{
    const answerCheck=ctx.answerClaim?.checking?ctx.answerClaim:null;
    const data=await fetchRoomSnapshot(code);
    // A response that arrived during a network outage is not trusted.
    const disposition=syncK?syncK.sync_return(1,+!!navigator.onLine,+(code===ctx.roomCode),+(connectionEpoch===ctx.connectionEpoch)):0;
    if(syncK?disposition===1:!navigator.onLine){updateConnectionHealth(false);ctx.refreshQueued=false;break;}
    // A slow response from room A must never overwrite room B after a switch.
    if(syncK?disposition===2:code!==ctx.roomCode){ctx.refreshQueued=Boolean(ctx.roomCode);continue;}
    if(syncK?disposition===3:connectionEpoch!==ctx.connectionEpoch){ctx.refreshQueued=true;continue;}
    const place=playerRoomWitness;
    const confinement=syncK&&ctx.playerRoomUser?syncK.sync_place(1,+(data.host===true),+!!observedId(data.room_id),+!!observedId(data.me?.id),+!!place?.roomId,+!!place?.playerId,+(data.room_id===place?.roomId),+(data.me?.id===place?.playerId)):0;
    if(syncK?confinement===3:ctx.playerRoomUser&&(data.host===true||!observedId(data.room_id)||!observedId(data.me?.id)||
       (place?.playerId&&data.me.id!==place.playerId)||(place?.roomId&&data.room_id!==place.roomId))){
      exitUnavailablePlayerRoom(code);
      break;
    }
    if(syncK?confinement===2:(ctx.playerRoomUser&&(!place?.roomId||!place?.playerId)))
      rememberPlayerRoom(code,{user:{id:ctx.playerRoomUser}},{roomId:data.room_id,playerId:data.me.id});
    if(ctx.resumePlayer){
      ctx.resumePlayer=false;parkedPlayerRoom=null;
      consumePlayerInvite(code);
      showScreen('game');
      notice('joinNotice','');
    }
     ctx.lastRefresh=Date.now();ctx.lastRefreshCode=code;ctx.lastRefreshEpoch=connectionEpoch;
     dataState(data,answerCheck);updateConnectionHealth(true);latest=data;
    if(showError)notice('hostNotice','');
   }catch(error){
    const disposition=syncK?syncK.sync_return(0,+!!navigator.onLine,+(code===ctx.roomCode),+(connectionEpoch===ctx.connectionEpoch)):0;
    if(syncK?disposition===2:code!==ctx.roomCode){ctx.refreshQueued=Boolean(ctx.roomCode);continue;}
    if(syncK?disposition===3:(navigator.onLine&&connectionEpoch!==ctx.connectionEpoch)){ctx.refreshQueued=true;continue;}
    if(ctx.playerRoomUser&&error.playerRoomUnavailable){
      exitUnavailablePlayerRoom(code);
      break;
    }
     // A timed-out poll may have accumulated many phase signals. Do not turn
    // them into immediate failing RPCs; use the bounded retry backoff instead.
    ctx.refreshQueued=false;
    updateConnectionHealth(false);
    if(showError)notice('hostNotice',error.message,'error');
   }
  }while(syncK?syncK.sync_repeat(+!!ctx.refreshQueued,+!!ctx.roomCode,+!!document.hidden):(ctx.refreshQueued&&ctx.roomCode&&!document.hidden));
  return latest;
 })();
 ctx.refreshPromise=task;
 try{return await task}
 finally{
  ctx.refreshPromise=null;ctx.refreshing=false;
  // Handle an event arriving at the very end of the promise lifecycle too.
  if(syncK?syncK.sync_repeat(+!!ctx.refreshQueued,+!!ctx.roomCode,+!!document.hidden):(ctx.refreshQueued&&ctx.roomCode&&!document.hidden))queueMicrotask(()=>{if(!document.hidden)refreshRoom(false)});
  else ctx.refreshQueued=false;
 }
}
function exitUnavailablePlayerRoom(code){
 consumePlayerInvite(code);
 cleanupRoom();
 home();
 notice('joinNotice','Вход в эту игру больше недоступен на этом устройстве.','error');
}
let joinRequestBusy=false;
async function joinRoom(event){
 event.preventDefault();
 if(joinRequestBusy)return;
 joinRequestBusy=true;
 const button=$('joinButton');busy(button,true);notice('joinNotice','Подключение…');
 try{
  const code=$('joinCode').value.trim().toUpperCase(),name=$('joinName').value.trim(),group=$('joinGroup').value.trim();
  const nameLength=Array.from(name).length,admit=entryK?entryK.en_input(+validRoomCode(code),nameLength):0;
  if(entryK?admit===1:!validRoomCode(code))throw Error('Код комнаты должен содержать восемь символов.');
  if(entryK?admit===2:(nameLength<2||nameLength>100))throw Error('Укажите имя и фамилию (от 2 до 100 символов).');
  // Reject malformed input locally before spending a new anonymous session.
  const request=QwizTeams.joinRequest(code,name,group);
  startupGeneration+=1;stopStartupRecovery();
  const session=await ensureAuth();
  const joined=await rpc(request.method,request.args);
  ctx.roomCode=code;ctx.resumePlayer=false;rememberPlayerRoom(code,session,{playerId:joined?.code===code?joined.player_id:null});consumePlayerInvite(code);showScreen('game');await refreshRoom();
  if(ctx.roomCode===code&&ctx.room?.me?.id)notice('joinNotice','');
 }catch(error){
  notice('joinNotice',error.authRateLimited?'Слишком много новых входов с этой сети. Если вы уже играли, откройте игру в том же браузере. Если нет, попросите преподавателя помочь.':error.message,'error');
 }finally{joinRequestBusy=false;busy(button,false);}
}
async function login(event){event.preventDefault();busy($('loginButton'),true);notice('loginNotice','Проверка доступа…');
 try{const {data,error}=await ctx.teacherClient.auth.signInWithPassword({email:$('loginEmail').value.trim(),password:$('loginPassword').value});if(accessK?accessK.owner_step(0,+!!error,0)===0:error)throw Error(error.message);
  const check=await ctx.teacherClient.rpc('org_quiz_is_admin_check');const next=accessK?accessK.owner_step(1,+!!check.error,+!!check.data):0;if(accessK?next===0:check.error)throw Error(check.error.message);
  const isAdmin=check.data;
  if(accessK?next===2:!isAdmin){await ctx.teacherClient.auth.signOut();throw Error('У этой учётной записи нет прав преподавателя.')}
  $('loginPassword').value='';teacherSession(data.session);await enterStudio();
 }catch(error){notice('loginNotice',error.message,'error')}finally{busy($('loginButton'),false)}}
async function enterStudio(){location.assign(new URL('./workspace.html',location.href).toString());return;
/* Legacy studio kept for compatibility; the v4 workspace handles the teacher's tasks. */
showScreen('studio');tab('library');await loadCatalog();
 const code=storage.get('host-room');if(code){ctx.roomCode=code;await refreshRoom(false);if(ctx.room)tab('room')}}
function teacherExitLanding(pending){
 teacherSession(null);showScreen('home');setRole('host');
 notice('loginNotice',pending?'Кабинет закрыт в этой вкладке. Сервер не подтвердил выход. Можно повторить выход или войти заново.':'Вы вышли из кабинета преподавателя.',pending?'':'success');
 if(pending){
  const retry=document.createElement('button');retry.type='button';retry.className='session-switch';retry.id='retryTeacherExit';
  retry.textContent='Повторить выход';retry.onclick=()=>{retry.disabled=true;void logout()};$('loginNotice').append(' ',retry);
 }
 $('loginEmail').focus();
}
async function logout(){const route=accessK?accessK.owner_exit(+!!ctx.client,+(window.QwizRustRealtime?.pagesTransport===true)):0;if(accessK?route===0:!ctx.client)return;busy($('changeTeacherAccount'),true);
 if(accessK?route===1:window.QwizRustRealtime?.pagesTransport===true){
  ++startupGeneration;stopStartupRecovery();teacherSession(null);
  try{const r=await ctx.teacherClient.auth.signOut();teacherExitLanding(accessK?!!accessK.owner_pending(+!!r,+!!r?.error):!r||!!r.error);}
  catch{teacherExitLanding(true);}
  finally{busy($('changeTeacherAccount'),false);}
  return;
 }
 try{const {error}=await ctx.teacherClient.auth.signOut({scope:'local'});if(error)throw error;teacherSession(null);cleanupRoom();storage.del('host-room');showScreen('home');setRole('host');$('loginEmail').focus();notice('loginNotice','Можно войти в другой аккаунт.','success')}
 catch(error){notice('loginNotice',error.message,'error')}
 finally{busy($('changeTeacherAccount'),false)}
}
function home(){
 // “Home” parks this verified membership; stop room traffic while the player is away.
 const hp=entryK?entryK.en_home(+(ctx.mode==='game'),+!!ctx.playerRoomUser,+!!ctx.roomCode,+!!playerRoomWitness?.roomId,+!!playerRoomWitness?.playerId):0;
 if(entryK?(hp&1):(ctx.mode==='game'&&ctx.playerRoomUser&&ctx.roomCode)){
  const witness=playerRoomWitness;
  const place=(entryK?(hp&4):(witness?.roomId&&witness?.playerId))?{...witness,client:ctx.client}:null;
  // Early Home cancels the first read; a Join receipt is not a confirmed room snapshot.
  cleanupRoom({keepPlayerMarker:entryK?!!(hp&2):!!witness?.playerId});parkedPlayerRoom=place;
 }
 showScreen('home');renderQrPanels();resumeOffer();
}
async function loadCatalog(){try{
 ctx.quizzes=await rpc('org_next_catalog');renderCatalog();await loadLegacy();
}catch(e){notice('quizNotice',e.message,'error');$('quizList').innerHTML='<p class="placeholder">Не удалось загрузить наборы.</p>'}}
function renderCatalog(){text('quizCount',QwizStage.countLabel(ctx.quizzes.length,{one:'набор',few:'набора',many:'наборов'}));$('quizList').innerHTML=ctx.quizzes.length?ctx.quizzes.map(quiz=>'<div class="list-row"><div><strong>'+esc(quiz.title)+'</strong><small>'+QwizStage.countLabel(quiz.count,{one:'вопрос',few:'вопроса',many:'вопросов'})+'</small></div><button class="btn btn-small" data-pick-quiz="'+esc(quiz.id)+'">Провести →</button></div>').join(''):'<p class="placeholder">Пока нет наборов. Создайте первый или импортируйте старый.</p>';
 $('roomQuizSelect').innerHTML='<option value="">Выберите набор</option>'+ctx.quizzes.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.title)+' · '+esc(x.count)+' вопр.</option>').join('');
}
async function loadLegacy(){try{const {data,error}=await ctx.client.from('org_quiz_sets').select('id,title').is('archived_at',null).order('created_at',{ascending:false}).limit(100);if(error)throw Error(error.message);
 $('legacyQuizSelect').innerHTML='<option value="">Выберите прежний набор</option>'+(data||[]).map(x=>'<option value="'+esc(x.id)+'">'+esc(x.title)+'</option>').join('');
}catch(e){$('legacyQuizSelect').innerHTML='<option value="">Нет доступа к старым наборам</option>'}}
function addQuestion(){const container=$('questionEditors'),index=qa('.question-editor',container).length+1;const wrap=document.createElement('fieldset');wrap.className='question-editor';
 wrap.innerHTML='<legend>Вопрос '+index+'</legend><label>Формулировка<textarea class="q-prompt" rows="2" placeholder="Введите вопрос" minlength="5" required></textarea></label><div class="grid2">'+['А','Б','В','Г'].map(x=>'<label>Вариант '+x+'<input class="q-option" required maxlength="300" placeholder="Текст варианта"></label>').join('')+'</div><div class="grid2"><label>Правильный вариант<select class="q-correct"><option value="0">А</option><option value="1">Б</option><option value="2">В</option><option value="3">Г</option></select></label><label>Время, секунд<input class="q-duration" type="number" min="10" max="120" value="30" required></label></div><button type="button" class="btn btn-small" data-remove-question>Удалить вопрос</button>';
 container.append(wrap);wrap.querySelector('.q-prompt').focus()}
function buildQuestions(){return qa('.question-editor',$('questionEditors')).map(el=>({prompt:q('.q-prompt',el).value.trim(),options:qa('.q-option',el).map(input=>input.value.trim()),correct:Number(q('.q-correct',el).value),duration:Number(q('.q-duration',el).value),explanation:''}))}
async function saveQuiz(event){event.preventDefault();busy($('saveQuizButton'),true);notice('quizNotice','Сохранение…');
 try{const questions=buildQuestions();if(!questions.length)throw Error('Добавьте хотя бы один вопрос.');
  if(questions.some(x=>x.prompt.length<5||x.options.some(s=>!s)||x.duration<10||x.duration>120))throw Error('Заполните все вопросы и варианты.');
  await rpc('org_next_save_quiz',{p_title:$('quizTitle').value.trim(),p_questions:questions});
  $('quizForm').reset();$('questionEditors').innerHTML='';addQuestion();$('quizCreator').hidden=true;await loadCatalog();notice('quizNotice','Набор сохранён.','success');
 }catch(error){notice('quizNotice',error.message,'error')}finally{busy($('saveQuizButton'),false)}}
async function importQuiz(){busy($('importQuiz'),true);notice('importNotice','Импорт…');
 try{const id=$('legacyQuizSelect').value;if(!id)throw Error('Выберите набор.');
 const data=await rpc('org_next_import_legacy',{p_quiz:id});await loadCatalog();notice('importNotice','Импортировано '+QwizStage.countLabel(data.imported,{one:'вопрос',few:'вопроса',many:'вопросов'})+'. Исходный набор сохранён.','success');
 }catch(error){notice('importNotice',error.message,'error')}finally{busy($('importQuiz'),false)}}
async function createRoom(event){event.preventDefault();busy($('createRoomButton'),true);notice('createRoomNotice','Создание комнаты…');
 try{const quiz=$('roomQuizSelect').value;if(!quiz)throw Error('Выберите набор.');
 const code=await rpc('org_next_create_room',{p_quiz:quiz,p_title:$('roomTitle').value.trim(),p_teams:1});
 ctx.roomCode=code;storage.set('host-room',code);renderQrPanels();await refreshRoom();renderRoom();notice('createRoomNotice','');
 }catch(error){notice('createRoomNotice',error.message,'error')}finally{busy($('createRoomButton'),false)}}
function phaseText(phase){return QwizStage.phaseLabel(phase)}
const sceneK=(()=>{try{return new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob('AGFzbQEAAAABYwpgAn9/AX9gBHx/f38Bf2AMf39/f39/f39/f39/AX9gBn9/f398fAF/YAh/f39/f39/fwF/YAF8AXxgCH9/f39/f3x8AX9gCX9/f39/f398fAF/YAV/f39/fwF/YAN/f38BfwMODQABAgMEBQYHAAQDCAkFBAEBAQEH2AEOBm1lbW9yeQIADnNjZW5lX2FjdGl2aXR5AAAUc2NlbmVfYW5zd2VyX2V4cGlyZWQAAQlzY2VuZV9hcnQAAhVzY2VuZV9jaW5lbWFfcXVlc3Rpb24AAwtzY2VuZV9jbG9jawAECnNjZW5lX2dhaW4ABQtzY2VuZV9tZWRpYQAGDHNjZW5lX3BsYXllcgAHDXNjZW5lX3ByZXZpZXcACAtzY2VuZV9yZWFkeQAJC3NjZW5lX3JldHJ5AAoLc2NlbmVfcm91dGUACw1zY2VuZV9zZXR0aW5nAAwK0QcNMAEBf0EAIQICQCABQX9qIgFBBEsNAEGIwICAAEGAwICAACAAGyABai0AACECCyACCywBAX8CQAJAIABEAAAAAAAAAABhDQBBACEEIAFFDQEgAg0BCyADRSEECyAEC5YBAQF/QQQhDAJAAkACQAJAIAUgBHIiBA0AIAgNAQsgCSAGciEFAkACQAJAIABBBkcNACADDQELIAVFDQEMAgtBBCEMIARFDQIgBQ0CC0EAIQwgBCAGcg0AQQBBBCAHGyEMCyAAQQVGDQELIAxBAEEIQQAgChsgAEEGRxtyDwtBAkEAIAIbIAFBAEdyQRBBACALG3IgDHILHQAgAUEARyACQQBHcSAAQQVGcSADRXEgBCAFZHELogEBAX9BACEIAkACQAJAIAFFDQAgAg0AAkACQAJAAkACQCAADQAgBUUNAUEBDwsgBg0EQQUhCCADQX1qDgQBBAICBgsCQCAGRQ0AQQIPC0EFIQggA0F9ag4EAgMBAQULQQMhCCAEQQNHDQMgB0UNAwwCC0EGDwsgBEF/aiIBQQNPDQIgAS0AkMCAgAAhCAsgCA8LIARBf2pBAk8NAEEEDwtBAAtyAgF8AX5EAAAAAAAAWUAgACAARAAAAAAAAFlAZhsiAUQAAAAAAAAAACABIAC9IgJCAFMbRAAAAAAAAAAAIAJC////////////AINCgICAgICAgHh8QoCAgICAgIDw/wBUGyACQn98Qv////////8HVBsLJwAgAUEARyACQQBHcSAARXEgA0EFRnEgBEEAR3EgBUVxIAYgB2RxC3kBAX9BASEJAkAgA0UNACAAQQVHDQAgAiABcg0AAkAgBA0AQQAhCQwBCyAFRSEJCwJAAkAgAUUNAEECIQEMAQsCQAJAIAMNACAGDQFBBiEBDAILQQpBDEEAIAIbIABBBkYbIQEMAQtBBEEIIAcgCGQbIQELIAEgCXILDgBBAUECQQAgARsgABsLRAEBf0EAIQgCQCAADQAgAUUNACACQQVHDQAgA0UNACAEDQACQCAGRQ0AAkAgBUF/ag4DAgIAAQsgB0UPC0EBIQgLIAgLMwEBf0EAIQYCQCAARQ0AAkAgAUUNAEEBIQYMAQsgAg0AQQEhBiADRQ0AIAQgBWYPCyAGC1YBAX9BAyEFAkACQAJAIAFBf2oOAgACAQtBAUECIAIbIQUMAQsCQCAADQAgA0UNAEEEDwtBBSEFAkACQCABQX1qDgICAAELQQYPC0EIQQcgBBsPCyAFCyMAQQRBACAAGyAARSABQQBHcSIAckECQQAgACACQQBHcxtyCwsbAQBBgMAACxMBAgQICAAAAAECBAgQAAAABAQD'),c=>c.charCodeAt(0))),{}).exports}catch{return null}})();
const phaseNumber=p=>p==='lobby'?1:p==='finished'?2:p==='intermission'?3:p==='countdown'?4:p==='question'?5:p==='result'?6:0;
const activityNumber=t=>t==='intro'?1:t==='card_intro'?2:t==='round_stats'?3:t==='team_stats'?4:t==='player_stats'?5:0;
function cinemaAnswerOpen(s){if(sceneK)return !!sceneK.scene_cinema_question(phaseNumber(s?.phase),+(s?.question?.kind==='video'),+!!s?.cinema_wait_until,+!!s?.ends_at,Date.parse(s?.cinema_wait_until),Date.now()+ctx.clockOffset);return s?.phase==='question'&&s.question?.kind==='video'&&!!s.cinema_wait_until&&!s.ends_at&&Date.parse(s.cinema_wait_until)>Date.now()+ctx.clockOffset}
function remaining(date){return QwizStage.remainingSeconds(date,ctx.clockOffset)}
function teamMarkup(teams){return (teams||[]).slice().sort((a,b)=>b.score-a.score).map((t,i)=>'<div class="team-row"><div><span class="team-flag">'+(i+1)+'</span> <strong>'+esc(t.name)+'</strong> <small>· '+esc(t.players)+' чел.</small></div><b>'+esc(t.score)+'</b></div>').join('')||'<p class="muted">Команд пока нет.</p>'}
function renderRoom(){if(ctx.mode!=='studio')return;const s=ctx.room;const has=!!(s&&ctx.roomCode);
 $('createRoomPanel').hidden=has;$('activeRoomPanel').hidden=!has;
 if(!has)return;text('hostRoomCode',s.code);text('hostPlayersCount',(s.players||[]).length);text('hostTeamsCount',(s.teams||[]).length);text('hostPhase',phaseText(s.phase));text('hostRound',s.index<0?'До начала':(s.index+1)+' / '+s.total+' · '+phaseText(s.phase));
 $('hostStart').hidden=s.phase!=='lobby';$('hostReveal').hidden=s.phase!=='question';$('hostNext').hidden=!['question','result','intermission'].includes(s.phase);$('hostNext').textContent=s.phase==='question'?'Далее: ответ →':'Следующий вопрос →';$('hostFinish').hidden=s.phase==='finished';$('hostNewRoom').hidden=s.phase!=='finished';$('hostTeams').innerHTML=teamMarkup(s.teams);
 if(s.question&&s.phase!=='lobby'){const x=s.question;$('hostQuestion').hidden=false;
  $('hostQuestion').innerHTML='<div class="row"><span class="eyebrow" style="margin:0">Вопрос '+(s.index+1)+'</span><span class="phase-label">'+(s.phase==='question'?'Ответов: '+s.answers_count+'/'+s.players.length:'Ответ открыт')+'</span></div><h2>'+esc(x.prompt)+'</h2><div class="option-list">'+(x.options||[]).map((option,i)=>'<div class="option '+(s.phase==='result'&&i===Number(x.correct)?'correct':'')+'"><span class="letter">'+String.fromCharCode(65+i)+'</span>'+flagOptionHtml(option,i)+'</div>').join('')+'</div><p class="muted-small">'+(s.phase==='question'?'До конца вопроса: <b id="hostTimer">'+remaining(s.ends_at)+'</b> сек.':'Разбор вопроса')+'</p>';
 }else $('hostQuestion').hidden=true;
 $('hostPlayers').innerHTML=(s.players||[]).length?(s.players||[]).map(p=>'<div class="player-row"><div><strong>'+esc(p.name)+'</strong><small> '+esc(p.group||'')+'</small></div><select aria-label="Команда игрока '+esc(p.name)+'" data-team-for="'+esc(p.id)+'" '+(s.phase==='lobby'?'':'disabled')+'>'+
 (s.teams||[]).map(t=>'<option value="'+esc(t.id)+'" '+(t.id===p.team_id?'selected':'')+'>'+esc(t.name)+'</option>').join('')+'</select></div>').join(''):'<div class="placeholder">Участники появятся после входа по коду.</div>';
}
function renderResults(){if(ctx.mode!=='studio')return;const s=ctx.room;text('resultIntro',s?.phase==='finished'?'Игра завершена. Результаты рассчитаны на сервере.':'Текущие результаты команд. Окончательными они станут после завершения игры.');$('resultTeams').innerHTML=s?teamMarkup(s.teams):'<div class="placeholder">Создайте и проведите игру.</div>'; $('exportResults').disabled=!s}
function flagOptionHtml(value,index){
 const bands=QwizStage.stripeOption(value);if(bands)return bands;
 if(value&&typeof value==='object'&&typeof value.image_url==='string'&&/^https:\/\//i.test(value.image_url)){
  return '<span class="flag-choice-with-label"><img class="flag-choice-art" src="'+esc(value.image_url)+'" alt="Флаг, вариант '+String.fromCharCode(65+index)+'" loading="lazy" decoding="async">'+(typeof value.label==='string'?'<span class="flag-choice-label">'+esc(value.label)+'</span>':'')+'</span>';
 }
 return '<span>'+esc(typeof value==='object'?value?.label||'':value)+'</span>';
}
function flagOptionAnswer(value){return typeof value==='object'?value?.label||'Флаг':String(value??'—')}
const richK=(()=>{try{return new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob('AGFzbQEAAAABMAZgAAF/YAd/f39/f39/AX9gAn9/AX9gBn9/f39/fwF/YAN/f38Bf2AFf39/f38BfwMIBwABAgMEBQQEBQFwAQEBBQQBAQEBB4ABCQZtZW1vcnkCAAhyaWNoX2J1ZgAACnJpY2hfY2hlY2sAAQtyaWNoX2xheW91dAACC3JpY2hfb3B0aW9uAAMPdmVyZGljdF9jdXJyZW50AAQPdmVyZGljdF9yZXF1ZXN0AAUNdmVyZGljdF9zdGF0ZQAGC3ZlcmRpY3Rfa2V5AAQK0AgHCABBgMCAgAALcQEBf0EAIQcCQAJAAkACQAJAAkACQAJAIABBf2oOBgECAwQFAAYLIAFFDwsgAg0FQQIPC0EEQQAgBBsPC0EFQQVBACAEGyADIAJHGw8LQQBBBiAGG0EGIAEbDwtBAEEHIAEbIQcLIAcPC0EDQQAgBRsLxwYAAkACQCAAQQVHDQBBACEAIAFBDEsNAAJAAkACQAJAAkAgAUF8ag4FAAIBBQQFC0EAIQACQAJAAkBBAC0AgMCAgAAiAUGQf2oOBQIHBwcAAQtBACEAQQAtAIHAgIAAQeUARw0GQQAtAILAgIAAQf8BcUH4AEcNBkEALQCDwICAAEH/AXFB9ABGDQQMBgsgAUHkAEcNBUEIQQBBAC0Ag8CAgABB5QBGG0EAQQAtAILAgIAAQfQARhtBAEEALQCBwICAAEHhAEYbDwtBCUEAQQAtAIPAgIAAQewARhtBAEEALQCCwICAAEHsAEYbQQBBAC0AgcCAgABB7wBGGw8LQQAhAAJAAkACQEEALQCAwICAAEGSf2oOBQIGAQYABgtBACEAQQAtAIHAgIAAQekARw0FQQAtAILAgIAAQf8BcUHkAEcNBUEALQCDwICAAEH/AXFB5ABHDQVBAC0AhMCAgABB/wFxQewARw0FQQAtAIXAgIAAQf8BcUHlAEYNAwwFC0EAIQBBAC0AgcCAgABB9QBHDQRBAC0AgsCAgABB/wFxQfoARw0EQQAtAIPAgIAAQf8BcUH6AEcNBEEALQCEwICAAEH/AXFB7ABHDQRBAC0AhcCAgABB/wFxQeUARg0CDAQLQQAhAEEALQCBwICAAEH1AEcNA0EALQCCwICAAEH/AXFB7QBHDQNBAC0Ag8CAgABB/wFxQeIARw0DQQAtAITAgIAAQf8BcUHlAEcNA0EALQCFwICAAEH/AXFB8gBHDQMMBAtBACEAQQAtAIDAgIAAQeIARw0CQQAtAIHAgIAAQf8BcUHsAEcNAkEALQCCwICAAEH/AXFB6QBHDQJBAC0Ag8CAgABB/wFxQfQARw0CQQAtAITAgIAAQf8BcUH6AEcNAgtBBQ8LQQAhAEEALQCAwICAAEHlAEcNAEEALQCBwICAAEH/AXFB8wBHDQBBAC0AgsCAgABB/wFxQfQARw0AQQAtAIPAgIAAQf8BcUHpAEcNAEEALQCEwICAAEH/AXFB7QBHDQBBAC0AhcCAgABB/wFxQeEARw0AQQAtAIbAgIAAQf8BcUH0AEcNAEEALQCHwICAAEH/AXFB5QBGDQELIAAPC0EHCzQAAkAgAA0AQQJBACAEG0EAIAEbDwtBAkEAIAQbQQAgARsgAkEARyADRXFyQQRBACAFG3ILEwAgAEEARyABQQBHIAJBAEdxcQsdAEEBQQIgBBtBAiADG0EAIAIbQQAgARtBACAAGwsjAEEBQQIgARtBACAAG0EEQQAgAhtyQQBBCCACG0EAIAAbcgs='),c=>c.charCodeAt(0))),{}).exports}catch{return null}})();
const richBuf=richK?new Uint8Array(richK.memory.buffer,richK.rich_buf(),12):null;
function richViewKind(k,assembly=false){if(!richK||!livePlayerKernel)return -1;const form=liveKind(k,assembly)&15;const raw=typeof k==='string'?k:'';if(form===5&&raw.length<=12)for(let i=0;i<raw.length;i++){const c=raw.charCodeAt(i);richBuf[i]=c<=127?c:255;}return richK.rich_layout(form,Math.min(raw.length,13));}
function gameRichMarkup(q,locked){
 const kind=q.kind||'single', options=q.options||[], disabled=locked?' disabled':'';
 const renderKind=richViewKind(kind,q.flag_assembly);const frozenAt=i=>richK?!!(richK.rich_option(+(q._phase==='question'),0,+Array.isArray(q._allowedIndices),+(Array.isArray(q._allowedIndices)&&q._allowedIndices.includes(i)),0,0)&1):q._phase==='question'&&Array.isArray(q._allowedIndices)&&!q._allowedIndices.includes(i);
 const select=(values,cls,first='Выберите')=>'<select class="'+cls+'"'+disabled+'><option value="">'+first+'</option>'+
   values.map((v,i)=>'<option value="'+i+'">'+esc(v)+'</option>').join('')+'</select>';
 if(renderKind>=0?renderKind===6:q.flag_assembly)return QwizStage.assemblyMarkup(q,locked)+'<button class="btn btn-dark rich-send assembly-submit" type="button" data-submit-rich disabled>ОК</button>';
 if(renderKind>=0?renderKind===1:kind==='multi')return '<p class="muted-small">Выберите все правильные варианты, затем подтвердите выбор.</p><div class="rich-choices">'+options.map((v,i)=>'<label class="rich-choice'+(frozenAt(i)?' is-penalty-frozen':'')+'"><input type="checkbox" data-multi="'+i+'"'+(frozenAt(i)?' disabled data-penalty-frozen="true"':disabled)+'><span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+flagOptionHtml(v,i)+'</span></label>').join('')+'</div>'+
  '<button class="btn btn-dark rich-send" type="button" data-submit-rich'+disabled+'>Подтвердить выбранные варианты →</button>';
 if(renderKind>=0?renderKind===2:kind==='match')return '<div class="rich-rows">'+options.map((v,i)=>'<label class="rich-row"><span>'+esc(v)+'</span>'+select(q.match_choices||[],'rich-match','Соответствие')+'</label>').join('')+'</div>'+
 '<button class="btn btn-dark rich-send" type="button" data-submit-rich'+disabled+'>Проверить соответствия →</button>';
 if(renderKind>=0?renderKind===3:['order','sequence'].includes(kind))return '<p class="muted-small">Укажите правильную последовательность элементов.</p><div class="rich-rows">'+
 options.map((_,i)=>'<label class="rich-row"><span>Позиция '+(i+1)+'</span>'+select(options,'rich-order','Выберите элемент')+'</label>').join('')+'</div>'+
 '<button class="btn btn-dark rich-send" type="button" data-submit-rich'+disabled+'>Отправить порядок →</button>';
 if(renderKind>=0?(renderKind===5||renderKind===7||renderKind===8):['text','riddle','puzzle','blitz','number','date','estimate'].includes(kind))
 return '<label class="rich-free">Ваш ответ<input id="richTextAnswer" maxlength="200" autocomplete="off" placeholder="'+((renderKind>=0?renderKind===7:['number','estimate'].includes(kind))?'Введите число':(renderKind>=0?renderKind===8:kind==='date')?'Введите дату':'Введите ответ')+'"'+disabled+'></label>'+
 '<button class="btn btn-dark rich-send" type="button" data-submit-rich'+disabled+'>Отправить ответ →</button>';
 if(renderKind>=0?renderKind===4:kind==='hotspot')return '<p class="muted-small">Нажмите на нужную область фотографии.</p><button type="button" id="richSpot" class="rich-hotspot"'+disabled+' aria-label="Выбрать точку на изображении">'+
 (typeof q.media_url==='string'&&/^https:\/\//i.test(q.media_url)?'<img src="'+esc(q.media_url)+'" alt="Изображение для поиска точки" draggable="false">':'<span>Изображение не указано</span>')+
 '<span class="rich-marker" id="richMarker" hidden>+</span></button><button type="button" class="btn btn-dark rich-send" data-submit-rich'+disabled+'>Подтвердить точку →</button>';
 return '<div class="option-list'+(options.some(option=>typeof option==='string'&&option.length>36)?' has-long-options':'')+'">'+options.map((option,i)=>{
  const opt=richK?richK.rich_option(+(q._phase==='question'),+(q._phase==='result'),+Array.isArray(q._allowedIndices),+(Array.isArray(q._allowedIndices)&&q._allowedIndices.includes(i)),+(i===Number(q.correct)),+(Number.isInteger(q._picked)&&q._picked===i)):0;
  let classes='option';if(richK?(opt&2):(q._phase==='result'&&i===Number(q.correct)))classes+=' correct';
  const picked=richK?!!(opt&4):q._phase==='question'&&Number.isInteger(q._picked)&&q._picked===i;
  if(picked)classes+=' is-picked';
  const frozen=richK?!!(opt&1):q._phase==='question'&&Array.isArray(q._allowedIndices)&&!q._allowedIndices.includes(i);
  if(frozen)classes+=' is-penalty-frozen';
  const pickedStyle=picked?' style="background-color:#eef0f3!important;border-color:#b9bec8!important;color:#282638!important;transition:none!important;"':'';
  return '<button type="button" class="'+classes+'" data-answer="'+i+'" aria-pressed="'+(picked?'true':'false')+'"'+pickedStyle+(frozen?' disabled aria-label="Вариант заморожен" data-penalty-frozen="true"':disabled)+'><span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+flagOptionHtml(option,i)+'</span></button>';
 }).join('')+'</div>';
}
function gameRichResult(q){
 const k=q.kind||'single',s=q.solution||{},rk=richViewKind(k,false);
 if(rk>=0?rk===9:k==='poll')return 'Голосование завершено.';
 if(rk>=0?rk===1:k==='multi')return 'Правильные варианты: '+(s.correct_indices||[]).map(i=>(q.options||[])[i]).join(', ');
 if(rk>=0?rk===2:k==='match')return 'Соответствия: '+(q.options||[]).map((x,i)=>x+' → '+((s.matches||[])[i]||'—')).join('; ');
 if(rk>=0?rk===3:['order','sequence'].includes(k))return 'Верный порядок: '+(s.order||[]).join(' → ');
 if(rk>=0?(rk===5||rk===7||rk===8):['text','riddle','puzzle','blitz','number','date','estimate'].includes(k))return 'Правильный ответ: '+(s.answer||'—');
 if(rk>=0?rk===4:k==='hotspot')return 'Верная область отмечена ведущим.';
 return 'Правильный ответ: '+flagOptionAnswer((q.options||[])[Number(q.correct)]);
}
function personalResults(s,final=false){
 const metrics=s.public_stats||{};
 const teams=metrics.teams||s.teams||[],players=metrics.players||[];
 const stats=metrics.question_stats||[];
 const intro=final?'<div class="player-final-metrics"><span>'+QwizStage.countLabel(teams.length,{one:'команда',few:'команды',many:'команд'})+'</span><span>'+QwizStage.countLabel(teams.reduce((n,t)=>n+Number(t.members??t.players??0),0),{one:'участник',few:'участника',many:'участников'})+'</span><span>'+QwizStage.countLabel(Number(s.total||stats.length||0),{one:'вопрос',few:'вопроса',many:'вопросов'})+'</span></div>':'';
 return '<section class="personal-results'+(final?' player-final-results':'')+'">'+intro+
 '<h2>'+(final?'Рейтинг команд':'Скорость команд')+'</h2>'+
 (teams.length?(final?QwizStage.rankingList(teams,{isTeam:true,showTime:true}):QwizStage.teams(teams,{full:true,ranked:true})):'<p>Пока нет команд</p>')+
 '<h2>Личный рейтинг</h2>'+
 (players.length?(final?QwizStage.rankingList(players,{showCorrect:true}):QwizStage.leaderboard(players,10)):'<p>Пока нет результатов игроков</p>')+
 (final&&stats.length?QwizStage.questionStats(stats):'')+'</section>';
}
function roundScorePanel(view,title,final=false,endsAt=null){
 const rows=view?.teams||[],players=view?.players||[],reward=view?.reward||null;
 const arcade=['tug','rocket','captain','blitz','sequence_memory'].includes(view?.mode);
 const metricUnit=String(view?.metric_unit||'результат');
 const modeTitle=QwizStage.miniGameRules[view?.mode]?.title;
 const modeSubtitle=view?.mode==='blitz'?'Русская рулетка · продолжение игры':view?.mode==='captain'?'Дуэль капитанов · найденные пары':view?.mode==='tug'?'Тап-баттл · нажатия команды':modeTitle;
 const unitFor=isTeam=>String((isTeam?view?.team_unit:view?.player_unit)||'баллов');
 const fmtScore=x=>Number(x||0).toLocaleString('ru-RU',{maximumFractionDigits:0});
 const fmtMetric=x=>Number(x||0).toLocaleString('ru-RU',{notation:'compact',maximumFractionDigits:1});
 const value=(x,isTeam)=>arcade&&view.mode!=='blitz'?'<span class="round-performance">'+fmtMetric(x.metric)+' <small>'+esc(metricUnit)+'</small></span>':
  '<span class="round-question-points">'+fmtScore(x.score)+' <small>'+esc(unitFor(isTeam))+'</small></span>';
 const rowset=(a,isTeam)=>{
  if(!a.length)return '<p class="small-help">Результаты обрабатываются сервером</p>';
  const myRef=isTeam?ctx.room?.me?.team_id:ctx.room?.me?.id;
  const mobile=window.innerWidth<=680;
  const indices=mobile&&!isTeam?a.map((_,i)=>i).slice(0,3):a.map((_,i)=>i);
  const ownIndex=a.findIndex(x=>x.id===myRef);
  if(mobile&&!isTeam&&ownIndex>=3)indices.push(ownIndex);
  return '<ol class="round-score-list'+(isTeam?' team-matrix" style="--matrix-cols:'+QwizStage.matrixCols(a.length):'')+'">'+indices.map(i=>{
    const x=a[i],self=x.id===myRef,place=QwizStage.explicitRank(x.rank,i);
    return '<li class="'+(self?'is-mine':'')+(place===1?' is-leader':'')+(place<=3?' result-medal-'+place:'')+'"><span class="round-rank">'+place+
      '</span><strong>'+esc(x.nickname||x.name||'Участник')+(self?'<small class="round-own-label">'+(isTeam?'Ваша команда':'Вы')+'</small>':'')+'</strong><b>'+
      value(x,isTeam)+'</b></li>';
   }).join('')+'</ol>'+
   (mobile&&a.length>indices.length?'<p class="round-more-count">Ещё в рейтинге: '+(a.length-indices.length)+'</p>':'');
 };
 const myId=ctx.room?.me?.id,myTeamId=ctx.room?.me?.team_id;
 const myIndex=players.findIndex(x=>x.id===myId),teamIndex=rows.findIndex(x=>x.id===myTeamId);
 const team=teamIndex>=0?rows[teamIndex]:null,individual=myIndex>=0?players[myIndex]:null;
 const highlight=individual||team?'<div class="round-self-summary" aria-label="Ваши результаты">'+
  (team?'<div><span>ВАША КОМАНДА · '+QwizStage.explicitRank(team.rank,teamIndex)+' МЕСТО</span><strong>'+(arcade&&view.mode!=='blitz'?fmtMetric(team.metric):fmtScore(team.score))+'</strong><small>'+esc(arcade&&view.mode!=='blitz'?metricUnit:unitFor(true))+'</small></div>':'')+
  (individual?'<div><span>ВАШ РЕЗУЛЬТАТ · '+QwizStage.explicitRank(individual.rank,myIndex)+' МЕСТО</span><strong>'+(arcade&&view.mode!=='blitz'?fmtMetric(individual.metric):fmtScore(individual.score))+'</strong><small>'+esc(arcade&&view.mode!=='blitz'?metricUnit:unitFor(false))+'</small></div>':'')+
  '</div>':'';
 const rewardBanner=reward?'<div class="round-reward-banner is-'+(reward.tone==='harm'?'harm':'boost')+'"><strong>'+(reward.tone==='harm'?'Командный штраф':'Командный бонус')+' · '+esc(reward.title)+'</strong>'+
  '<p>Команда: '+esc(reward.target)+'. Эффект действует в следующем раунде.</p></div>':'';
 return '<section class="round-results-page'+(arcade?' is-arcade':'')+(final?' is-final':'')+'">'+
  '<span class="eyebrow">'+(final?'ИГРА ЗАВЕРШЕНА':modeTitle?'МИНИ-ИГРА ЗАВЕРШЕНА':'КОМАНДНЫЙ И ЛИЧНЫЙ РЕЙТИНГ')+'</span>'+
  '<h1>'+esc(modeTitle?'Итоги мини-игры':title||'Результаты')+'</h1>'+
  (modeSubtitle?'<p class="round-results-note">'+esc(modeSubtitle)+'</p>':'')+highlight+
  rewardBanner+'<div class="round-results-grid"><section><h2>Команды <small>'+rows.length+'</small></h2>'+rowset(rows,true)+'</section>'+
  '<section><h2>Участники <small>'+players.length+'</small></h2>'+rowset(players,false)+'</section></div>'+
  (!final?'<p class="round-results-next" id="playerNextStatus" role="status">'+
    (endsAt&&remaining(endsAt)>0?'Следующая карточка через <strong id="playerResultCountdown">'+remaining(endsAt)+'</strong> сек.':'Ожидаем перехода от сервера…')+'</p>':'')+'</section>';
}
function roundIntroMarkup(s){
 const mode=s.activity?.settings?.arcade_mode||s.activity?.settings?.queued_settings?.arcade_mode;
 if(QwizStage.miniGameRules[mode])return QwizStage.miniRulesMarkup(mode,remaining(s.ends_at),'playerCountdown');
 const {title,art:drawing}=QwizStage.roundPresentation(s);
 return '<section class="game-empty round-intro" aria-label="Представление раунда">'+
 '<div class="round-intro-symbol" aria-hidden="true">'+drawing+'</div><div class="eyebrow">СЛЕДУЮЩИЙ РАУНД</div>'+
 '<h1>'+esc(title)+'</h1><p>Подготовьтесь к новому испытанию</p>'+
 '<strong class="round-intro-count" data-round-intro-count><span id="playerCountdown">'+(remaining(s.ends_at)>0?remaining(s.ends_at):'')+'</span>'+(remaining(s.ends_at)>0?' сек.':' Начинаем!')+'</strong></section>';
}
function sharedGameStartMarkup(s){
 const countdown=remaining(s.ends_at);
 const names=(s.teams||[]).map(t=>t.name).filter(Boolean);
 const roster=names.slice(0,5).map(name=>'<span>'+esc(name)+'</span>').join('')+
  (names.length>5?'<span>Ещё команд: '+(names.length-5)+'</span>':'');
 return '<section class="game-empty round-intro shared-game-start" aria-label="Общее начало игры" data-start-stage="intro">'+
  '<span class="start-kicker">КВИЗ-ПРИЗ · КОМАНДНОЕ ИСПЫТАНИЕ</span>'+
  '<div class="welcome-orbit" aria-hidden="true"><span>✦</span><span>★</span><span>✧</span></div>'+
  '<h1>'+esc(s.activity?.title||'Начало игры')+'</h1>'+
  '<p class="start-subtitle">Все команды начинают одновременно. Приготовьтесь к первому раунду.</p>'+
  '<div class="start-countdown-label">ДО НАЧАЛА</div>'+
  '<strong class="start-countdown" data-round-intro-count><span id="playerCountdown">'+(countdown||'0')+'</span><small>сек.</small></strong>'+
  '<div class="welcome-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>'+
  (roster?'<div class="start-team-list" aria-label="Команды игры">'+roster+'</div>':'')+
  '</section>';
}
let lobbyActionBusy=false;
window.QwizLobbyAction=async (action,input={})=>{
 if(lobbyActionBusy||!ctx.room?.room_id||!ctx.client)return;
 if(ctx.room.host===true){notice('gameNotice','Войдите повторно как участник, а не как преподаватель.','error');return;}
 lobbyActionBusy=true;
 try{
  const {error}=await ctx.client.rpc('qwiz_lobby_action',{p_room:ctx.room.room_id,p_action:action,p_input:input});
  if(error)throw error;
  signal('team');await refreshRoom(false);
  notice('gameNotice',action==='claim'?'Вы капитан. Ждём остальных.':action==='rename'?'Название команды изменено.':action==='elect'?'Голос принят.':'Новый капитан назначен.');
 }catch(error){notice('gameNotice',error.message||'Не удалось выполнить действие','error')}
 finally{lobbyActionBusy=false;}
};
function paintCaptainTimers(){
 const lb=ctx.room?.team_lobby;if(!lb?.captain_started_at||lb.captains_ready)return;
 const secs=Math.max(0,Math.floor((Date.now()+(ctx.clockOffset||0)-Date.parse(lb.captain_started_at))/1000));
 for(const el of document.querySelectorAll('[data-captain-elapsed]'))el.textContent=String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
}
setInterval(paintCaptainTimers,1000);
function renderGame(){if(ctx.mode!=='game'||!ctx.room)return;const s=ctx.room;const route=sceneK?sceneK.scene_route(0,phaseNumber(s.phase),+!!s.team_lobby,+!!s.roulette_skip,+!!s.question):0;const el=$('gameContent');
 if(!window.QwizNoiseRound?.isNoise(s))window.QwizNoiseRound?.stop('player');
 if(!el.dataset.cinemaManaged&&QwizStage.holdCinema(el,s.room_id||s.code,s.index,s.phase,renderGame)){
  for(const btn of el.querySelectorAll('[data-answer],[data-submit-rich]'))btn.disabled=true;
  const note=el.querySelector('.player-answer-confirmation');if(note&&!note.classList.contains('success')&&note.textContent!=='Приём ответов завершён. Отрывок продолжается.')note.textContent='Приём ответов завершён. Отрывок продолжается.';
  return;
 }
 delete el.dataset.cinemaHold;if(s.phase==='question'&&s.cinema_wait_until)el.dataset.cinemaManaged='true';else delete el.dataset.cinemaManaged;const me=s.me;const myTeam=(s.teams||[]).find(t=>t.id===me?.team_id);
 const badge=$('playerRoomAvatar'),portrait=typeof me?.avatar==='string'&&/^fauna-(?:0[1-9]|[1-4][0-9]|50)$/.test(me.avatar)?me.avatar:'';
 if(badge&&badge.dataset.avatar!==portrait){
  badge.dataset.avatar=portrait;badge.hidden=!portrait;
  badge.innerHTML=portrait?QwizTeams.avatar(portrait):'';
 }
 text('playerGameTitle',s.title);const lf=livePlayerKernel?liveLobby(s,myTeam):0;const hideScoreboard=livePlayerKernel?!!(lf&1):['random','election'].includes(s.team_lobby?.mode)&&!s.team_lobby.confirmed;
 text('playerTeamName',hideScoreboard?'Команда появится после подтверждения':myTeam?.name||'Команда пока не назначена');
 const scoreboard=hideScoreboard?'':teamMarkup(s.teams);
 if(ctx.playerScoreboardMarkup!==scoreboard){$('playerScoreboard').innerHTML=scoreboard;ctx.playerScoreboardMarkup=scoreboard;}
 QwizTeams.playerPanel($('playerTeamPanel'),s);
 // Random team creation uses one single full-height scene; the legacy header
 // previously repeated the infinity icon or team-confirmation panel above it.
 $('playerTeamPanel').hidden=livePlayerKernel?!!(lf&2):s.phase==='lobby'&&(['random','election'].includes(s.team_lobby?.mode)||(s.team_lobby?.mode==='captain'&&!s.team_lobby?.captains_ready));
 const cue=s.phase+':'+s.index;if(cue!==ctx.gameCue){ctx.gameCue=cue;if(s.phase==='result')QwizStage.audio.play('reveal');else if(s.phase==='finished')QwizStage.audio.play(s.activity?.sound||'fanfare');else if(s.phase==='question')QwizStage.audio.play('pop')}
 $('playerTeamProgress').hidden=true;
 window.QwizArcade?.syncWallet(s,ctx);
 const renderKey=[s.code,s.index,s.phase,questionGeneration(s),s.activity?.type,s.activity?.title,s.activity?.settings?.arcade_mode,s.activity?.settings?._noise_attempt,s.activity?.settings?.queued_settings?.arcade_mode,s.activity?.settings?.round_card,s.activity?.settings?.queued_kind,s.activity?.icon,s.round_results?.mode, s.phase==='intermission'&&s.activity?.type==='round_stats'?JSON.stringify(s.round_results||null):'', s.phase==='result'?JSON.stringify(s.answer||null):'', ['result','finished'].includes(s.phase)?JSON.stringify(s.public_stats||null):'',s.has_answer,s.eligible,s.roulette_skip,JSON.stringify(s.penalty||null),s.total,s.question?.kind,s.question?.prompt,s.paused,me?.team_id,s.question?.kind==='video'?!!s.ends_at:'',s.team_lobby?.mode,s.team_lobby?.team_count,s.team_lobby?.confirmed,s.team_lobby?.captain_count,s.team_lobby?.captains_ready,s.team_lobby?.my_captain,s.team_lobby?.can_vote,s.team_lobby?.my_vote,s.phase==='lobby'?myTeam?.name:'',
  s.phase==='lobby'&&s.team_lobby?.mode==='election'?JSON.stringify(s.team_lobby?.candidates||[]):''].join(':');
 if(ctx.gameRenderKey===renderKey)return;
 ctx.gameRenderKey=renderKey;
 QwizStage.cancelAssemblyDrag?.(el);
 if((!s.has_answer||s.phase!=='question')&&$('gameNotice').classList.contains('success'))notice('gameNotice','');
 if(s.phase!=='intermission'||!window.QwizArcade?.isArcade(s.activity)||s.roulette_skip)window.QwizArcade?.stop('player');
  if(s.phase!=='intermission'||s.activity?.settings?.arcade_mode!=='russia_map')window.QwizGeo?.stop('player');
 if(sceneK?route===1:s.phase==='lobby'&&s.team_lobby){
  const lb=s.team_lobby;
  if(livePlayerKernel?(lf&4):(lb.mode==='election'&&lb.confirmed)){
   const candidates=Array.isArray(lb.candidates)?lb.candidates:[];
   const form=el.querySelector('[data-captain-election]');
   const local=form?.dataset.room===s.code&&form.dataset.team===String(me?.team_id)?form.querySelector('select')?.value:'';
   const choice=candidates.some(c=>String(c.id)===local)?local:lb.my_vote||'';
   const title=lb.captains_ready?'Капитаны избраны':myTeam?'Выборы капитана':'Подключение к команде';
   const desc=lb.captains_ready?'Ждите начала игры.':lb.can_vote?'Капитану нужно больше половины голосов. До выбора голос можно изменить.':
    myTeam?'Голосование в вашей команде закрыто или недоступно. Ждём остальных.':'Преподаватель распределяет участников.';
   el.innerHTML='<section class="player-captain-election" aria-label="'+esc(title)+'"><p class="eyebrow">'+esc(myTeam?.name||'КВИЗ-ПРИЗ')+'</p>'+
    '<h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p>'+
    ((livePlayerKernel?(lf&2048):lb.can_vote)&&candidates.length?'<form data-captain-election data-room="'+esc(s.code)+'" data-team="'+esc(me?.team_id)+'"><label>За кого голосуете<select required><option value="">Выберите участника</option>'+
      candidates.map(c=>'<option value="'+esc(c.id)+'" '+(String(c.id)===String(choice)?'selected':'')+'>'+esc(c.name)+'</option>').join('')+
      '</select></label><button type="submit" class="team-invite-button">'+(lb.my_vote?'Изменить голос':'Проголосовать')+'</button></form>':'')+
    '<p class="small-help">Капитаны: '+(Number(lb.captain_count)||0)+' из '+(Number(lb.team_count)||0)+'</p></section>';
   const ballot=el.querySelector('[data-captain-election]');
   if(ballot)ballot.onsubmit=e=>{
    e.preventDefault();
    const id=ballot.querySelector('select').value;
    if(livePlayerKernel?livePlayerKernel.player_ballot(+!!id,+(id===String(lb.my_vote||'')),+candidates.some(c=>String(c.id)===id)):(id&&id!==String(lb.my_vote||'')&&candidates.some(c=>String(c.id)===id)))void window.QwizLobbyAction('elect',{player_id:id});
   };
   text('playerStatus',title);return;
  }
  let title='',desc='';
  if(livePlayerKernel?(lf&8):(['random','election'].includes(lb.mode)&&!lb.confirmed)){title='Создаю команды';desc='Все участники подключаются по одному QR-коду. Преподаватель распределит команды и подтвердит составы.';}
  else if(livePlayerKernel?(lf&16):(lb.mode==='captain'&&!lb.captains_ready)){title='Выбираем капитанов';desc='Назначено '+lb.captain_count+' из '+lb.team_count+'. Время с первого выбора: <strong data-captain-elapsed="'+esc(lb.captain_started_at||'')+'">00:00</strong>';}
  else if(livePlayerKernel?(lf&64):lb.mode==='captain'){title=(livePlayerKernel?(lf&32):lb.my_captain)?'Вы капитан!':'Собираем команды';desc=(livePlayerKernel?(lf&32):lb.my_captain)?'Покажите QR-код остальным участникам, чтобы они присоединились к вашей команде.':'Сканируйте QR одного из капитанов, чтобы присоединиться к команде.';}
  else {title='Идите к своей команде';desc='Ваша команда: '+esc(myTeam?.name||'ожидание распределения')+'. Команды показаны на общем экране.';}
  const complete=livePlayerKernel?!!(lf&128):lb.confirmed||lb.captains_ready;
   const captainQr=livePlayerKernel?!!(lf&256):lb.mode==='captain'&&lb.captains_ready&&lb.my_captain&&myTeam;
  const checkSvg='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 32l12 12L51 19" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const confirmCard=complete&&myTeam?'<div class="team-confirm-card"><span class="team-confirm-emoji" aria-hidden="true">'+QwizStage.icon(myTeam,true)+'</span><div><small>ВАША КОМАНДА</small><strong>'+esc(myTeam.name)+'</strong></div></div>':'';
   el.innerHTML='<section class="player-team-building'+(complete?' is-complete':'')+(captainQr?' is-captain-qr':'')+'" aria-label="'+esc(title)+'">'+
   (captainQr?'':confirmCard)+
   '<div class="team-building-center">'+(captainQr?'<div class="captain-scene-head">'+confirmCard:'')+'<span class="eyebrow">КВИЗ-ПРИЗ · КОМАНДЫ</span>'+(captainQr?'</div>':'')+
   (captainQr?'<div class="captain-qr-image captain-scene-qr" role="img" aria-label="QR-код вашей команды"></div>':'<div class="team-building-glow" aria-hidden="true">'+(complete?checkSvg:'<svg class="team-infinity-svg" viewBox="0 0 240 146" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="infinityLavender" x1="24" y1="0" x2="220" y2="150"><stop stop-color="#7c3ee6"/><stop offset="1" stop-color="#a34af4"/></linearGradient></defs><path d="M120 74C97 39 75 24 51 24 23 24 12 48 12 73c0 30 15 48 42 48 28 0 50-27 66-47Zm0 0c24-34 47-50 69-50 27 0 40 20 40 47 0 29-17 50-42 50-27 0-48-22-67-47Z" stroke="url(#infinityLavender)" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/></svg>')+'</div>')+
   (captainQr?'<div class="captain-scene-foot">':'')+'<h1>'+title+'</h1><p>'+desc+'</p>'+(captainQr?'</div>':'')+
   ((livePlayerKernel?(lf&512):(lb.mode==='captain'&&!lb.captains_ready&&lb.can_claim&&!lb.my_captain))?'<button type="button" class="player-captain-claim-button" data-claim-captain>Я капитан</button>':'')+
   ((livePlayerKernel?(lf&1024):(lb.mode==='captain'&&!lb.captains_ready&&lb.my_captain))?'<div class="player-captain-confirmation">Вы зарегистрированы как капитан. Ожидаем остальных.</div>':'')+
   '</div></section>';
  if(captainQr)QwizTeams.qr(el.querySelector('.captain-scene-qr'),QwizTeams.url(s.code,myTeam.id,me.id),256);
   const claim=el.querySelector('[data-claim-captain]');if(claim)claim.addEventListener('click',()=>window.QwizLobbyAction?.('claim',{}));
  text('playerStatus',title);return;
 }
 if(sceneK?route===2:s.phase==='lobby'){el.innerHTML='<section class="game-empty game-lobby-wait" aria-label="Ожидание начала игры">'+
 '<div class="lobby-ambient" aria-hidden="true"></div>'+
 '<div class="lobby-signal" aria-hidden="true">'+
 '<span class="lobby-signal-ring ring-outer"></span><span class="lobby-signal-ring ring-inner"></span>'+
 '<span class="lobby-signal-axis axis-horizontal"></span><span class="lobby-signal-axis axis-vertical"></span>'+
 '<span class="lobby-signal-node node-n"></span><span class="lobby-signal-node node-e"></span>'+
 '<span class="lobby-signal-node node-s"></span><span class="lobby-signal-node node-w"></span>'+
 '<span class="lobby-signal-center"><span class="lobby-signal-spark"></span></span></div>'+
 '<div class="eyebrow lobby-room-code">КОМНАТА '+esc(s.code)+'</div>'+
 '<h1>Скоро начнём!</h1><p>Команды собираются. Игра откроется одновременно для всех участников.</p>'+
 '<div class="lobby-team-chip"><span class="lobby-team-dot" aria-hidden="true"></span>'+esc(myTeam?.name||'Ожидание команды')+'</div>'+
 '<div class="lobby-progress" aria-label="Ожидание старта"><span></span></div>'+
 '<p class="lobby-people" role="status">Ожидайте сигнала преподавателя</p></section>';
 text('playerStatus','Подключён. Ожидайте начала.');return}
 if(sceneK?route===3:s.phase==='finished'){el.innerHTML='<div class="game-empty player-finale-screen"><div class="eyebrow">ИГРА ЗАВЕРШЕНА</div><h1>Итоги всей игры</h1><p>Общий зачёт команд и участников</p>'+personalResults(s,true)+'</div>';text('playerStatus','Игра завершена.');return}
 if(sceneK?route===4:s.roulette_skip){
  window.QwizArcade?.stop('player');window.QwizGeo?.stop('player');
  el.innerHTML='<section class="roulette-skip" aria-label="Пропуск раунда"><div class="roulette-skip-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="17" stroke="currentColor" stroke-width="2.5"/><path d="M17 17l14 14m0-14L17 31" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></div><div class="eyebrow">РУССКАЯ РУЛЕТКА · ПАУЗА</div><h1>Ты убит</h1><p>Результат предыдущего испытания. После этого раунда вы автоматически вернётесь в игру.</p><strong id="rouletteSkipClock">'+(s.ends_at?remaining(s.ends_at)+' сек.':'Ожидайте следующего раунда')+'</strong></section>';
  text('playerStatus','Вы наблюдаете. Следующий раунд будет доступен автоматически.');return;
 }
 const question=s.question;
 if(sceneK?route===5:s.phase==='intermission'){
  const masks=sceneK?sceneK.scene_activity(0,activityNumber(s.activity?.type)):0;if(sceneK?(masks&1):s.activity?.type==='intro'){
   el.innerHTML=sharedGameStartMarkup(s);
   text('playerStatus','Игра начинается одновременно на всех экранах.');
   return;
  }
  if(sceneK?(masks&2):s.activity?.type==='card_intro'){
   el.innerHTML=roundIntroMarkup(s);text('playerStatus','Заставка следующей игры.');return;
  }
  if(window.QwizNoiseRound?.isNoise(s)){QwizStage.audio.stop();window.QwizNoiseRound.mount('player',el,s,ctx.client);text('playerStatus','Замер шума · аудио не записывается');return;}
  if(window.QwizGeo?.mountPlayer(el,s,{client:ctx.client})){
     text('playerStatus','Карта России: индивидуальные задания сохраняются на сервере.');return;
   }
   if(window.QwizArcade?.mountPlayer(el,s,ctx)){
    text('playerStatus','Командное испытание. Зарабатывайте бонусы для следующего раунда.');return;
  }
   if(sceneK?(masks&4):s.activity?.type==='round_stats'){
    el.innerHTML=roundScorePanel(s.round_results,'Итоги раунда',false,s.ends_at);text('playerStatus','Следующий этап начнётся автоматически.');return;
  }
  const type=s.activity?.type||'break';
   const hasStandings=sceneK?!!(masks&8):['team_stats','player_stats'].includes(type);
   el.innerHTML=hasStandings?
     '<div class="game-empty game-statistics-panel"><span class="eyebrow">РЕЗУЛЬТАТЫ РАУНДА</span><h1>'+esc(s.activity?.title||'Рейтинг')+'</h1>'+
     '<p>Следующий этап начнётся автоматически после показа результатов.</p>'+
     personalResults(s,true)+'</div>':
     '<div class="game-empty"><div class="eyebrow">ДОПОЛНИТЕЛЬНАЯ АКТИВНОСТЬ</div><h1>'+esc(s.activity?.title||'Перерыв')+'</h1><p>Переход к следующему этапу произойдёт автоматически.</p></div>';
   text('playerStatus','Ожидаем продолжения.');
   return;
 }
 if(sceneK?route===6:s.phase==='countdown'){
   el.innerHTML=roundIntroMarkup(s);
   text('playerStatus','Общий обратный отсчёт перед раундом.');
   // The projector releases promptly; players use a staggered fallback to avoid a simultaneous 40-client burst.
   return;
 }
 if(sceneK?route===7:!question){el.innerHTML='<p class="placeholder">Ожидаем вопрос.</p>';return}
 const time=remaining(s.ends_at);
 const done=!!s.has_answer;const eligible=s.eligible!==false;const presentation=sceneK?sceneK.scene_player(phaseNumber(s.phase),+!!s.paused,+done,+eligible,+(time===0),+!!cinemaAnswerOpen(s),+!!me?.team_id,Number(me?.entry_question),Number(s.index)):0;const locked=sceneK?!!(presentation&1):s.phase!=='question'||done||(time===0&&!cinemaAnswerOpen(s))||!eligible||!!s.paused;
 const richKind=question.kind||'single';
 const richLocked=locked;
 const picked=ctx.pickedAnswer?.room_id===s.room_id&&ctx.pickedAnswer?.index===s.index
  ?ctx.pickedAnswer.choice:null;
 let optsMarkup=gameRichMarkup({...question,_phase:s.phase,_picked:picked,_allowedIndices:s.penalty?.allowed_indices},richLocked);
 let interactive='';
 if(richKind==='hotspot'&&s.phase==='question'){interactive=optsMarkup.match(/<button type="button" id="richSpot"[\s\S]*?<\/button>/)?.[0]||'';optsMarkup=optsMarkup.replace(interactive,'').replace(/<p class="muted-small">[\s\S]*?<\/p>/,'')}
 const hint=s.phase==='question'?(optsMarkup.match(/^<p class="muted-small">[\s\S]*?<\/p>/)?.[0]||''):'';
 if(hint)optsMarkup=optsMarkup.slice(hint.length);
 const clip=richKind==='video'?(s.phase!=='question'?'':QwizStage.videoMarkup(null,'rich-media',question.illustration_url,true)):
  richKind==='audio'?QwizStage.audioMarkup(question.media_url,'rich-media'):'';
 const media=clip||QwizStage.rutubeSegment(question.media_url)?'':QwizStage.illustration(question,s.answer,interactive);
 const markup='<div class="player-question-top"><span class="eyebrow">Вопрос '+(s.index+1)+' / '+s.total+'</span>'+QwizStage.clockMarkup(s,'playerTimer')+'</div><div class="player-question-layout"><div class="player-prompt">'+media+'<h1>'+QwizStage.promptContent(question.prompt)+'</h1>'+clip+hint+'</div><div class="player-responses">'+
 (s.phase==='question'&&s.penalty?.kind?'<p class="player-penalty" role="status"><strong>'+ (s.penalty.kind==='blind_zone'?'Слепая зона':'Туман времени')+'</strong><span>'+ (s.penalty.kind==='blind_zone'?'Доступны только два случайных варианта; остальные заморожены.':'Время ответа вашей команды сокращено на 25%.')+'</span></p>':'')+
 (s.paused&&s.phase==='question'?'<p class="notice" role="status">Игра на паузе. Отправка ответов временно недоступна.</p>':'')+
 (s.phase==='result'?'<section class="player-answer answer-reveal" role="status"><span>'+(richKind==='poll'?'ИТОГ ГОЛОСОВАНИЯ':'ПРАВИЛЬНЫЙ ОТВЕТ')+'</span>'+
 (QwizStage.correctFlagMarkup(question,s.answer)
   ?QwizStage.correctFlagMarkup(question,s.answer)
   :typeof s.answer?.image_url==='string'&&/^https:\/\//i.test(s.answer.image_url)
     ?'<div class="result-flag-image"><img src="'+esc(s.answer.image_url)+'" alt="Правильный флаг государства" decoding="async"></div>'
     :'<h2>'+esc(s.answer?.text||gameRichResult(question).replace(/^Правильный ответ: /,''))+'</h2>')+
 (question.flag_assembly?'<p class="assembly-verdict" id="assemblyVerdict" role="status">Проверяем ваш ответ…</p>':'')+
 ((question.explanation||s.answer?.explanation)?'<p>'+esc(question.explanation||s.answer.explanation)+'</p>':'')+'</section>'+(question.flag_assembly?'':personalResults(s)):optsMarkup+'<p class="notice player-answer-confirmation'+(done?' success':'')+'" role="status" aria-live="polite">'+(done?'Ответ принят.':time===0&&!cinemaAnswerOpen(s)?'Приём ответов завершён.' :'')+'</p>')+'</div></div>';
 // Keep the same player mounted when the answer or timer state changes.
 const rutube=QwizStage.rutubeSegment(question.media_url);
 const sceneKey=s.phase==='question'&&(rutube||['audio','video'].includes(richKind)&&clip)
  ?JSON.stringify([s.room_id||s.code,s.index,richKind==='video'?question.illustration_url:question.media_url]):'';
 if(sceneKey&&sceneKey===el.dataset.cinemaKey&&el.querySelector('.player-prompt :is(.qwiz-rutube,.qwiz-question-audio,.qwiz-cinema-fallback,video)')){
  const blocks=document.createElement('template');blocks.innerHTML=markup;
  for(const sel of ['.player-question-top','.player-responses'])
   el.querySelector(sel)?.replaceWith(blocks.content.querySelector(sel));
 }else el.innerHTML=markup;
 el.dataset.cinemaKey=sceneKey;
 if(sceneKey&&rutube)QwizStage.stampCinema(el,s.room_id||s.code,s.index);
 if(question.flag_memory&&s.phase==='question'){
  const controls=el.querySelector('.option-list');if(controls)controls.setAttribute('data-memory-answer','');
 }
 if(s.phase==='result')el.querySelector('.player-answer')?.insertAdjacentHTML('beforeend',QwizStage.sourceLinks(s.answer));
 QwizStage.updateClock(s,ctx.clockOffset,document,'playerTimer',!s.paused);QwizStage.hydrateIllustrations(el);QwizStage.hydrateAssembly(el,question);
 if(ownsAnswerClaim(ctx.answerClaim))lockClaimControls(ctx.answerClaim);
 if(s.phase==='result'&&question.flag_assembly)void showAssemblyVerdict(s);
 text('playerStatus',sceneK?['Ваш ответ ещё не отправлен.','Игра приостановлена ведущим. Ожидайте продолжения.','Вы подключились во время игры. Участвуете со следующего вопроса.','Ожидайте распределения в команду.','Этот раунд не назначен вашей команде или участнику.','Результат открыт. Скоро следующий вопрос.','Ответ записан на сервере.'][presentation>>>1]:s.paused?'Игра приостановлена ведущим. Ожидайте продолжения.':!eligible?(me?.team_id&&Number(me.entry_question)>s.index?'Вы подключились во время игры. Участвуете со следующего вопроса.':!me?.team_id?'Ожидайте распределения в команду.':'Этот раунд не назначен вашей команде или участнику.'):s.phase==='result'?'Результат открыт. Скоро следующий вопрос.':done?'Ответ записан на сервере.':'Ваш ответ ещё не отправлен.');
}
async function showAssemblyVerdict(s){
 const slot=document.getElementById('assemblyVerdict'),client=ctx.client;
 const key=assemblyVerdictKey(s);
 let read=ctx.assemblyVerdictRead;const plan=richK?richK.verdict_request(+!!slot,+!!client,+!!key,+(read?.key===key),+(read?.client===client)):0;
 if(richK?plan===0:(!slot||!client||!key))return;
 if(richK?plan===2:(read?.key!==key||read.client!==client)){
  read={key,client,promise:requestAssemblyVerdict(client,s)};
  ctx.assemblyVerdictRead=read;
 }
 const current=()=>richK?!!richK.verdict_current(+(ctx.client===client),+(assemblyVerdictKey(ctx.room)===key),+!!slot.isConnected):ctx.client===client&&assemblyVerdictKey(ctx.room)===key&&slot.isConnected;
 try{
  const data=await read.promise;
  if(ctx.assemblyVerdictRead!==read||!current())return;
  const vf=richK?richK.verdict_state(+(data?.answered===true),+!!data?.correct,+(data?.correct===true)):0;
  slot.textContent=richK?['Вы не отправили ответ','Ваш ответ правильный','Ваш ответ неправильный'][vf&3]:data?.answered===true?(data.correct?'Ваш ответ правильный':'Ваш ответ неправильный'):'Вы не отправили ответ';
  slot.classList.toggle('is-correct',richK?!!(vf&4):data?.correct===true);
  slot.classList.toggle('is-wrong',richK?!!(vf&8):data?.answered===true&&data?.correct!==true);
 }catch{
  if(ctx.assemblyVerdictRead&&ctx.assemblyVerdictRead!==read)return;
  if(ctx.assemblyVerdictRead===read)ctx.assemblyVerdictRead=null;
  if(current())slot.textContent='Результат участника временно недоступен';
 }
}
async function requestAssemblyVerdict(client,s){
 const controller=new AbortController();
 let timer;
 try{
  const query=client.rpc('qwiz_my_question_result',{p_room:s.room_id,p_index:s.index});
  const {data,error}=await Promise.race([
   typeof query?.abortSignal==='function'?query.abortSignal(controller.signal):query,
   new Promise((_,reject)=>{timer=setTimeout(()=>{reject(Error('Ожидание результата истекло'));controller.abort();},5000);})
  ]);
  if(error)throw error;
  return data;
 }finally{if(timer!==undefined)clearTimeout(timer);}
}
function assemblyVerdictKey(s){
 return (richK?richK.verdict_key(+(s?.phase==='result'),+!!s?.question?.flag_assembly,+!!s?.room_id):s?.phase==='result'&&s.question?.flag_assembly&&s.room_id)
  ?JSON.stringify([s.room_id,s.index,s.me?.id??null]):null;
}
async function advance(action){const s=ctx.room;if(!s)return;busy($('host'+({start:'Start',reveal:'Reveal',next:'Next',finish:'Finish'})[action]),true);notice('hostNotice','');
 try{if(action==='finish'&&!confirm('Завершить эту игру?'))return;
  await rpc('qwiz_party_control',{p_room:s.room_id,p_action:action});signal('phase');await refreshRoom();if(action==='finish')tab('results');
 }catch(e){notice('hostNotice',e.message,'error')}finally{for(const b of ['hostStart','hostReveal','hostNext','hostFinish'])busy($(b),false)}}
async function assign(playerId,teamId){if(!ctx.room||ctx.room.phase!=='lobby')return;try{await rpc('org_next_assign',{p_room:ctx.room.room_id,p_player:playerId,p_team:teamId});signal('team');await refreshRoom()}catch(e){notice('hostNotice',e.message,'error')}}
const answerButtons='#gameContent [data-answer],#gameContent [data-submit-rich]';
const answerCheckingMessage='Проверяем, принят ли ответ…';
function matchesAnswerQuestion(claim,s=ctx.room){
 if(ackK)return !!claim&&!!s&&!!ackK.ack_scope(+(s.phase==='question'),+(s.room_id===claim.room),+(s.code===claim.code),+(s.index===claim.index),+(questionGeneration(s)===claim.generation),+(s.me?.id===claim.member),+(ctx.client===claim.client),+(ctx.roomCode===claim.boundCode),+(ctx.playerRoomUser===claim.user));
 return !!claim&&!!s&&s.phase==='question'&&s.room_id===claim.room&&s.code===claim.code&&s.index===claim.index&&
  questionGeneration(s)===claim.generation&&s.me?.id===claim.member&&ctx.client===claim.client&&ctx.roomCode===claim.boundCode&&ctx.playerRoomUser===claim.user;
}
function answerClaimScope({room,code,index,generation,member,boundCode,user,client}){return {room,code,index,generation,member,boundCode,user,client};}
function ownsAnswerClaim(claim){return !!claim&&ctx.answerClaim===claim&&matchesAnswerQuestion(claim);}
function clearAnswerClaim(claim=ctx.answerClaim){
 if(!claim||ctx.answerClaim!==claim)return;
 ctx.answerClaim=null;
 claim.controller.abort();
}
function lockClaimControls(claim){
 if(!ownsAnswerClaim(claim)||ctx.mode!=='game')return;
 for(const button of qa(answerButtons)){
  if(!claim.controls.has(button))claim.controls.set(button,button.disabled);
  busy(button,true);
 }
 if(claim.checking){
  const note=q('#gameContent .player-answer-confirmation');
  if(note&&note.textContent!==answerCheckingMessage)note.textContent=answerCheckingMessage;
 }
}
function reopenCheckedAnswer(claim){
 if(!ownsAnswerClaim(claim))return;
 clearAnswerClaim(claim);
 if(ctx.mode!=='game')return;
 const s=ctx.room, locked=ackK?!!ackK.ack_locked(+!!s.paused,+!!s.has_answer,+(s.eligible===false),+!navigator.onLine,+!!$('gameContent').dataset.cinemaHold,+!!cinemaAnswerOpen(s),+(remaining(s.ends_at)===0)):(s.paused||s.has_answer||s.eligible===false||!navigator.onLine||
  $('gameContent').dataset.cinemaHold||(!cinemaAnswerOpen(s)&&remaining(s.ends_at)===0));
 const memoryLocked=!!s.question?.flag_memory&&Date.parse(s.question.memory_until)>Date.now()+ctx.clockOffset;
 for(const [button,wasDisabled] of claim.controls){
  if(!button.isConnected)continue;
  button.removeAttribute('aria-busy');
  const cb=ackK?ackK.ack_control(+!!locked,+(button.dataset.answer!==undefined),+!!wasDisabled,+!!memoryLocked,+(button.dataset.penaltyFrozen==='true'),+!!s.question?.flag_assembly,+(button.dataset.submitRich!==undefined)):0;
  button.disabled=ackK?(cb===1||(cb===2&&!QwizStage.assemblyItems($('gameContent'),s.question))):(!!locked||Boolean(button.dataset.answer!==undefined&&(wasDisabled||memoryLocked||button.dataset.penaltyFrozen==='true'))||
    Boolean(s.question?.flag_assembly&&button.dataset.submitRich!==undefined&&!QwizStage.assemblyItems($('gameContent'),s.question)));
 }
 const note=q('#gameContent .player-answer-confirmation');
 if(note?.textContent===answerCheckingMessage)note.textContent='';
 if(remaining(s.ends_at)>0||cinemaAnswerOpen(s))notice('gameNotice',claim.error,'error');
 lockDisconnectedAnswers();
}
function startAnswerClaim(s){
 if(ctx.answerPending)return null;
 clearAnswerClaim();
 const claim={room:s.room_id,code:s.code,index:s.index,generation:questionGeneration(s),member:s.me?.id,boundCode:ctx.roomCode,user:ctx.playerRoomUser,
  client:ctx.client,controller:new AbortController(),controls:new Map(),checking:false};
 ctx.answerClaim=claim;
 lockClaimControls(claim);
 notice('gameNotice','');
 return claim;
}
async function completeAnswerClaim(claim,method,args,accept,ordinary=false){
 try{
  const result=await sendAnswerOnce(method,args,claim);
  const outcome=ackK?ackK.ack_response(+!!ownsAnswerClaim(claim),+(result?.accepted===true)):0;
  if(ackK?outcome===0:!ownsAnswerClaim(claim))return;
  if(ackK?outcome!==2:result?.accepted!==true)throw Error('Не удалось подтвердить ответ. Можно отправить его ещё раз.');
  accept();
  ctx.answerAck.scope=answerClaimScope(claim);
  clearAnswerClaim(claim);
  ctx.room.has_answer=true;ctx.gameRenderKey='';renderGame();
  if(ctx.mode==='game'){QwizStage.audio.play('accept');notice('gameNotice','');}
  // Reuse the phase-event read when a healthy socket reports early completion.
  // Keep a short, jittered backup in case the broadcast is late or lost.
  const timeLeft=Date.parse(ctx.room.ends_at)-Date.now()-ctx.clockOffset;
  if(ackK?ackK.ack_late_read(+!!ordinary,+(ctx.lastRealtimeStatus==='SUBSCRIBED'),+!!ctx.connectionStale,+!!ctx.reconnectRequiresState,+!!ctx.room.paused,timeLeft):(ordinary&&ctx.lastRealtimeStatus==='SUBSCRIBED'&&
     !ctx.connectionStale&&!ctx.reconnectRequiresState&&!ctx.room.paused&&timeLeft>2500)){
   scheduleRefresh(1700+Math.floor(Math.random()*800));
  }else void refreshRoom(false);
 }catch(e){
  if(!ownsAnswerClaim(claim))return;
  claim.error=claim.controller.signal.aborted?'Не удалось подтвердить ответ. Можно отправить его ещё раз.':e.message;
  claim.checking=true;
  lockClaimControls(claim);
  // Never resend on uncertainty. A read started after this failure (or any
  // authoritative positive receipt) resolves the claim; older false reads cannot.
  await refreshRoom(false);
  if(!ownsAnswerClaim(claim)||ctx.mode!=='game')return;
  if(ctx.room?.has_answer)notice('gameNotice','');
 }
}
async function submitAnswer(choice){
 const s=ctx.room;
 if(Array.isArray(s?.penalty?.allowed_indices)&&!s.penalty.allowed_indices.includes(choice))return;
 if($('gameContent').dataset.cinemaHold||(!cinemaAnswerOpen(s)&&remaining(s?.ends_at)===0))return;
 if(livePlayerKernel?!liveAnswerOK(s,true):(ctx.mode!=='game'||!s||s.phase!=='question'||s.paused||s.has_answer||s.eligible===false||ctx.answerPending))return;
 if(!navigator.onLine){updateConnectionHealth(false);return}
 if(ctx.connectionStale)updateConnectionHealth(false);
 const claim=startAnswerClaim(s);if(!claim)return;
 ctx.pickedAnswer={room_id:ctx.room.room_id,index:ctx.room.index,choice};
 const buttons=qa('#gameContent [data-answer]');
 buttons.forEach(x=>{
  const picked=Number(x.dataset.answer)===choice;
  x.classList.toggle('is-picked',picked);
  x.setAttribute('aria-pressed',String(picked));
  // Inline fallback also covers third-party/old theme CSS that overrides .option.
  for(const property of ['background-color','border-color','color']){
   if(picked)x.style.setProperty(property,{
    'background-color':'#eef0f3','border-color':'#b9bec8',color:'#282638'
   }[property],'important');
   else x.style.removeProperty(property);
  }
  if(picked)x.style.setProperty('transition','none','important');
  else x.style.removeProperty('transition');
 });
 const sentRoom=s.room_id,sentIndex=s.index;
 const form=livePlayerKernel?liveKind(s.question?.kind||'single',false):0;const ordinary=livePlayerKernel?!!(form&16):['single','boolean','flag','portrait','image'].includes(s.question?.kind||'single');
 const useLegacy=livePlayerKernel?!!livePlayerKernel.player_legacy(form,+!!claim.generation):ordinary&&!claim.generation;
 return completeAnswerClaim(claim,useLegacy?'org_next_answer':'qwiz_submit_answer',
  useLegacy?{p_room:sentRoom,p_choice:choice}:{p_room:sentRoom,p_payload:guardedChoice(claim,{index:choice})},
  ()=>{ctx.answerAck={room_id:sentRoom,index:sentIndex};},ordinary);
}
async function submitRichAnswer(){
 if($('gameContent').dataset.cinemaHold||(!cinemaAnswerOpen(ctx.room)&&remaining(ctx.room?.ends_at)===0))return;
 const s=ctx.room,q=s?.question;if(livePlayerKernel?!liveAnswerOK(s,q):(ctx.mode!=='game'||!s||!q||s.phase!=='question'||s.paused||s.has_answer||s.eligible===false||ctx.answerPending))return;if(!navigator.onLine){updateConnectionHealth(false);return}if(ctx.connectionStale)updateConnectionHealth(false);
 const kind=q.kind||'single',form=livePlayerKernel?liveKind(kind,q.flag_assembly)&15:0;let payload={};
 if(livePlayerKernel?form===6:q.flag_assembly){
  QwizStage.cancelAssemblyDrag?.($('gameContent'));
  const items=QwizStage.assemblyItems($('gameContent'),q);
  if(richK?richK.rich_check(6,+!!items,0,0,0,0,0)!==0:!items){notice('gameNotice','Сначала соберите весь флаг.','error');return}
  payload={items};
 }else if(livePlayerKernel?form===1:kind==='multi'){
  const indices=qa('#gameContent [data-multi]').filter(x=>x.checked).map(x=>Number(x.dataset.multi));
  const check=richK?richK.rich_check(1,1,indices.length,0,0,+(Array.isArray(s.penalty?.allowed_indices)&&indices.some(i=>!s.penalty.allowed_indices.includes(i))),1):0;
  if(richK?check===2:!indices.length){notice('gameNotice','Отметьте хотя бы один вариант.','error');return}
  if(richK?check===3:(Array.isArray(s.penalty?.allowed_indices)&&indices.some(i=>!s.penalty.allowed_indices.includes(i))))return;payload={indices};
 }else if(livePlayerKernel?form===2:kind==='match'){
  const rows=qa('#gameContent select.rich-match'),items=rows.map(x=>x.value===''?null:q.match_choices[Number(x.value)]);
  if(richK?richK.rich_check(2,1,items.length,0,+items.some(x=>x===null),0,1)!==0:items.some(x=>x===null)){notice('gameNotice','Заполните все соответствия.','error');return}
  payload={items};
 }else if(livePlayerKernel?form===3:['order','sequence'].includes(kind)){
  const rows=qa('#gameContent select.rich-order'),items=rows.map(x=>x.value===''?null:q.options[Number(x.value)]);
  if(richK?richK.rich_check(3,1,items.length,new Set(items).size,+items.some(x=>x===null),0,1)!==0:(items.some(x=>x===null)||new Set(items).size!==items.length)){notice('gameNotice','Каждый элемент должен быть выбран ровно один раз.','error');return}
  payload={items};
 }else if(livePlayerKernel?form===4:kind==='hotspot'){
  if(richK?richK.rich_check(4,+!!ctx.hotspotPoint,0,0,0,0,+(ctx.hotspotQuestion===s.code+':'+s.index))!==0:(!ctx.hotspotPoint||ctx.hotspotQuestion!==s.code+':'+s.index)){notice('gameNotice','Отметьте точку на картинке.','error');return}
  payload=ctx.hotspotPoint;
 }else{
  const textAnswer=$('richTextAnswer')?.value.trim();
  if(richK?richK.rich_check(5,+!!textAnswer,0,0,0,0,1)!==0:!textAnswer){notice('gameNotice','Введите ответ.','error');return}
  payload={text:textAnswer};
 }
 const claim=startAnswerClaim(s);if(!claim)return;
 return completeAnswerClaim(claim,'qwiz_submit_answer',{p_room:s.room_id,p_payload:guardedChoice(claim,payload)},
  ()=>{ctx.answerAck={room_id:s.room_id,index:s.index};});
}
function exportResults(){const s=ctx.room;if(!s)return;const rows=[['Место','Команда','Игроков','Очков'],...s.teams.slice().sort((a,b)=>b.score-a.score).map((x,i)=>[i+1,x.name,x.players,x.score])];const csv='\uFEFF'+rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(';')).join('\r\n');
 const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='org-party-'+s.code+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
async function copyInvite(){if(!ctx.roomCode)return;const invite=joinUrl(ctx.roomCode);try{await navigator.clipboard.writeText(invite);notice('hostNotice','Ссылка скопирована.','success')}catch{notice('hostNotice','Ссылка для приглашения: '+invite)}}
// Regular polls are only a fallback. If an event just confirmed a fresh
// snapshot for this room on this connection, keep the normal interval *from it*.
// Never use this delay for realtime, reconnect, deadline checks or answer reads.
function recentRoomReadDelay(state,now,cadence){
 if(ackK)return ackK.ack_read_delay(+(state.mode==='game'),+(state.roomCode===state.lastRefreshCode),+(state.connectionEpoch===state.lastRefreshEpoch),+!!state.reconnectRequiresState,+!!state.snapshotFailures,now-state.lastRefresh,cadence);
 if(state.mode!=='game'||state.roomCode!==state.lastRefreshCode||
    state.connectionEpoch!==state.lastRefreshEpoch||state.reconnectRequiresState||state.snapshotFailures)return 0;
 const age=now-state.lastRefresh;
 return age>=0&&age<cadence?cadence-age:0;
}
function roomPollOffset(random=Math.random){return Math.floor(Math.max(0,Math.min(0.999999,Number(random())||0))*20000)}
// A deadline can trigger at most one eager read per phase/client.
// The normal staggered poll remains the fallback if Realtime disconnects.
function deadlinePhaseKey(r){return r?[r.code,r.index,r.phase,r.activity?.type||'',r.ends_at||''].join(':'):null;}
 function scheduleDeadlineRefresh(delay=700){
 const r=ctx.room;
 if(ackK?!ackK.ack_deadline(+!!r,+!!ctx.roomCode,+!!ctx.connectionStale,+!!document.hidden,+!!navigator.onLine):(!r||!ctx.roomCode||ctx.connectionStale||document.hidden||!navigator.onLine))return;
 const key=deadlinePhaseKey(r);
 if(ctx.deadlineRefreshKey===key)return;
 ctx.deadlineRefreshKey=key;
 if(ctx.releaseTimer)clearTimeout(ctx.releaseTimer);
 ctx.releaseTimer=setTimeout(()=>{
  ctx.releaseTimer=null;
  if(ackK?ackK.ack_deadline_still(+(ctx.roomCode===r.code),+(deadlinePhaseKey(ctx.room)===key),+!!ctx.room?.paused,+!!ctx.connectionStale,+!!document.hidden,+!!navigator.onLine):(ctx.roomCode===r.code&&deadlinePhaseKey(ctx.room)===key&&!ctx.room?.paused&&!ctx.connectionStale&&!document.hidden&&navigator.onLine))refreshRoom(false);
 },delay+Math.floor(Math.random()*1500));
}
function updateClocks(){
 const r=ctx.room;const clock=sceneK?sceneK.scene_clock(0,+!!r,+!!document.hidden,phaseNumber(r?.phase),activityNumber(r?.activity?.type),+!!r?.roulette_skip,+!!r?.paused,+Number.isFinite(Date.parse(r?.ends_at))):0;if(sceneK?clock===0:document.hidden)return;
 if(sceneK?clock===1:ctx.room?.roulette_skip){const s=ctx.room;if(s.ends_at){const sec=remaining(s.ends_at);text('rouletteSkipClock',sec+' сек.');if(sec===0&&!s.paused)scheduleDeadlineRefresh(800);}return;}
 if(sceneK?clock===2:ctx.room?.paused){lockDisconnectedAnswers();return;}
 if(sceneK?clock===3:(ctx.room?.phase==='intermission'&&ctx.room?.activity?.type==='round_stats')){
  const remainingSeconds=remaining(ctx.room.ends_at);
  if(remainingSeconds>0)text('playerResultCountdown',remainingSeconds);
  else{const status=$('playerNextStatus');if(status)status.textContent='Ожидаем перехода от сервера…';scheduleDeadlineRefresh(800);}
  return;
 }
 if(sceneK?clock===4:(ctx.room?.phase==='intermission'&&['card_intro','intro'].includes(ctx.room?.activity?.type))){
  const seconds=remaining(ctx.room.ends_at);
  text('playerCountdown',seconds);
  if(seconds===0){
   const target=$('playerCountdown')?.closest('[data-round-intro-count]');
   if(target)target.classList.add('is-finished');
   scheduleDeadlineRefresh(800);
  }
  return;
 }
 if(sceneK?clock===5:ctx.room?.phase==='countdown'){
  const seconds=remaining(ctx.room.ends_at);text('playerCountdown',seconds);
  // RoomRead prefers the host/projector writer; a staggered player fallback
  // drives expired stages only when the phase broadcast has not arrived.
  if(seconds===0){const clock=$('playerCountdown');if(clock){const parent=clock.closest('[data-round-intro-count]');if(parent)parent.textContent='Начинаем!';}scheduleDeadlineRefresh(400);}
  return;
 }
 if(sceneK?clock!==6:!['question','result'].includes(ctx.room?.phase))return;
 const seconds=QwizStage.updateClock(ctx.room,ctx.clockOffset,document,'playerTimer');text('hostTimer',seconds);
 lockDisconnectedAnswers();
 if(sceneK?sceneK.scene_answer_expired(seconds,+!!ctx.room.cinema_wait_until,+!!ctx.room.ends_at,+!!cinemaAnswerOpen(ctx.room)):((seconds===0||ctx.room.cinema_wait_until&&!ctx.room.ends_at)&&!cinemaAnswerOpen(ctx.room))){
  QwizStage.cancelAssemblyDrag?.($('gameContent'));
  for(const button of qa('#gameContent [data-answer],#gameContent [data-submit-rich],#gameContent #richSpot'))button.disabled=true;
  scheduleDeadlineRefresh(700);
 }
}
const restoreAuthReads=new WeakMap();
async function restoreAuthSession(client){
 let pending=restoreAuthReads.get(client);
 if(!pending){
  pending=authSession(client);
  restoreAuthReads.set(client,pending);
  const clear=()=>{if(restoreAuthReads.get(client)===pending)restoreAuthReads.delete(client);};
  void pending.then(clear,clear);
 }
 let timer;
 try{
  return await Promise.race([pending,new Promise((_,reject)=>{
   timer=setTimeout(()=>reject(Error('Проверка сессии заняла слишком много времени')),4000);
  })]);
 }finally{clearTimeout(timer);}
}
let startupRestore=null,recoveryTimer=null,recoveryWaiting=false,recoveryAttempts=0,recoveryNotice='',startupGeneration=0;
const restoreDelays=[1500,3500,7500];
function stopStartupRecovery(){
 clearTimeout(recoveryTimer);recoveryTimer=null;
 recoveryWaiting=false;recoveryAttempts=0;
 if(recoveryNotice&&$('joinNotice').textContent===recoveryNotice)notice('joinNotice','');
 recoveryNotice='';
}
function setRecoveryNotice(message){
 recoveryNotice=message;
 notice('joinNotice',message);
}
function mayRestore(){return returnK?!!returnK.return_possible(+!!cardPreview,+!!ctx.client,+!!ctx.roomCode,+(ctx.mode==='home'),+!!joinRequestBusy):!cardPreview&&!!ctx.client&&!ctx.roomCode&&ctx.mode==='home'&&!joinRequestBusy;}
function restoreOnReconnect(){
 if(recoveryWaiting&&navigator.onLine&&!document.hidden)void restore();
}
function retryPlayerStartup(current){
 const choice=returnK?returnK.return_retry(+!!current(),recoveryAttempts,restoreDelays.length,+!!navigator.onLine,+!!document.hidden):0;
 if(returnK?choice===0:!current())return;
 if(returnK?choice===1:recoveryAttempts>=restoreDelays.length){
  recoveryWaiting=false;
  setRecoveryNotice('Не удалось восстановить сессию автоматически. Если данные браузера удалены, потребуется повторный вход.');
  return;
 }
 recoveryWaiting=true;
 setRecoveryNotice('Восстанавливаем сохранённый вход. Имя вводить заново не нужно.');
 if(returnK?choice===2:(!navigator.onLine||document.hidden))return;
 const delay=restoreDelays[recoveryAttempts++]+Math.floor(Math.random()*350);
 recoveryTimer=setTimeout(()=>{recoveryTimer=null;if(current())restoreOnReconnect();},delay);
}
function restore(){
 if(startupRestore)return startupRestore;
 if(!mayRestore())return;
 const query=location.search, generation=startupGeneration, intent=QwizTeams.intent();
 const marker=storedPlayerRoom();
 const sameInvitation=returnK?!!returnK.return_hint(+validRoomCode(intent.room),+(intent.room===marker?.code),+!!intent.team,+!!intent.invalid):!validRoomCode(intent.room)||(intent.room===marker?.code&&!intent.team&&!intent.invalid);
 const hint=sameInvitation?marker:null;
 const current=()=>{
  const eligible=mayRestore(),sameQuery=query===location.search,sameGen=generation===startupGeneration;
  if(returnK?!returnK.return_now(+!!eligible,+sameQuery,+sameGen,0,0,0):(!eligible||!sameQuery||!sameGen))return false;
  if(!hint)return true;
  const entered=$('joinCode')?.value.trim().toUpperCase();
  if(validRoomCode(entered)&&entered!==hint.code)return false;
  const still=storedPlayerRoom();
  const match=still?.code===hint.code&&still.user===hint.user&&still.roomId===hint.roomId&&still.playerId===hint.playerId;return returnK?!!returnK.return_now(1,1,1,1,0,+!!match):match;
 };
 clearTimeout(recoveryTimer);recoveryTimer=null;
 if(hint&&(!navigator.onLine||document.hidden)){retryPlayerStartup(current);return;}
 const attempt=restoreOnce({hint,current}).catch(()=>{}).finally(()=>{if(startupRestore===attempt)startupRestore=null;});
 startupRestore=attempt;
 return attempt;
}
async function restoreOnce({hint,current}){
 const readSession=hint?restoreAuthSession:authSession;
 let primary,choice;
 try{
  primary=await readSession(ctx.teacherClient);
  if(!current())return;
  // A stale isolated session must not displace a matching anonymous primary.
  // A named teacher session never becomes a player session.
  choice=(returnK?returnK.return_primary(+!!hint,+(primary?.user?.id===hint?.user),+!!namedSession(primary)):(hint&&primary?.user?.id===hint.user&&!namedSession(primary)))
   ?{client:ctx.teacherClient,session:primary}
   :await selectPlayerClient(primary,false,readSession);
 }catch{
  if(hint)retryPlayerStartup(current);
  return;
 }
 if(!current())return;
 const {client,session}=choice;
 if(hint&&!session){retryPlayerStartup(current);return;}
 stopStartupRecovery();
 const incoming=new URLSearchParams(location.search).get('room');
 const invited=incoming?.toUpperCase();
 const invitation=QwizTeams.intent();
 const saved=savedPlayerRoom(session);
 const route=returnK?returnK.return_route(+!!ctx.roomCode,+!!saved,+validRoomCode(invited),+(saved===invited),+!!invitation.team,+!!invitation.invalid):0;
 if(returnK?route===0:ctx.roomCode)return; // bfcache restoration keeps the existing game/poll.
 // An explicit team QR is a new choice even for a player already in the room.
 if(returnK?route===1:(saved&&(!validRoomCode(invited)||(saved===invited&&!invitation.team&&!invitation.invalid)))){
   const known=storedPlayerRoom();
   // Only pre-existing legacy hints lack these fields. A new incomplete receipt never impersonates one.
   if(returnK?!returnK.return_witness(+!!known,+(!!known&&'roomId' in known),+(!!known&&'playerId' in known),+(known?.pending===true),+!!observedId(known?.roomId),+!!observedId(known?.playerId)):(known&&('roomId' in known||'playerId' in known||known.pending===true)&&(!observedId(known.playerId)||(!observedId(known.roomId)&&known.pending!==true))))return;
   usePlayerClient(client);ctx.roomCode=saved;ctx.playerRoomUser=session.user.id;
   playerRoomWitness=known?{code:saved,user:session.user.id,roomId:observedId(known.roomId),playerId:observedId(known.playerId)}:null;
   setRole('player');resumeOffer();
   await resumeGame();
   return;
 }
 if(returnK?route===2:validRoomCode(invited)){
   setRole('player');
   const code=incoming.toUpperCase();$('joinCode').value=code;
   // A link to the same remembered room cannot silently add a second player
   // when the browser is now using a different identity.
   if(returnK?returnK.return_conflict(+!!hint,+(session?.user?.id===hint?.user)):(hint&&session.user.id!==hint.user)){
     notice('joinNotice','Сохранённое место связано с другой сессией. Для нового входа подтвердите свои данные.');
     return;
   }
   try{
     if(!session)throw Error('Введите имя, чтобы войти как участник.');
     usePlayerClient(client);
     const profile=await rpc('qwiz_student_identity',{p_action:'me',p_data:{}});
     if(profile?.registered){
       $('joinName').value=profile.full_name;
       const request=QwizTeams.joinRequest(code,profile.full_name),joined=await rpc(request.method,request.args);
       ctx.roomCode=code;rememberPlayerRoom(code,session,{playerId:joined?.code===code?joined.player_id:null});consumePlayerInvite(code);showScreen('game');await refreshRoom(false); // Joining does not fan out one event per student.
       return; // A confirmed Join never falls through to teacher lookup, including after early Home.
     }
   }catch(error){notice('joinNotice',error.message||'Не удалось принять приглашение. Подтвердите вход.','error');}
 }
 // Recover the room code from the older, conflicting teacher membership
 // without resuming a privileged snapshot or discarding the teacher session.
 if(namedSession(primary)&&!saved&&!validRoomCode(invited)){
  const old=savedPlayerRoom(primary);
  if(old){setRole('player');$('joinCode').value=old;notice('joinNotice','Войдите в эту комнату повторно как участник. Кабинет преподавателя останется открытым.','');}
 }
 resumeOffer();
 if(primary){const check=await ctx.teacherClient.rpc('org_quiz_is_admin_check');teacherSession(check.data?primary:null)}
 else teacherSession(null);
 // Credentials restore access; the user chooses when to open the cabinet.
 // An explicit room link still joins, while a normal visit keeps the entry page.
}
function attach(){q('#logoHome').addEventListener('click',home);
 $('teamInvitationNotice').hidden=!QwizTeams.intent().team;if(QwizTeams.intent().team)setRole('player');
 setRole(storage.get('entry-role')==='host'?'host':'player');
  // Room QR is a student invitation. No student profile is required.
  const invited=QwizTeams.intent();
  if(/^[A-F0-9]{8}$/.test(invited.room||'')){
    setRole('player');
    $('joinCode').value=invited.room;
    $('teamInvitationNotice').hidden=!invited.team;
    text('codeHint','Комната из QR уже выбрана. Введите имя и сразу присоединяйтесь.');
    $('joinButton').textContent='Войти в игру →';
    requestAnimationFrame(()=>{if(ctx.mode==='home'&&!$('joinName').value)$('joinName').focus({preventScroll:true})});
  }

 $('changeTeacherAccount').onclick=logout;$('resumeGameButton').onclick=resumeGame;
 $('togglePassword').onclick=()=>{const visible=$('loginPassword').type==='password';$('loginPassword').type=visible?'text':'password';$('togglePassword').setAttribute('aria-pressed',String(visible));$('togglePassword').setAttribute('aria-label',visible?'Скрыть пароль':'Показать пароль')};
 // The welcome page now has no redundant left-hand navigation.
 $('homeQrOpen').onclick=()=>openQrDialog();$('studioQrOpen').onclick=()=>openQrDialog(ctx.roomCode);
 $('homeQrCopy').onclick=()=>copyQrLink();$('qrCopy').onclick=()=>copyQrLink(activeQrCode);
 $('qrClose').onclick=()=>$('qrDialog').close();$('qrDone').onclick=()=>$('qrDialog').close();
 $('qrDialog').addEventListener('click',e=>{if(e.target===$('qrDialog'))$('qrDialog').close()});
 $('openPresenter').onclick=openPresenterWindow;$('openPresenterSide').onclick=openPresenterWindow;
 $('rolePlayer').onclick=()=>setRole('player');$('roleHost').onclick=()=>setRole('host');
 $('joinCode').addEventListener('input',e=>{e.target.value=e.target.value.replace(/[^a-f0-9]/gi,'').toUpperCase()});
 const roles=q('#entryPanel .switch');
 roles.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
  event.preventDefault();
  const target=event.key==='ArrowLeft'||event.key==='Home'?'player':'host';
  setRole(target);
  $(target==='player'?'rolePlayer':'roleHost').focus();
 });
 $('joinForm').addEventListener('submit',joinRoom);$('loginForm').addEventListener('submit',login);$('logoutButton').onclick=logout;
 document.addEventListener('click',event=>{
  const target=event.target.closest('[data-tab]');if(target&&ctx.mode==='studio')tab(target.dataset.tab);
  const choose=event.target.closest('[data-pick-quiz]');if(choose){$('roomQuizSelect').value=choose.dataset.pickQuiz;tab('room')}
  const remove=event.target.closest('[data-remove-question]');if(remove){const item=remove.closest('.question-editor');if(qa('.question-editor').length>1)item.remove();else notice('quizNotice','Нужен хотя бы один вопрос.','error')}
  const answer=event.target.closest('#gameContent [data-answer]');if(answer)submitAnswer(Number(answer.dataset.answer));
  const submit=event.target.closest('#gameContent [data-submit-rich]');if(submit)submitRichAnswer();
  const spot=event.target.closest('#gameContent #richSpot');if(spot&&ctx.room?.phase==='question'){
   const rect=spot.getBoundingClientRect(),img=spot.querySelector('img');
   const scale=img?.naturalWidth&&img?.naturalHeight?Math.min(rect.width/img.naturalWidth,rect.height/img.naturalHeight):null;
   const drawW=scale?img.naturalWidth*scale:rect.width,drawH=scale?img.naturalHeight*scale:rect.height;
   const padX=(rect.width-drawW)/2,padY=(rect.height-drawH)/2;
   const imageX=event.clientX-rect.left-padX,imageY=event.clientY-rect.top-padY;
   if(imageX<0||imageX>drawW||imageY<0||imageY>drawH)return;
   ctx.hotspotQuestion=ctx.room.code+':'+ctx.room.index;
   ctx.hotspotPoint={x:Number((imageX/drawW*100).toFixed(2)),y:Number((imageY/drawH*100).toFixed(2))};
   const mark=$('richMarker');
   if(mark){mark.hidden=false;mark.style.left=((event.clientX-rect.left)/rect.width*100)+'%';mark.style.top=((event.clientY-rect.top)/rect.height*100)+'%'}
  }
 
 });
 $('createQuizToggle').onclick=()=>{$('quizCreator').hidden=false;$('quizTitle').focus()};
 $('closeQuizCreator').onclick=()=>{$('quizCreator').hidden=true};$('addQuestion').onclick=addQuestion;$('quizForm').addEventListener('submit',saveQuiz);
 $('refreshCatalog').onclick=loadCatalog;$('importQuiz').onclick=importQuiz;
 $('createRoomForm').addEventListener('submit',createRoom);
 $('hostStart').onclick=()=>advance('start');$('hostReveal').onclick=()=>advance('reveal');$('hostNext').onclick=()=>advance('next');$('hostFinish').onclick=()=>advance('finish');$('hostNewRoom').onclick=()=>{cleanupRoom();storage.del('host-room');renderRoom();renderQrPanels();tab('room')};
 $('refreshRoom').onclick=()=>refreshRoom();$('copyInvite').onclick=copyInvite;
 $('exportResults').onclick=exportResults;
 $('hostPlayers').addEventListener('change',e=>{const input=e.target.closest('[data-team-for]');if(input)assign(input.dataset.teamFor,input.value)});
 QwizStage.iconLabel($('gameSound'),QwizStage.audio.enabled?'Звук включён':'Звук выключен',QwizStage.audio.enabled?'volume':'muted');
 $('gameSound').setAttribute('aria-pressed',String(QwizStage.audio.enabled));
 $('gameSound').onclick=async()=>{const on=await QwizStage.audio.toggle();QwizStage.iconLabel($('gameSound'),on?'Звук включён':'Звук выключен',on?'volume':'muted');$('gameSound').setAttribute('aria-pressed',String(on))};
 QwizStage.bindFullscreen($('gameFullscreen'));
 $('leaveGame').onclick=async()=>{await QwizStage.exitFullscreen();home()};
 document.addEventListener('qwiz-noise-boundary',e=>{if(e.detail?.role==='player'&&e.detail.code===ctx.roomCode)scheduleRefresh(900+Math.floor(Math.random()*1700));});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(ctx.roomCode)scheduleRefresh(200);else restoreOnReconnect();}});
 window.addEventListener('offline',()=>{if(ctx.roomCode){ctx.connectionEpoch=(ctx.connectionEpoch||0)+1;ctx.roomSnapshotController?.abort();ctx.lastRealtimeStatus=null;if(ctx.refreshTimer)clearTimeout(ctx.refreshTimer);ctx.refreshTimer=null;ctx.refreshTimerDue=null;updateConnectionHealth(false)}});
 window.addEventListener('online',()=>{if(ctx.roomCode){updateConnectionHealth(false);scheduleRefresh(100+Math.floor(Math.random()*300));}else restoreOnReconnect();});
 addQuestion();
 // Spread otherwise synchronized room polls across a full period. With 40 phones,
 // this avoids a burst of 40 requests every 20 seconds without polling more often.
 // Players still recover phase transitions if WebSocket heartbeats stop on mobile.
 // Spaced HTTP snapshots avoid the burst of simultaneous Realtime re-joins.
 const finishedPlayerSnapshot=()=>ctx.mode==='game'&&ctx.room?.phase==='finished'&&
   ctx.room.code===ctx.roomCode&&ctx.lastRefreshCode===ctx.roomCode&&ctx.lastRefreshEpoch===ctx.connectionEpoch;
 const periodicPoll=()=>{
  const room=ctx.room;
  const active=ctx.mode==='game'&&room&&['question','result','countdown','intermission'].includes(room.phase);
  const noise=globalThis.QwizNoiseRound?.isNoise(room)&&globalThis.QwizNoiseRound.healthy('player',ctx.roomCode);
  // Individual mini-game RPCs already track game state. Retain the full room
  // watchdog, but don't duplicate that traffic at question cadence.
  const mini=room?.phase==='intermission'&&room.activity?.type!=='card_intro'&&['russia_map','rocket','blitz','tug','captain','sequence_memory'].includes(room.activity?.settings?.arcade_mode);
  const quiet=room?.phase==='question'&&room.has_answer&&!room.paused;
  // Server broadcasts phase changes (including the last accepted answer).
  // Slow the heavy snapshot only for a timed ordinary question with a
  // subscribed socket; keep the original cadence for cinema, paused,
  // mini-game and disconnected states. Deadline checks remain independent.
  const liveQuestion=ctx.lastRealtimeStatus==='SUBSCRIBED'&&!ctx.connectionStale&&!ctx.reconnectRequiresState&&room?.phase==='question'&&!!room.ends_at&&!room.paused;
  const delay=(noise?14500:mini?10500:liveQuestion?(quiet?16000:11500):quiet?8500:active?5400:13000)+Math.floor(Math.random()*(noise?3500:liveQuestion?2500:mini||quiet?2500:active?1800:3500));
  const tick=()=>{
   if(ctx.roomCode&&!document.hidden&&navigator.onLine&&!ctx.reconnectRetryTimer&&!finishedPlayerSnapshot()){
    const cadence=globalThis.QwizArcade?.voteWatchDelay?.('player',ctx.roomCode,delay,Date.now()-ctx.lastRefresh)??delay;
    const defer=recentRoomReadDelay(ctx,Date.now(),cadence);
    if(defer){setTimeout(tick,defer);return;}
    refreshRoom(false,{queueIfChecking:false});
   }
   periodicPoll();
  };
  setTimeout(tick,delay);
 };
 if(!cardPreview)setTimeout(()=>{
  if(ctx.roomCode&&!document.hidden&&navigator.onLine&&!ctx.reconnectRetryTimer&&Date.now()-ctx.lastRefresh>=5000&&!finishedPlayerSnapshot())
   refreshRoom(false,{queueIfChecking:false});
  periodicPoll();
 },Math.floor(roomPollOffset()/4));
 ctx.clock=setInterval(updateClocks,500);
 renderQrPanels();
 const incoming=new URLSearchParams(location.search).get('room');
 if(incoming&&/^[A-F0-9]{8}$/i.test(incoming))$('joinCode').value=incoming.toUpperCase();
}

/* One locally generated QR code: room-specific after creation, general entry before that.
   No join URL is sent to a third-party QR service. */
let activeQrCode=null;
function joinUrl(code=null){
 const url=new URL('./',window.location.href);
 if(code)url.searchParams.set('room',String(code).toUpperCase());
 return url.toString();
}
const qrCache=new WeakMap();
function writeQR(containerId,url,size){
 const container=$(containerId);if(!container)return;
 const key=url+'|'+size;
 if(qrCache.get(container)===key && container.querySelector('img'))return;
 container.replaceChildren();
 if(typeof QRCode!=='function'){container.textContent='Не удалось загрузить генератор QR';return}
 try{
  new QRCode(container,{text:url,width:size,height:size,
   colorDark:'#232626',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});
  qrCache.set(container,key);
 }catch(error){container.textContent='QR-код временно недоступен'}
}
function renderQrPanels(){
 const code=ctx.room?.code||storage.get('host-room')||null;
 const homeCode=code||null;
 text('homeQrCode',homeCode||'КВИЗ-ПРИЗ');
 text('homeQrText',homeCode
  ?'Отсканируйте код для входа в комнату '+homeCode+'.'
  :'Отсканируйте код, чтобы открыть страницу КВИЗ-ПРИЗ на телефоне.');
 writeQR('homeQr',joinUrl(homeCode),160);
 const present=Boolean(ctx.roomCode&&ctx.room);
 $('studioQrOpen').disabled=!present;
 $('openPresenterSide').disabled=!present;
 text('studioQrCode',present?ctx.roomCode:'Нет комнаты');
 text('studioQrIntro',present
  ?'Покажите код участникам. Нажмите на него, чтобы увеличить.'
  :'Создайте комнату, и здесь появится код для подключения участников.');
 if(present)writeQR('studioQr',joinUrl(ctx.roomCode),145);
 else $('studioQr').replaceChildren();
}
function openQrDialog(code){
 activeQrCode=code===undefined?(ctx.room?.code||storage.get('host-room')||null):code;
 const room=Boolean(activeQrCode);
 text('qrDialogTitle',room?'Вход в комнату':'Открыть КВИЗ-ПРИЗ');
 text('qrDialogCode',room?activeQrCode:'КВИЗ-ПРИЗ');
 writeQR('qrLarge',joinUrl(activeQrCode),320);
 $('qrDialog').showModal();
 $('qrClose').focus();
}
async function copyQrLink(code=ctx.room?.code||storage.get('host-room')||null){
 const address=joinUrl(code);
 try{await navigator.clipboard.writeText(address);
  const target=ctx.mode==='studio'?'hostNotice':'joinNotice';
  notice(target,'Ссылка скопирована.','success');
 }catch{
  window.prompt('Скопируйте ссылку для участников:',address);
 }
}
/* Windows extended desktop: a separate projection-only browser window.
   We request screen management on the actual click, with manual movement fallback. */
async function openPresenterWindow(){
 const code=ctx.room?.code||ctx.roomCode;
 if(!code){notice('presenterNotice','Сначала создайте комнату.','error');return}
 const url=new URL('./presenter.html',location.href);url.searchParams.set('room',code);
 const popup=window.open(url.toString(),'qwiz_party_projector',
  'popup=yes,width=1280,height=760,menubar=no,toolbar=no,location=no,status=no');
 if(!popup){
  notice('presenterNotice','Браузер заблокировал окно. Разрешите всплывающие окна для КВИЗ-ПРИЗ.','error');
  return;
 }
 let onSecond=false;
 if('getScreenDetails' in window){
  try{
   const screens=await window.getScreenDetails();
   const secondary=screens.screens.find(s=>!s.isPrimary)
    ||screens.screens.find(s=>s!==screens.currentScreen);
   if(secondary){
    popup.moveTo(secondary.availLeft,secondary.availTop);
    popup.resizeTo(secondary.availWidth,secondary.availHeight);
    onSecond=true;
   }
  }catch{}
 }
 popup.focus();
 notice('presenterNotice',onSecond
  ?'Окно проектора открыто на дополнительном дисплее. В нём включите полноэкранный режим.'
  :'Окно проектора открыто. Если оно осталось на основном мониторе, перенесите его Win + Shift + → или ←, затем нажмите F11.',
 'success');
}

async function init(){attach();QwizStage.decorateControls();if(!window.supabase?.createClient){notice('joinNotice','Не удалось подключиться к игре. Проверьте подключение к интернету.','error');notice('loginNotice','Не удалось подключиться к игре.','error');return}
 ctx.teacherClient=window.supabase.createClient(URL_SUPABASE,KEY_SUPABASE);ctx.client=ctx.teacherClient;
 if(window.QwizRustRealtime?.pagesTransport===true){
  const tag=location.hash,here=tag==='#teacher-exit-pending'||tag==='#teacher-signed-out';
  const requested=QwizTeams.intent();
  if(here||(!requested.room&&!storedPlayerRoom()&&storage.get('entry-role')==='host'&&window.QwizRustRealtime.localTeacherExitPending?.())){
   teacherExitLanding(here?tag==='#teacher-exit-pending':true);
   if(here)history.replaceState(null,'',location.pathname+location.search);
   return;
  }
 }
 await restore();
}
function initStudentPreview(){
 attach();
 QwizStage.decorateControls();
 const answers=new Map();
 let room=null;
 const stop=()=>{window.QwizNoiseRound?.stop('player');window.QwizGeo?.stop('player');window.QwizArcade?.stop('player');QwizStage.cancelAssemblyDrag?.($('gameContent'));};
 window.QwizStudentPreview=Object.freeze({
  show(state,geo=null,geometry=null,expected=null,previewRpc=null){
   stop();
   if(room!==state.room_id){room=state.room_id;answers.clear();}
   if(geometry)window.QwizGeo?.usePreviewGeometry(geometry);
   const index=state.index;
   let geoState=geo;
   ctx.client={rpc:async(name,args={})=>{
    if(name==='org_next_answer'||name==='qwiz_submit_answer'){
     answers.set(index,args.p_payload??{index:args.p_choice});
     return {data:{accepted:true},error:null};
    }
    if(name==='qwiz_my_question_result'){
     const answer=answers.get(index);
     return {data:{answered:!!answer,correct:!!answer&&Array.isArray(expected)&&JSON.stringify(answer.items)===JSON.stringify(expected)},error:null};
    }
    if((name==='qwiz_geo_read'||name==='qwiz_geo_play')&&geoState){
     if(name==='qwiz_geo_play'&&args.p_answer!=null&&geoState.open){
      const verdict=geoState.correct;
      geoState={...geoState,open:false,active:false,finished:true,index:index+1,
       last_answer:{correct:String(args.p_answer)===String(verdict.id),selected_region_id:args.p_answer,correct_region_id:verdict.id,correct_text:verdict.text}};
     }
     const data=geoState;
     if(data.timed_out)geoState={...data,timed_out:false};
     return {data,error:null};
    }
    if(typeof previewRpc==='function')return previewRpc(name,args,false);
    return {data:null,error:{message:'Действие недоступно в тестовом экране'}};
   }};
   clearAnswerClaim();ctx.roomCode=null;ctx.room={...state,activity:playerArcadeActivity(state.activity)};
   ctx.gameRenderKey='';ctx.pickedAnswer=null;ctx.answerAck=null;ctx.gameCue=state.phase+':'+state.index;
   showScreen('game');renderGame();
  },
  clear(){clearAnswerClaim();stop();ctx.room=null;ctx.client=null;$('gameContent').replaceChildren();}
 });
 $('leaveGame').onclick=()=>window.QwizStudentPreview.clear();
}
window.addEventListener('DOMContentLoaded',cardPreview?initStudentPreview:init);
window.addEventListener('pageshow',event=>{if(event.persisted&&!cardPreview)restore()});
