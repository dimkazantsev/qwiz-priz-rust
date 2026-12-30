Object.defineProperty(globalThis,'QwizPagesStatic',{value:Object.freeze({"publisher":"https://dimkazantsev.github.io","scope":"/qwiz-priz-rust/","authority":"https://qwiz-rust-isolated-pilot-20261220.onrender.com","realtime":"wss://qwiz-rust-isolated-pilot-20261220.onrender.com/stand/room-events/ws"})});
Object.defineProperty(globalThis,'QwizRustClient',{value:Object.freeze({"enabled":true,"noiseSha256":"97b8f9faf796561fb7c41186e80697cdb432aed48d84f7a3d7f943e4fd5b4a14","clockEnabled":true,"geoEnabled":true,"secretEnabled":true,"roomStateEnabled":true})});
/* Same-origin SDK subset for the local Rust preview. The original pages
 * are unmodified; never use the supplied legacy transport URL/key. */
(function durablePreview(root){
 'use strict';
 const loc=new URL(root.location.href);
 const LOCAL_DURABLE_PARTY=true;
 const PINNED_RELEASE_ORIGIN="https://qwiz-rust-isolated-pilot-20261220.onrender.com";
 const CLASSROOM_MIXED=true;
 const CLASSROOM_REPEAT=true;
 const CLASSROOM_CATALOG=true;
 const pages=root.QwizPagesStatic??null;
 const mount=pages?.scope??'/next/';
 if(pages&&(root.top!==root||!/^https:\/\/[a-z0-9-]+\.github\.io$/.test(pages.publisher??'')||loc.origin!==pages.publisher||
   !/^https:\/\/[a-z0-9-]+\.onrender\.com$/.test(pages.authority??'')||!/^\/(?:[A-Za-z0-9_-]+\/)*$/.test(mount)||
   pages.realtime!==pages.authority.replace(/^https:/,'wss:')+'/stand/room-events/ws'))return;
 const entry=loc.pathname===mount||loc.pathname===mount+'index.html';
 const workspace=loc.pathname===mount+'workspace.html';
 const presenter=LOCAL_DURABLE_PARTY&&loc.pathname===mount+'presenter.html';
 if((!entry&&!workspace&&!presenter)||(!pages&&(PINNED_RELEASE_ORIGIN===null?loc.hostname!=='127.0.0.1':loc.origin!==PINNED_RELEASE_ORIGIN))||
    loc.protocol!=='https:'||loc.username||loc.password||!root.isSecureContext||root.supabase)
  throw Error('local_owner_preview_unavailable');
 const ownerOnly=new Set(['org_quiz_is_admin_check','qwiz_studio','qwiz_prepare_room']);
 const ownerParty=new Set([...ownerOnly,'qwiz_prepare_room_mode','qwiz_host_rooms','qwiz_clear_finished_rooms',
  'qwiz_host_slide_deck','qwiz_party_state_read','qwiz_party_control_checked','qwiz_lobby_action',
  'qwiz_room_projector_ticket']);
 if(CLASSROOM_REPEAT)ownerParty.add('qwiz_repeat_finished_room');
 const playerParty=new Set(['org_next_join','qwiz_join_team','qwiz_party_state_read','qwiz_lobby_action',
  'qwiz_submit_answer','qwiz_my_question_result','qwiz_student_identity']);
 const projectorParty=new Set(['qwiz_party_projection_read']);
 if(CLASSROOM_MIXED){
  ownerParty.add('qwiz_party_arcade_read');projectorParty.add('qwiz_party_arcade_read');
  for(const name of ['qwiz_party_arcade_read','qwiz_roulette_pick','qwiz_arcade_tap_once','qwiz_vote_boost'])playerParty.add(name);
 }
 if(CLASSROOM_CATALOG){
    ownerParty.add('qwiz_preview_round_sample');
    ownerParty.add('qwiz_remove_room');
   for(const name of ['qwiz_secret_code_state','qwiz_noise_snapshot']){ownerParty.add(name);playerParty.add(name);projectorParty.add(name);}
   for(const name of ['qwiz_noise_claim','qwiz_noise_submit'])ownerParty.add(name);
   for(const name of ['qwiz_secret_code_submit','qwiz_arcade_play','qwiz_noise_submit','qwiz_geo_read','qwiz_geo_play'])playerParty.add(name);
   ownerParty.add('qwiz_geo_projection');projectorParty.add('qwiz_geo_projection');projectorParty.add('qwiz_cinema_ready');
   ownerParty.add('qwiz_geo_catalog');ownerParty.add('qwiz_geo_questions');ownerParty.add('qwiz_teacher_stats');ownerParty.add('qwiz_team_admin');
   ownerParty.add('qwiz_projector_settings');ownerParty.add('qwiz_projector_music');
 }
 const codeRe=/^[A-F0-9]{8}$/;
 const id=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
 const roundSampleRpc='qwiz_preview_round_sample';
 const stockSampleModes=new Set(['country','picker','colors','symbols','fragments','errors','similar','assemble','multiple','geo','history',
   'locate','identify','capital','flag','silhouette','neighbour','detective','district']);
 function exactStockRoundSample(v){
  return Object.keys(v).sort().join(',')==='p_cinema,p_count,p_modes,p_topic'&&
   typeof v.p_topic==='string'&&id.test(v.p_topic)&&Number.isInteger(v.p_count)&&v.p_count>=1&&v.p_count<=100&&
   ['','frames','clips'].includes(v.p_cinema)&&Array.isArray(v.p_modes)&&v.p_modes.length<=stockSampleModes.size&&
   new Set(v.p_modes).size===v.p_modes.length&&[...v.p_modes].every(mode=>stockSampleModes.has(mode));
 }
 function roundSampleFailure(status=0){
  const message=status===400?'Не удалось проверить настройки раунда для предпросмотра.':
   status===404?'Предпросмотр из банка пока недоступен на сервере.':
   'Не удалось получить вопросы для предпросмотра.';
  return {data:null,error:{status,code:'preview_sample_unavailable',message}};
 }
 const removeRoomRpc='qwiz_remove_room',clearArchiveRpc='qwiz_clear_finished_rooms';
 const witnessPattern=/^[a-f0-9]{64}$/;
 function exactRoomManagement(method,args){
  const keys=Object.keys(args).sort().join(',');
  if(method===removeRoomRpc)return keys==='p_room'&&typeof args.p_room==='string'&&id.test(args.p_room)?'room-remove':null;
  if(args.p_confirm===false){
   if(keys==='p_confirm')return 'archive-count';
   if(keys==='p_confirm,p_prepare'&&args.p_prepare===true)return 'archive-prepare';
  }else if(args.p_confirm===true&&keys==='p_confirm,p_witness'&&typeof args.p_witness==='string'&&witnessPattern.test(args.p_witness))return 'archive-remove';
  return null;
 }
 function exactRoomManagementResult(operation,value){
  if(!value||typeof value!=='object'||Array.isArray(value))return false;
  const keys=Object.keys(value).sort().join(',');
  if(operation==='room-remove')return keys==='archived,removed'&&value.removed===true&&value.archived===false;
  if(!Number.isSafeInteger(value.count)||value.count<0)return false;
  if(operation==='archive-prepare')return keys==='count,deleted,witness'&&value.deleted===false&&
   typeof value.witness==='string'&&witnessPattern.test(value.witness);
  return keys==='count,deleted'&&value.deleted===(operation==='archive-remove');
 }
 function roomManagementConflict(operation,reason){
  return (operation==='room-remove'&&reason==='room_active')||
   (operation==='archive-remove'&&reason==='archive_changed')||
   (['room-remove','archive-prepare','archive-remove'].includes(operation)&&reason==='room_management_busy');
 }

 function roomManagementFailure(operation,status=0,reason=null){
  const message=status===409&&roomManagementConflict(operation,reason)?({
   room_active:'Комната ещё активна. Дождитесь её закрытия перед удалением.',
   archive_changed:'Архив изменился. Если хотите очистить его, начните заново и проверьте число игр.',
   room_management_busy:'Комнаты сейчас меняются. Запустите действие заново, когда они обновятся.'
  })[reason]:status===404?'Это действие пока недоступно на сервере.':
   operation==='room-remove'?'Сервер не подтвердил удаление комнаты.':
   operation==='archive-remove'?'Сервер не подтвердил очистку архива.':
   'Не удалось получить сведения об архиве с сервера.';
  return {data:null,error:{status,code:reason&&roomManagementConflict(operation,reason)?reason:'room_management_unavailable',message}};
 }
 const authoredFlagRevision=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
 const authoredFlagModes=new Set(['country','picker','colors','symbols','fragments','errors','similar','assemble','multiple','geo','history']);
 const flagsSourceActions=new Set(['qwiz_prepare_room','qwiz_prepare_room_mode','qwiz_repeat_finished_room']);
 function flagOperation(method,args){
  if(method!=='qwiz_studio')return null;
  if(args.p_action==='flag_publish')return 'publish';
  return args.p_action==='question_save'&&args.p_input?.solution&&Object.hasOwn(args.p_input.solution,'flag_mode')?'save':null;
 }
 function exactAuthoredFlagInput(operation,args){
  if(Object.keys(args).sort().join(',')!=='p_action,p_input')return false;
  const v=args.p_input;if(!v||typeof v!=='object'||Array.isArray(v))return false;
  const keys=Object.keys(v).sort().join(','),target=typeof v.id==='string'&&id.test(v.id)&&typeof v.revision==='string'&&authoredFlagRevision.test(v.revision);
  if(operation==='publish')return keys==='id,revision'&&target;
  if(keys!=='difficulty,explanation,kind,options,prompt,solution,topic_id'&&
     !(keys==='difficulty,explanation,id,kind,options,prompt,revision,solution,topic_id'&&target))return false;
  const mode=v.solution?.flag_mode,kind=mode==='assemble'?'order':mode==='multiple'?'multi':'flag';
  return v.solution&&typeof v.solution==='object'&&!Array.isArray(v.solution)&&authoredFlagModes.has(mode)&&
    v.kind===kind&&Array.isArray(v.options)&&v.options.length===(mode==='assemble'?3:4)&&
    typeof v.topic_id==='string'&&id.test(v.topic_id)&&typeof v.prompt==='string'&&
    typeof v.explanation==='string'&&Number.isInteger(v.difficulty)&&v.difficulty>=1&&v.difficulty<=5;
 }
 function exactAuthoredFlagResult(operation,answer,input){
  if(!answer||typeof answer!=='object'||Array.isArray(answer)||typeof answer.id!=='string'||!id.test(answer.id)||
     (input.id!==undefined&&answer.id!==input.id))return false;
  const keys=Object.keys(answer).sort().join(',');
  return operation==='publish'?keys==='id,published'&&answer.published===true:
   keys==='id,revision'&&typeof answer.revision==='string'&&authoredFlagRevision.test(answer.revision)&&answer.revision!==input.revision;
 }
 function scopedFlagReason(operation,source,status,reason){
  if(status===413&&reason==='flags_capacity')return !!(operation||source);
  if(status!==409)return false;
  return operation&&['flags_revision_changed','flags_read_only','flags_busy'].includes(reason)||source&&reason==='flags_empty';
 }
 function authoredFlagFailure(operation,status=0,reason=null){
  const copy={flags_revision_changed:'Вопрос уже изменился. Откройте его заново, чтобы не потерять чужую правку.',
   flags_read_only:'Встроенное задание нельзя изменить. Создайте свой вопрос.',
   flags_busy:'Банк вопросов сейчас меняется. Проверьте состояние вопроса перед повтором.',
   flags_capacity:'Достигнут лимит авторских заданий или допустимого объёма сборки.',
   flags_empty:'Для выбранных режимов «Флаги мира» нет опубликованных заданий.'};
  const message=reason&&Object.hasOwn(copy,reason)?copy[reason]:status===400?
    'Проверьте поля и ссылки: для изображений флагов нужны SVG из каталога «Флаги мира».':
    operation==='publish'?'Сервер не подтвердил публикацию вопроса.':'Сервер не подтвердил сохранение вопроса.';
  return {data:null,error:{status,code:reason||'authored_flag_unconfirmed',message}};
 }
 function exactSavedBuildDelete(value){
  const input=value?.p_input;
  return Object.keys(value).sort().join(',')==='p_action,p_input'&&input&&typeof input==='object'&&!Array.isArray(input)&&
   Object.keys(input).join(',')==='id'&&typeof input.id==='string'&&id.test(input.id);
 }
 function confirmedSavedBuildDelete(value,id){
  return value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).sort().join(',')==='deleted,id'&&
   value.deleted===true&&value.id===id;
 }
 function savedBuildDeleteFailure(status=0){
  const message=status===409?'Сервер не подтвердил удаление сборки. Если она используется в комнате, сначала завершите игру.':
   'Сервер не подтвердил удаление сборки.';
  return {data:null,error:{status,code:'build_delete_unconfirmed',message}};
 }
 function exactStockTeamAdmin(v){
  const input=v?.p_input;
  if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(v).sort().join(',')!=='p_action,p_input,p_room'
    ||typeof v.p_room!=='string'||!id.test(v.p_room))return null;
  const keys=Object.keys(input).sort().join(',');
  if(v.p_action==='settings'&&keys==='count,mode'&&(input.mode==='random'||input.mode==='election'||input.mode==='captain')
    &&Number.isInteger(input.count)&&input.count>=1&&input.count<=15)return 'settings';
  if(v.p_action==='shuffle'&&keys==='')return 'shuffle';
  if(v.p_action==='move'&&keys==='player_id,team_id'&&typeof input.player_id==='string'&&id.test(input.player_id)
    &&(input.team_id===null||(typeof input.team_id==='string'&&id.test(input.team_id))))return 'move';
  return null;
 }
 function exactStockLobbyAction(v){
  const input=v?.p_input;
  if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(v).sort().join(',')!=='p_action,p_input,p_room'
    ||typeof v.p_room!=='string'||!id.test(v.p_room))return null;
  const keys=Object.keys(input).sort().join(',');
  if((v.p_action==='confirm'||v.p_action==='restart_election')&&keys==='')return 'host';
  if(v.p_action==='claim'&&keys==='')return 'player';
  if(v.p_action==='rename'&&keys==='name'&&typeof input.name==='string'&&!/[\u0000-\u001f\u007f-\u009f]/.test(input.name)){
   const n=Array.from(input.name.replace(/^ +| +$/g,'')).length;
   return n>=3&&n<=40?'player':null;
  }
  if(v.p_action==='transfer'&&keys==='player_id'&&captainUuid(input.player_id))return 'player';
  if(v.p_action==='elect'&&keys==='player_id'&&typeof input.player_id==='string'&&id.test(input.player_id))return 'player';
  return null;
 }
 const captainUuid=v=>typeof v==='string'&&v!=='00000000-0000-0000-0000-000000000000'&&id.test(v);
 function stockCaptainQr(code){
  const qr=new URL(root.location.href).searchParams;
  if(qr.get('room')?.toUpperCase()!==code||!qr.has('via'))return null;
  const team=qr.get('team'),inviter=qr.get('via');
  if(['room','team','via'].some(key=>qr.getAll(key).length!==1)||!captainUuid(team)||!captainUuid(inviter))return false;
  return {team,inviter};
 }
 function exactStockCaptainInvite(v){
  return Object.keys(v).sort().join(',')==='p_code,p_group,p_inviter,p_name,p_team'
   &&typeof v.p_code==='string'&&codeRe.test(v.p_code)
   &&captainUuid(v.p_team)&&captainUuid(v.p_inviter)
   &&typeof v.p_name==='string'&&v.p_name===v.p_name.trim()&&Array.from(v.p_name).length>=2&&Array.from(v.p_name).length<=100
   &&typeof v.p_group==='string'&&v.p_group===v.p_group.trim()&&Array.from(v.p_group).length<=50;
 }
 function exactStockProjectorAudio(method,args){
  if(typeof args.p_room!=='string'||!id.test(args.p_room))return null;
  const shape=Object.keys(args).sort().join(',');
  if(method==='qwiz_projector_music')return shape==='p_enable,p_room'&&typeof args.p_enable==='boolean'?'write':null;
  if(shape==='p_room')return 'read';
  if(shape==='p_enabled,p_room'&&typeof args.p_enabled==='boolean')return 'write';
  if(shape==='p_room,p_volume'&&Number.isInteger(args.p_volume)&&args.p_volume>=0&&args.p_volume<=100)return 'write';
  return null;
 }
 function exactProjectorPreferences(v){
  return !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')==='music_enabled,sound_enabled,volume'
    &&typeof v.sound_enabled==='boolean'&&typeof v.music_enabled==='boolean'
    &&Number.isInteger(v.volume)&&v.volume>=0&&v.volume<=100;
 }
 function projectorWriteFailure(status=0,reason=null){
  const stale=status===409&&reason==='projector_room_not_current';
  const denied=stale?'projector_room_not_current':status===401?'projector_auth_required':
    status===0?'projector_network_failed':status===409?'projector_write_conflict':
    status===502?'projector_bad_response':'projector_write_denied';
  const messages={
    projector_room_not_current:'Настройки звука можно менять только в текущей активной комнате. Откройте её или создайте новую.',
    projector_auth_required:'Не удалось подтвердить сессию преподавателя. Войдите снова и повторите изменение.',
    projector_network_failed:'Не удалось связаться с сервером игры. Проверьте подключение и повторите изменение.',
    projector_write_conflict:'Настройки звука не сохранены. Обновите открытую комнату и повторите изменение.',
    projector_bad_response:'Сервер игры не подтвердил изменение настроек звука. Попробуйте позже.',
    projector_write_denied:'Не удалось сохранить настройки звука в этой комнате.',
  };
  return {data:null,error:{status,code:denied,message:messages[denied]}};
 }
 async function projectorWriteRefusal(response){
  let reason=null;
  if(response.status===409){
   try{const body=await response.json();if(Object.keys(body??{}).join(',')==='error'&&body?.error==='projector_room_not_current')reason=body.error;}catch{}
  }
  return projectorWriteFailure(response.status,reason);
 }
 const pass=/^[a-f0-9]{64}$/;
 const safe=v=>Number.isSafeInteger(v)&&v>=0;
 const fail=(status=0,code='owner_access_unavailable')=>({data:null,error:{status,code,message:code==='projector_ticket_pending'?'Ожидаем подтверждение подключения экрана.':!pages&&['127.0.0.1','localhost','[::1]'].includes(loc.hostname)?'Не удалось подтвердить доступ к локальной игре.':
  code==='projector_ticket_unavailable'?'Не удалось подтвердить подключение экрана проектора.':
  status===401?'Доступ к действию не подтверждён.':status===403?'Нет доступа к этому действию.':
  status===404?'Это действие пока недоступно в рабочей версии игры.':
  status===400?'Не удалось проверить параметры действия.':'Не удалось выполнить действие в игре.'}});
 async function stockTeamFailure(response,action){
  let reason;try{const body=await response.json();if(Object.keys(body??{}).length===1)reason=body?.error}catch{}
  const messages=action==='settings'
   ?(reason==='team_lobby_locked'
     ?'Число команд можно изменить только в пустой комнате до её запуска и подтверждения команд.'
     :reason==='team_window_limit'?'Для этого числа команд не хватает отведённого времени. Укажите меньше команд.':null)
   :reason==='team_roster_locked'?'Составы можно менять только в текущем лобби до подтверждения команд.':null;
  return messages?{data:null,error:{status:409,code:reason,message:messages}}:null;
 }
 const ok=data=>({data,error:null});
 const off=async()=>fail(404,'preview_not_migrated');
 const request=(path,body,init={})=>root.fetch(new URL(path,loc.origin),{
   ...init,method:body===undefined?'GET':'POST',
   ...(body!==undefined?{body:JSON.stringify(body),headers:{'content-type':'application/json',...init.headers}}:{}),
   credentials:'same-origin',cache:'no-store',redirect:'error',referrerPolicy:'same-origin',
   signal:init.signal??AbortSignal.timeout(6000)
 });
 // This reporting is entirely local. Never retain the server's response, browser
 // error text, account details, or proof material in a diagnostic.
 const teacherStep=path=>path==='/owner/login'?'login':
   path==='/rest/v1/rpc/org_quiz_is_admin_check'?'rights':null;
 const timedOut=(error,signal)=>error?.name==='TimeoutError'||signal?.reason?.name==='TimeoutError';
 class PagesTeacherFailure extends Error{
   constructor(kind,status){super('teacher_transport_failed');this.kind=kind;this.status=status;}
 }
 function teacherFailure(step,status=0,error){
   const kind=error instanceof PagesTeacherFailure?error.kind:timedOut(error)?'timeout':
     status===429?'busy':status>=500?'backend':status===401||status===403?'refused':'response';
   const message=kind==='late'
     ?'Сервер ответил с задержкой. Попробуйте войти ещё раз.'
     :kind==='browser'
     ?'Браузер не смог открыть защищённый вход. Откройте игру в обычной вкладке обновлённого Chrome или Safari.'
     :kind==='timeout'
     ?(step==='login'?'Сервер входа ещё не ответил. Если он запускается, подождите около минуты и попробуйте войти снова.':'Сервер не успел подтвердить права преподавателя. Попробуйте войти ещё раз.')
     :kind==='network'
     ?(step==='login'?'Не удалось связаться с сервером входа. Проверьте подключение и повторите попытку.':'Не удалось связаться с сервером для проверки прав преподавателя. Попробуйте войти ещё раз.')
     :kind==='busy'
     ?'Слишком много попыток. Подождите немного, затем попробуйте войти снова.'
     :step==='rights'
     ?'Не удалось подтвердить права преподавателя. Попробуйте войти ещё раз.'
     :kind==='backend'
     ?'Сервер входа временно недоступен. Попробуйте войти позже.'
     :kind==='refused'
     ?'Не удалось подтвердить вход преподавателя. Проверьте данные для входа и повторите попытку.'
     :'Сервер не подтвердил вход преподавателя. Попробуйте войти ещё раз.';
   return {data:null,error:{status:error instanceof PagesTeacherFailure&&error.status?error.status:status,
     code:'teacher_'+step+'_'+kind,message}};
 }
 let pagesProof,firstPagesLogin=true;
 const proofClient=()=>pagesProof??=import(mount+'pages-proof-client.js?v=1ea4e17f17d771326c04e9053f850865a7e470d1f4918c138da36d75c881d6d9').then(({pagesProofClient})=>
   pagesProofClient({frontend:pages.publisher,origin:pages.authority,scope:mount}));
 const workspaceDeniedReplies=new WeakSet(),workspaceMissingProofReplies=new WeakSet();
 const workspaceSessionStatus=r=>workspaceMissingProofReplies.has(r)?'local_proof_missing':workspaceDeniedReplies.has(r)?'server_session_unconfirmed':null;
 const signalWorkspaceSessionLoss=kind=>root.dispatchEvent(new CustomEvent('qwiz-teacher-session-lost',{detail:kind}));
 const workspaceHost=lane=>!!pages&&workspace&&lane==='host';
 // The separate, non-bearer challenge names only the existing tab's member proof.
 const ownerResumeSlot='qwiz-pages-owner-resume-v1:'+mount, memberProofSlot='qwiz-pages-key-ref-member';
 const challengeShape=/^[A-Za-z0-9_-]{43}$/;
 let ownerEpoch=0,memberTravelEpoch=0,endingOwner=false,ownerLogoutUnconfirmed=false;
 // A local intent bit is not a credential. Never send it or clear the player's state.
 const exitSlot='qwiz-pages-owner-exit-pending:'+mount;
 function blockOwnerResume(block){
   ownerLogoutUnconfirmed=block;
   try{if(block)root.sessionStorage.setItem(exitSlot,'1');else root.sessionStorage.removeItem(exitSlot);}catch{}
 }
 if(pages)try{ownerLogoutUnconfirmed=root.sessionStorage.getItem(exitSlot)==='1';}catch{}
 const seatSlot='qwiz-pages-seat-resume-v1:'+mount;
 function seatResume(value){
   try{
     const s=root.sessionStorage,ref=s.getItem(memberProofSlot);if(!/^[A-Za-z0-9_-]{22}$/.test(ref??''))return null;
     if(value!==undefined){if(challengeShape.test(value??''))s.setItem(seatSlot,ref+'.'+value);return null;}
     const saved=s.getItem(seatSlot);return saved?.startsWith(ref+'.')&&challengeShape.test(saved.slice(23))?saved.slice(23):null;
   }catch{return null;}
 }
 function ownerResume(value){
   try{
     const storage=root.sessionStorage,ref=storage.getItem(memberProofSlot);
     if(value!==undefined){
       storage.removeItem(ownerResumeSlot);
       if(typeof value==='string'&&challengeShape.test(value)&&/^[A-Za-z0-9_-]{22}$/.test(ref??''))storage.setItem(ownerResumeSlot,ref+'.'+value);
       return null;
     }
     if(!/^[A-Za-z0-9_-]{22}$/.test(ref??''))return null;
     const saved=storage.getItem(ownerResumeSlot);
     return saved?.startsWith(ref+'.')&&challengeShape.test(saved.slice(23))?saved.slice(23):null;
   }catch{return null;}
 }
 const pagesRequest=async(path,body,init={})=>{
   const method=body===undefined?'GET':'POST',hdr=new Headers(init.headers);
   const ticket=hdr.get('x-qwiz-projector-ticket'),old=hdr.get('authorization');
   if(old&&!old.startsWith('Bearer '))return new Response(null,{status:401});
   const member=old?.slice(7),role=ticket?'projector':'member';
   const picture=ticket?projectorTicketState(ticket):null;
   if(ticket&&!picture)return new Response(null,{status:401});
   const ownerRoute=!member&&!ticket&&(method==='GET'&&path==='/owner/session'||method==='POST'&&path==='/owner/logout');
   // No extra call: sign the existing participant read with the independent
   // device-bound handle; keep neutral entry host-first when an owner is present.
   const seatRead=method==='GET'&&!member&&!ticket&&(path==='/owner/guest-session'||path==='/owner/entry-session'&&!ownerResume());
   const stable=ownerRoute?ownerResume():seatRead?seatResume():null,travelEpoch=memberTravelEpoch,requestOwnerEpoch=ownerEpoch;
   const step=teacherStep(path);
   let client,dpop;
   try{
     client=await proofClient();
     dpop=await client.proof(role,method,path,{access:member??ticket??undefined,create:!!ticket||step==='login'||path==='/owner/guest',...(picture?{nonce:picture.nonce??false}:stable?{nonce:stable}:{})});
   }catch(error){if(step)throw new PagesTeacherFailure('browser');throw error;}
   if(!dpop){
     if(step==='login')throw new PagesTeacherFailure('browser');
     const miss=new Response(null,{status:401});
     if(workspace&&role==='member'&&(path==='/owner/session'||(member&&path.startsWith('/rest/v1/rpc/'))))workspaceMissingProofReplies.add(miss);
     return miss;
   }
   if(picture&&projectorTicketState(ticket)!==picture)return new Response(null,{status:401});
   hdr.set('DPoP',dpop);if(member)hdr.set('Authorization','DPoP '+member);
   if(body!==undefined)hdr.set('Content-Type','application/json');
   const cold=step==='login'&&firstPagesLogin;
   if(step&&!init.signal&&(typeof AbortSignal==='undefined'||typeof AbortSignal.timeout!=='function'))
     throw new PagesTeacherFailure('browser');
   const signal=init.signal??AbortSignal.timeout(cold?75000:6000);
   if(cold)firstPagesLogin=false;
   const started=cold?root.performance.now():0;
   let r;
   try{
     r=await root.fetch(pages.authority+path,{method,headers:hdr,credentials:'omit',cache:'no-store',redirect:'error',
       referrerPolicy:'no-referrer',signal,...(body===undefined?{}:{body:JSON.stringify(body)})});
   }catch(error){if(step)throw new PagesTeacherFailure(timedOut(error,signal)?'timeout':'network');throw error;}
   // A delayed HTTP refusal can be an already expired proof on wake-up, not a bad password.
   // Do not retry; only the person's next click can mint a fresh proof and send a new POST.
   if(cold&&(r.status===401||r.status===403)&&root.performance.now()-started>=30000)
     throw new PagesTeacherFailure('late',r.status);
   if(picture&&projectorTicketState(ticket)!==picture)return new Response(null,{status:401});
   try{
     if(path==='/owner/guest'&&r.ok){const v=r.headers.get('Qwiz-Seat-Resume-Nonce');if(v){seatResume(v);const end=r.headers.get('Qwiz-Seat-Until');if(/^[1-9][0-9]{8,10}$/.test(end??''))await client.retainSeatKey?.(Number(end));}}
     const next=r.headers.get('DPoP-Nonce'),currentOwnerReply=!(ownerRoute||step==='login')||requestOwnerEpoch===ownerEpoch;
     const newOwnerTravel=currentOwnerReply&&r.ok&&(step==='login'||ownerRoute&&stable&&path==='/owner/session');
     if(role==='member'&&currentOwnerReply&&(travelEpoch===memberTravelEpoch||newOwnerTravel)){
       client.nonce(role,next);
       if(newOwnerTravel&&challengeShape.test(next??''))memberTravelEpoch++;
     }
   }catch(error){if(step)throw new PagesTeacherFailure('browser');throw error;}
   if(workspace&&r.status===401)workspaceDeniedReplies.add(r);
   return r;
 };
 const sendRequest=pages?pagesRequest:request;
 const pagesWsProtocols=async({url,room,auth})=>{
   if(url!==pages.realtime||!id.test(room??'')||!['member','projector'].includes(auth?.kind))return null;
   const projection=auth.kind==='projector',access=projection?auth.ticket:auth.token;
   if(typeof access!=='string')return null;
   const picture=projection?projectorTicketState(access):null;
   if(projection){
     if(!picture||picture.credential.room!==room)return null;
     // The concurrent stock socket waits for its existing first HTTP read.
     // No request/timer is added; the room channel owns the opening deadline.
     if(picture.nonce===null)await picture.proved;
     if(projectorTicketState(access)!==picture||picture.nonce===null)return null;
   }
   const dpop=await (await proofClient()).proof(projection?'projector':'member','GET','/stand/room-events/ws',
     {access,...(picture?{nonce:picture.nonce}:{})});
   if(picture&&projectorTicketState(access)!==picture)return null;
   return dpop?[projection?'qwiz-pages-projector-v1':'qwiz-pages-member-v1','qwiz-dpop.'+dpop]:null;
 };
 const decode=(v,allowed)=>{
   const role=v?.role??'host';
   if(!allowed.includes(role)||typeof v?.user!=='string'||!id.test(v.user)||
      typeof v.token!=='string'||v.token.length>6000||!/^[-_A-Za-z0-9]+\.[-_A-Za-z0-9]+\.[-_A-Za-z0-9]+$/.test(v.token)||
      (role==='player'&&(!id.test(v.room??'')||!codeRe.test(v.code??''))))return null;
   return Object.freeze({role,room:v.room??null,code:v.code??null,
      session:Object.freeze({access_token:v.token,user:Object.freeze({id:v.user,is_anonymous:role==='player'})})});
 };
 let change=null,guestChange=null, prepared=null, hostState=null;
 const privateSlides=new Map();
 let geo=null;
 function geography(method,args,auth,headers){
   if(!CLASSROOM_CATALOG||!['qwiz_geo_play','qwiz_geo_read'].includes(method))return null;
   const room=args.p_room,user=auth.session.user.id;
   if(auth.role!=='player'||room!==auth.room)return false;
   if(!geo||geo.room!==room||geo.user!==user)geo={room,user,tag:null,operation:null};
   const state=geo;
   if(method==='qwiz_geo_play'){
     if(!state.tag||!root.crypto?.getRandomValues)return false;
     const body=JSON.stringify(args);
     if(state.operation?.body!==body||state.operation?.tag!==state.tag){
       const key=Array.from(root.crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
       state.operation={body,tag:state.tag,key};
     }
     headers['if-match']=state.operation.tag;headers['idempotency-key']=state.operation.key;
   }
   return state;
 }
 const caches=new Map();
 function stash(lane,auth){caches.set(lane,{auth,until:Date.now()+120000,promise:Promise.resolve(ok(auth))});}
 function rejectHost(lane,auth,kind){
   if(!workspaceHost(lane)||caches.get(lane)?.auth!==auth)return false;
   caches.set(lane,{rejected:true,promise:Promise.resolve({...ok(null),sessionStatus:kind})});
   return true;
 }
 function hostSessionRequired(kind){return {data:null,error:{status:401,code:'teacher_session_required',
   message:kind==='local_proof_missing'?'В этой вкладке нет подтверждения входа.':kind==='server_session_unconfirmed'?'Сервер не подтвердил сеанс преподавателя.':'Сеанс преподавателя не подтверждён.'}};}
 function read(lane,recheckRejected=false){
   const ownerRead=!!pages&&lane!=='player';
   if(ownerRead&&endingOwner)return Promise.resolve(fail(409));
   if(ownerRead&&ownerLogoutUnconfirmed)return Promise.resolve({...ok(null),sessionStatus:'local_exit_pending'});
   if(change&&lane!=='player')return change.then(()=>read(lane,recheckRejected));
   if(guestChange&&lane!=='host')return guestChange.then(()=>read(lane,recheckRejected));
   const previous=caches.get(lane);
   if(previous?.rejected){
     // Only the existing deliberate cabinet Refresh can recheck a refusal.
     // Background room reads must not turn a rejected session into a poll.
     if(!workspaceHost(lane)||!recheckRejected)return previous.promise;
   }else if(previous&&Date.now()<previous.until)return previous.promise;
   const epoch=ownerEpoch,memo={until:Date.now()+120000,promise:null};
   memo.promise=(async()=>{
    try{
     const path=lane==='player'?'/owner/guest-session':lane==='entry'&&LOCAL_DURABLE_PARTY?'/owner/entry-session':'/owner/session';
     const r=await sendRequest(path);
     if(ownerRead&&epoch!==ownerEpoch){memo.until=0;return fail(409);}
     if(r.status===401){
       if(workspaceHost(lane)){
         memo.rejected=true;
         const kind=workspaceSessionStatus(r);
         if(kind){
           if(caches.get(lane)===memo)signalWorkspaceSessionLoss(kind);
           return {...ok(null),sessionStatus:kind};
         }
       }
       return ok(null);
     }
     if(!r.ok){memo.until=0;return fail(r.status);}
     const auth=decode(await r.json(),lane==='entry'?['host','player']:lane==='player'?['player']:['host']);
     if(ownerRead&&epoch!==ownerEpoch){memo.until=0;return fail(409);}
     if(!auth){memo.until=0;return fail(workspaceHost(lane)?502:401);}
     // A read is not a new sign-in and must never undo a local sign-out.
     memo.auth=auth;
     return ok(auth);
    }catch{memo.until=0;return fail();}
   })();
   caches.set(lane,memo);
   return memo.promise;
 }
 async function getSession(lane,options){
   const ready=await read(lane,options?.recheckRejected===true);
   return ready.error?ready:{...ok({session:ready.data?.session??null}),...(ready.sessionStatus?{sessionStatus:ready.sessionStatus}:{})};
 }
 async function signInWithPassword(value){
   if(!entry||!value||typeof value.email!=='string'||typeof value.password!=='string')return fail(400);
   if(change)return fail(409);
   if(pages){ownerEpoch++;caches.delete('host');caches.delete('entry');}
   change=(async()=>{
     try{
       const r=await sendRequest('/owner/login',{email:value.email,password:value.password});
       if(!r.ok)return pages?teacherFailure('login',r.status):fail(r.status);
       const auth=decode(await r.json(),['host']);
       if(!auth)return pages?teacherFailure('login'):fail(401);
       if(pages){ownerResume(r.headers.get('Qwiz-Owner-Resume-Nonce'));blockOwnerResume(false);}
       stash('host',auth);stash('entry',auth);return ok({session:auth.session,user:auth.session.user});
     }catch(error){return pages?teacherFailure('login',0,error):fail();}
   })().finally(()=>{change=null;});
   return change;
 }
 async function signOut(){
   if(change)return fail(409);
   if(pages){
     ownerEpoch++;endingOwner=true;blockOwnerResume(true);caches.delete('host');caches.delete('entry');
     prepared=hostState=null;privateSlides.clear();
     change=(async()=>{
       try{
         const r=await sendRequest('/owner/logout',{});
         if(r.status!==204)return fail(r.status);
         ownerResume(null);blockOwnerResume(false);
         stash('host',null);caches.delete('entry');return ok(null);
       }catch{return fail();}
     })().finally(()=>{endingOwner=false;change=null;});
     return change;
   }
   stash('host',null);stash('entry',null);
   prepared=hostState=null;privateSlides.clear();
   change=(async()=>{
     try{
      const r=await sendRequest('/owner/logout',{});
      // This operation revokes the host cookie only. Guest state remains
      // independent in storage and can be found on the next entry action.
      if(LOCAL_DURABLE_PARTY)caches.delete('entry');
      if(r.status===204)return ok(null);
      caches.delete('host');caches.delete('entry');return fail(r.status);
     }catch{caches.delete('host');caches.delete('entry');return fail();}
   })().finally(()=>{change=null;});
   return change;
 }
 const codeInput=()=>root.document?.getElementById('joinCode')?.value?.trim().toUpperCase();
 const nameInput=()=>root.document?.getElementById('joinName')?.value?.trim();
 function admitGuest(lane,code=codeInput(),name=nameInput()){
   if(!LOCAL_DURABLE_PARTY||!entry||!['entry','player'].includes(lane))return off();
   if(!codeRe.test(code??'')||typeof name!=='string'||Array.from(name).length<2||Array.from(name).length>100)
     return Promise.resolve(fail(400));
   const captain=CLASSROOM_CATALOG?stockCaptainQr(code):null;
   if(captain===false)return Promise.resolve(fail(400));
   if(guestChange)return guestChange;
   guestChange=(async()=>{
    try{
     const memo=caches.get(lane);
     const existing=memo&&Date.now()<memo.until?(await memo.promise).data:null;
     if(existing?.role==='player'&&existing.code===code)return ok(existing);
     const r=await sendRequest('/owner/guest',{code,name,...(captain??{})});
     if(!r.ok)return fail(r.status,r.status===429?'over_request_rate_limit':'preview_guest_denied');
     const auth=decode(await r.json(),['player']);
     if(!auth||auth.code!==code)return fail(401);
     stash('player',auth);if(lane==='entry')stash('entry',auth);
     return ok(auth);
    }catch{return fail();}
   })().finally(()=>{guestChange=null;});
   return guestChange;
 }

 // The original workspace already offers a same-origin MessagePort to the
 // popup it opened. Use that single capability for HTTP and native WebSocket.
 // No teacher JWT is read here, nor is the ticket put in URLs or storage.
 let projection=null,projectorProofBinding=null,port=null,ready=false,ask=null,serial=0;
 const currentCode=()=>new URL(root.location.href).searchParams.get('room')?.toUpperCase();
 const projectorPhases=new Set(['lobby','countdown','question','result','intermission','finished']);
 const projectorNonceShape=/^[A-Za-z0-9_-]{42}[AEIMQUYcgkosw048]$/;
 function projectorTicketState(ticket){
   const binding=projectorProofBinding;
   return presenter&&binding?.credential===projection&&projection?.ticket===ticket&&
     projection.code===currentCode()&&projection.expires_at>Date.now()/1000?binding:null;
 }
 function bindProjectorTicket(credential){
   projectorProofBinding?.settle();
   let settle;
   const proved=new Promise(resolve=>{settle=resolve;});
   projectorProofBinding={credential,nonce:null,proved,settle};
 }
 function learnProjectorChallenge(binding,result,nonce){
   const {credential}=binding;
   if(projectorTicketState(credential.ticket)!==binding||binding.nonce!==null||
     !projectorNonceShape.test(nonce??'')||!result||typeof result!=='object'||Array.isArray(result)||
     Object.hasOwn(result,'error')||result.code!==credential.code||!projectorPhases.has(result.phase))return;
   binding.nonce=nonce;
   binding.settle();
 }
 const projectorError=(kind='projector_ticket_unavailable',status=401)=>Object.assign(Error(kind),{code:kind,status});
 let channelRoom=null,channelSerial=0;
 function unsubscribe(f){if(!f)return;for(const [sig,fn] of f.demands??[]){if(sig)sig.removeEventListener('abort',fn)}f.demands?.clear()}
 function dropRequest(f,error){if(ask===f)ask=null;if(f){f.done=null;unsubscribe(f);settleWait(f,error)}}
 function track(f,signal){
   const sig=signal??null;if(f.demands.has(sig))return;
   const remove=()=>{f.demands.delete(sig);if(!f.demands.size&&ask===f)dropRequest(f,projectorError('projector_ticket_unavailable',401))};
   f.demands.set(sig,remove);sig?.addEventListener('abort',remove,{once:true});
 }
 function accept(f){
   const c=f?.done;
   if(!c||ask!==f||f.channel!==channelSerial||!port||!ready||f.code!==currentCode()||channelRoom!==c.room||!f.demands.size||c.expires_at<=Date.now()/1000+5)return null;
   ask=null;f.done=null;unsubscribe(f);projection=c;
   if(pages)bindProjectorTicket(projection);
   settleWait(f,null,c);return c;
 }
 function settleWait(f,error,value){
   if(!f?.wait)return;const w=f.wait;f.wait=null;
   if(w.timer!==null)clearTimeout(w.timer);
   if(error)w.reject(error);else w.resolve(value);
 }
 function closeProjection(error=projectorError()){
   const p=port;port=null;ready=false;channelRoom=null;channelSerial++;
   projection=null;
   projectorProofBinding?.settle();projectorProofBinding=null;
   if(p)p.close();
   const f=ask;dropRequest(f,error);
 }
 function bindWait(f,first){
   if(f.wait)return f.wait.promise;
   let resolve,reject;const promise=new Promise((yes,no)=>{resolve=yes;reject=no});
   const w=f.wait={promise,resolve,reject,timer:null};
   // The existing 4s UI bound is not an authoritative refusal. Let the original
   // bounded host operation finish; a regular reader can join it, never issue twice.
   if(first)w.timer=setTimeout(()=>{
     if(ask!==f||f.wait!==w)return;
     if(!port||!ready||!f.sent){closeProjection();return}
     settleWait(f,projectorError('projector_ticket_pending',0));
   },4000);
   return promise;
 }
 function issue(){
   if(ready&&ask&&!ask.sent){
     ask.sent=true;ask.channel=channelSerial;
     try{port.postMessage({type:'ticket',id:ask.id})}catch{closeProjection()}
   }
 }
 function offer(e){
   if(port||e.origin!==loc.origin||!e.source||e.source===root||e.data?.type!=='qwiz-projector-offer'||e.data.code!==currentCode())return;
   const ch=new root.MessageChannel(),p=port=ch.port1,epoch=++channelSerial,scope=currentCode();
   channelRoom=id.test(e.data.room??'')?e.data.room:null;
   p.onmessage=ev=>{
     if(port!==p||epoch!==channelSerial)return;
     const m=ev.data;
     if(currentCode()!==scope||m?.type==='closed'){closeProjection();return}
     if(m?.type==='ready'){
       if(m.room!==undefined&&(!id.test(m.room)||channelRoom&&channelRoom!==m.room)){closeProjection();return}
       if(m.room)channelRoom=m.room;ready=true;issue();return;
     }
     if(!ask||!ask.sent||ask.channel!==epoch||ask.id!==m?.id||ask.code!==scope)return;
     const f=ask;
     if(m.error){
       if(m.kind==='pending'){dropRequest(f,projectorError('projector_ticket_pending',0));}
       else closeProjection(projectorError('projector_ticket_unavailable',m.status===403?403:401));
       return;
     }
     if(!id.test(m.room??'')||channelRoom&&channelRoom!==m.room||!pass.test(m.ticket??'')||!safe(m.expires_at)||m.expires_at<=Date.now()/1000){closeProjection();return}
     // A soft UI deadline does not cancel the underlying request. Keep its one
     // completion only on the originating live channel, until the regular reader
     // consumes it. Aborted demand, substituted channels/rooms and unknown IDs
     // cannot populate the installed credential.
     channelRoom=m.room;f.done=Object.freeze({code:scope,room:m.room,ticket:m.ticket,expires_at:m.expires_at});
     if(f.wait&&!accept(f))dropRequest(f,projectorError('projector_ticket_pending',0));
   };
   const broken=()=>{if(port===p&&channelSerial===epoch)closeProjection()};
   p.onmessageerror=broken;p.addEventListener?.('close',broken);p.start();
   try{e.source.postMessage({type:'qwiz-projector-connect',code:scope},loc.origin,[ch.port2]);}catch{broken()}
 }
 if(presenter&&root.MessageChannel)root.addEventListener('message',offer);
 function projectorCredential({code,signal}){
   if(signal?.aborted||!presenter||!codeRe.test(code??'')||code!==currentCode())return Promise.reject(projectorError());
   if(projection?.code===code&&projection.expires_at>Date.now()/1000+5)return Promise.resolve(projection);
   if(ask&&ask.code!==code)closeProjection();
   if(ask){
    if(ask.done){const completed=accept(ask);if(completed)return Promise.resolve(completed);dropRequest(ask,projectorError('projector_ticket_pending',0))}
    else{track(ask,signal);return bindWait(ask,false)}
   }
   const f=ask={code,id:++serial,channel:0,wait:null,sent:false,done:null,demands:new Map};track(f,signal);
   const promise=bindWait(f,true);issue();return promise;
 }
 function moderatorDeck(code){
   if(!prepared?.timeline||!hostState||hostState.code!==code||hostState.host!==true)return {slides:[]};
   const timeline=prepared.timeline,questions=prepared.questions,here=Math.max(0,Number(hostState.index)||0);
   const i=hostState.phase==='finished'?timeline.length-1:hostState.phase==='lobby'?0:
      timeline.reduce((chosen,card,index)=>card.type==='round'&&card.first_question<=here?index:chosen,0);
   // Ordinary preview metadata is projected from the native owner response;
   // never synthesize/upsert content or request another read.
   return {slides:[-1,0,1].map(n=>{
     const card=timeline[i+n];
     if(!card)return {position:n,index:-1,kind:n<0?'start':'final',type:n<0?'intro':'finale',title:n<0?'Начало':'Финал',options:[]};
     const q=n===0&&['question','result','countdown'].includes(hostState.phase)?(hostState.question??questions[here]):null;
     if(q){return {position:n,index:here,card_position:i,kind:'question',type:'round',title:card.title,
        prompt:q.prompt??q.text,options:q.options,correct:questions[here]?.solution?.correct??questions[here]?.correct??null};}
     return {position:n,index:card.first_question,card_position:i+n,kind:card.type==='finale'?'final':'activity',type:card.type,title:card.title,options:[]};
   }),phase:hostState.phase,index:here,total:hostState.total,activity_card:i,cards_total:timeline.length};
 }
 function displayCuratedPortrait(method,value){
   if(method!=='qwiz_party_projection_read'&&method!=='qwiz_party_state_read')return value;
   const q=value?.question;
   if(q?.kind!=='portrait'||!Object.hasOwn(q,'portrait_asset')&&!(CLASSROOM_MIXED&&PINNED_RELEASE_ORIGIN!==null))return value;
   const p=q.portrait_asset;
   delete q.portrait_asset;
   const match=typeof p==='string'&&/^\/next\/assets\/portraits-v1\/p(\d{2,3})\.webp$/.exec(p);
   const id=match?Number(match[1]):0;
   const original='https://dimkazantsev.github.io/ORG'+p;
   if(!match||match[0]!==p||id<1||id>200||String(id).padStart(2,'0')!==match[1]
      ||q.media_url!==original||q.illustration_url!==original||loc.protocol!=='https:'){
     delete q.media_url;delete q.illustration_url;return value;
   }
   q.media_url=q.illustration_url=pages?original:loc.origin+p;
   return value;
 }
 function rpc(lane,method,args={}){
   let promise;
   const start=signal=>promise??=(async()=>{
    if(!args||typeof args!=='object'||Array.isArray(args))return off();
    const sample=method===roundSampleRpc;
    if(sample&&!(CLASSROOM_CATALOG&&LOCAL_DURABLE_PARTY&&workspace&&lane==='host'))return off();
    if(sample&&!exactStockRoundSample(args))return roundSampleFailure(400);
    const flagsOperation=flagOperation(method,args),flagsSource=CLASSROOM_CATALOG&&LOCAL_DURABLE_PARTY&&workspace&&lane==='host'&&flagsSourceActions.has(method);
    if(flagsOperation&&!(CLASSROOM_CATALOG&&LOCAL_DURABLE_PARTY&&workspace&&lane==='host'))return off();
    if(flagsOperation&&!exactAuthoredFlagInput(flagsOperation,args))return authoredFlagFailure(flagsOperation,400);
    const deletingBuild=method==='qwiz_studio'&&args.p_action==='build_delete';
    if(deletingBuild&&!(CLASSROOM_CATALOG&&LOCAL_DURABLE_PARTY&&workspace&&lane==='host'))return off();
    if(deletingBuild&&!exactSavedBuildDelete(args))return savedBuildDeleteFailure(400);
    const management=method===removeRoomRpc||method===clearArchiveRpc;
    if(management&&!(CLASSROOM_CATALOG&&LOCAL_DURABLE_PARTY&&workspace&&lane==='host'))return off();
    const managementOperation=management?exactRoomManagement(method,args):null;
    if(management&&!managementOperation)return roomManagementFailure(method===removeRoomRpc?'room-remove':args.p_confirm===true?'archive-remove':'archive-count',400);
    const teamAction=method==='qwiz_team_admin'?exactStockTeamAdmin(args):null;
    if(method==='qwiz_team_admin'&&!teamAction)return off();
    const scopedLobby=CLASSROOM_CATALOG&&method==='qwiz_lobby_action';
    const lobbyRole=scopedLobby?exactStockLobbyAction(args):null;
    if(scopedLobby&&!lobbyRole)return off();
    const captainInvite=CLASSROOM_CATALOG&&method==='qwiz_join_team'&&args.p_inviter!=null;
    if(captainInvite){
     const qr=stockCaptainQr(args.p_code);
     if(!exactStockCaptainInvite(args)||qr?.team!==args.p_team||qr?.inviter!==args.p_inviter)return off();
    }
    const audioRpc=method==='qwiz_projector_settings'||method==='qwiz_projector_music';
    const audioOperation=audioRpc?exactStockProjectorAudio(method,args):null;
    if(audioRpc&&!audioOperation)return off();
    const audioWrite=audioOperation==='write';
    if(method==='org_quiz_is_admin_check'&&Object.keys(args).length>0)return fail(400);
    if(signal?.aborted)return fail();
    if(lane==='presenter'){
     if(!projectorParty.has(method)||!codeRe.test(args.p_code??''))return off();
     let ticket;
     try{ticket=await projectorCredential({code:args.p_code,signal});}catch(e){return e?.code==='projector_ticket_pending'?fail(0,'projector_ticket_pending'):fail(e?.status===403?403:401,'projector_ticket_unavailable');}
     if(signal?.aborted)return fail();
     try{
      const binding=pages?projectorTicketState(ticket.ticket):null;
      if(pages&&!binding)return fail(401);
      const r=await sendRequest('/rest/v1/rpc/'+method,args,{headers:{'x-qwiz-projector-ticket':ticket.ticket},signal});
      if(!r.ok)return fail(r.status);
      const value=await r.json();
      if(binding){
        if(projectorTicketState(ticket.ticket)!==binding)return fail(401);
        if(method==='qwiz_party_projection_read'&&r.status===200)learnProjectorChallenge(binding,value,r.headers.get('DPoP-Nonce'));
      }
      return ok(displayCuratedPortrait(method,value));
     }catch{return fail();}
    }
    if(!(LOCAL_DURABLE_PARTY?ownerParty.has(method)||playerParty.has(method):ownerOnly.has(method)))return off();
    let result=await read(lane);
    if(result.error)return audioWrite?projectorWriteFailure(result.error.status):
      managementOperation&&result.error.code==='owner_access_unavailable'?roomManagementFailure(managementOperation,result.error.status):result;
    let auth=result.data;
    if(!auth)return audioWrite?projectorWriteFailure(401):method==='org_quiz_is_admin_check'?ok(false):workspaceHost(lane)?hostSessionRequired(result.sessionStatus):fail(401);
    if((lobbyRole&&auth.role!==lobbyRole)||(captainInvite&&auth.role!=='player'))return fail(403);
    if(auth.role==='player'){
     if(method==='org_quiz_is_admin_check')return ok(false);
     if(!playerParty.has(method))return off();
     if(method==='qwiz_student_identity')return args.p_action==='me'?ok(null):off();
     if(['org_next_join','qwiz_join_team'].includes(method)&&auth.code!==args.p_code){
       // A conscious original Join in another room gets one fresh scoped
       // claim; automatic restore/read never mints a different identity.
       if(codeInput()!==args.p_code||nameInput()!==args.p_name)return fail(403);
       result=await admitGuest(lane,args.p_code,args.p_name);
       if(result.error)return result;
       auth=result.data;
     }
    }else{
     if(!(LOCAL_DURABLE_PARTY?ownerParty:ownerOnly).has(method))return off();
     if(method==='qwiz_host_slide_deck'){
       const row=privateSlides.get(args.p_code);
       if(row?.user===auth.session.user.id)return ok(row.deck);
       if(typeof CLASSROOM_REPEAT!=='undefined'&&CLASSROOM_REPEAT)return ok({slides:[]});
       return ok(moderatorDeck(args.p_code));
     }
    }
    const teacherRights=pages&&method==='org_quiz_is_admin_check';
    try{
     const headers={authorization:'Bearer '+auth.session.access_token};
     if(LOCAL_DURABLE_PARTY)headers['x-qwiz-preview-role']=auth.role;
     const geoState=geography(method,args,auth,headers);
     if(geoState===false)return fail(428);
     const r=await sendRequest('/rest/v1/rpc/'+method,args,{headers,signal});
     const rejected=auth.role==='host'&&workspaceHost(lane)?workspaceSessionStatus(r):null;
     if(rejected&&rejectHost(lane,auth,rejected))signalWorkspaceSessionLoss(rejected);
     if(audioWrite&&!r.ok)return projectorWriteRefusal(r);
     if(rejected&&method!=='org_quiz_is_admin_check')return hostSessionRequired(rejected);
     if(teamAction&&r.status===409){const denied=await stockTeamFailure(r,teamAction);if(denied)return denied;}
     if((flagsOperation||flagsSource)&&!r.ok){
       let reason;if(r.status===409||r.status===413){try{reason=(await r.json())?.error}catch{}}
       if(scopedFlagReason(flagsOperation,flagsSource,r.status,reason))return authoredFlagFailure(flagsOperation,r.status,reason);
       if(flagsOperation)return authoredFlagFailure(flagsOperation,r.status);
     }
     if(managementOperation&&!r.ok){
       let reason=null;if(r.status===409){try{reason=(await r.json())?.error}catch{}}
       return roomManagementFailure(managementOperation,r.status,reason);
     }
     if(!r.ok){
       if(geoState&&[409,428].includes(r.status)){geoState.tag=geoState.operation=null;}
       return teacherRights?teacherFailure('rights',r.status):sample?roundSampleFailure(r.status):deletingBuild?savedBuildDeleteFailure(r.status):fail(r.status);
     }
     if(geoState&&geo===geoState){
       const tag=r.headers.get('etag');geoState.tag=typeof tag==='string'&&tag.startsWith('"qg:'+geoState.room+':')?tag:null;geoState.operation=null;
     }
     const v=displayCuratedPortrait(method,await r.json());
     if(flagsOperation&&!exactAuthoredFlagResult(flagsOperation,v,args.p_input))return authoredFlagFailure(flagsOperation,502);
     if(deletingBuild&&!confirmedSavedBuildDelete(v,args.p_input.id))return savedBuildDeleteFailure(502);
     if(managementOperation&&!exactRoomManagementResult(managementOperation,v))return roomManagementFailure(managementOperation,502);
     if(sample&&(!v||Object.keys(v).join(',')!=='items'||!Array.isArray(v.items)||v.items.length>args.p_count))
      return roundSampleFailure(502);
     if(audioWrite&&(method==='qwiz_projector_music'?
       !(v&&typeof v.music_enabled==='boolean'&&Object.keys(v).join(',')==='music_enabled'):
       !exactProjectorPreferences(v)))return projectorWriteFailure(502);
     if(teacherRights&&typeof v!=='boolean')return teacherFailure('rights');
     if(auth.role==='host'&&['qwiz_prepare_room','qwiz_prepare_room_mode'].includes(method)&&v?._pilot_editor_deck){
       const deck=v._pilot_editor_deck;
       if(Array.isArray(deck.timeline)&&Array.isArray(deck.questions))prepared=deck;
       delete v._pilot_editor_deck;
     }
     if(auth.role==='host'&&method==='qwiz_party_state_read'&&v?.host===true&&v.code===args.p_code){
       const deck=v._native_teacher_slides;delete v._native_teacher_slides;
       if(Array.isArray(deck?.slides)&&deck.slides.length===3&&codeRe.test(v.code)){
         const rev=String(v.control_revision??'');const prior=privateSlides.get(v.code);
         if(!prior||prior.user!==auth.session.user.id||!/^\d+$/.test(rev)||!/^\d+$/.test(prior.rev)||BigInt(rev)>=BigInt(prior.rev)){
           privateSlides.delete(v.code);privateSlides.set(v.code,{user:auth.session.user.id,rev,deck});
           if(privateSlides.size>2)privateSlides.delete(privateSlides.keys().next().value);
         }
       }else{privateSlides.delete(v.code);}
       hostState=v;
     }
     return ok(v);
    }catch(error){return audioWrite?projectorWriteFailure(error?.name==='SyntaxError'?502:0):teacherRights?teacherFailure('rights',0,error):sample?roundSampleFailure():managementOperation?roomManagementFailure(managementOperation,error?.name==='SyntaxError'?502:0):deletingBuild?savedBuildDeleteFailure(error?.name==='SyntaxError'?502:0):flagsOperation?authoredFlagFailure(flagsOperation,error?.name==='SyntaxError'?502:0):fail();}
   })();
   return Object.freeze({then:(resolve,reject)=>start().then(resolve,reject),abortSignal:signal=>start(signal)});
 }
 const channel=()=>{throw Error('preview_legacy_transport_disabled');};
 const noSession=async()=>ok({session:null});
 const deniedRpc=()=>off();
 const make=lane=>Object.freeze({rpc:(method,args)=>rpc(lane,method,args),
   auth:Object.freeze({
     getSession:lane==='presenter'?noSession:options=>getSession(lane,options),
     signInWithPassword:lane==='entry'?signInWithPassword:off,
     signOut:lane==='host'||lane==='entry'?signOut:off,
     signInAnonymously:LOCAL_DURABLE_PARTY&&entry?async()=>{
       const result=await admitGuest(lane);
       return result.error?result:ok({session:result.data.session,user:result.data.session.user});
     }:off
   }),channel,removeChannel:async()=>{}});
 const isolatedOff=Object.freeze({rpc:deniedRpc,auth:Object.freeze({getSession:noSession,
   signInAnonymously:off,signInWithPassword:off,signOut:off}),channel,removeChannel:async()=>{}});
 const isolated=entry&&LOCAL_DURABLE_PARTY?make('player'):isolatedOff;
 const primary=make(entry?'entry':presenter?'presenter':'host');
 Object.defineProperty(root,'supabase',{value:Object.freeze({
   createClient(_unusedUrl,_unusedKey,options){return options?.auth?.storageKey?isolated:primary;}
 })});
 if(LOCAL_DURABLE_PARTY)Object.defineProperty(root,'QwizRustRealtime',{value:Object.freeze({
   enabled:true,nativeRpc:true,...(CLASSROOM_CATALOG?{archiveConfirmation:true,authoredFlags:true}:{}),endpoint:pages?pages.realtime:'/stand/room-events/ws',...(pages?{pagesTransport:true,pagesWsProtocols,localTeacherExitPending:()=>ownerLogoutUnconfirmed}:{}),...(presenter?{projectorCredential}:{})
 })});
})(globalThis);
