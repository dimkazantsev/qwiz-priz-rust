/* Read first in every phase. Legacy fallback is limited to server compatibility. */
(function(root){
 'use strict';
 const transitionBudgetMs=2000;
 // The separately attempted transition must not invalidate a successful room read.
 async function followTransition({rpc,read,code,result,current,signal}){
  const controller=new AbortController();
  let timer,onAbort;
  try{
   const stop=new Promise(resolve=>{
    onAbort=()=>{controller.abort();resolve(result);};
    if(signal?.aborted){onAbort();return;}
    signal?.addEventListener('abort',onAbort,{once:true});
    timer=setTimeout(onAbort,transitionBudgetMs);
   });
   if(controller.signal.aborted)return result;
   const advance=async()=>{
    try{
     const tick=await rpc('qwiz_tick',{p_code:code},controller.signal);
     if(tick?.error||tick?.data!==true||!current()||controller.signal.aborted)return result;
     const updated=await rpc(read,{p_code:code},controller.signal);
     return !updated?.error&&updated?.data?.code===code&&current()&&!controller.signal.aborted?updated:result;
    }catch{return result;}
   };
   return await Promise.race([stop,advance()]);
  }finally{
   if(timer!==undefined)clearTimeout(timer);
   signal?.removeEventListener('abort',onAbort);
  }
 }
 // Generated from transition.rs using the same no-network build as its parity tests.
 // This tiny self-contained module ships in this script, avoiding an extra network
 // fetch or a late switch between two readers' in-flight scheduling states.
 const transitionBytes='AGFzbQEAAAABIAZgAn98AX9gAX8AYAJ/fABgAnx8AX9gA398fAF8YAAAAwgHAAEBAgMEBQUEAQEBAQYIAX8BQYDAAAsHWgYGbWVtb3J5AgANcXdpel90cl9iZWdpbgAADnF3aXpfdHJfZmluaXNoAAIMcXdpel90cl9pbml0AAMOcXdpel90cl9pbnNlcnQABAxxd2l6X3RyX3dhaXQABQq4BgeZAQIBfwF8QQAhAgJAAkAgAEEAKAKQxICAAE8NACAAQQ9LDQEgAEEFdCIALQCYwICAAA0AAkAgAEGAwICAAGoiACkDAEIBUg0AIAEgACsDCKEiA0QAAAAAAAAAAGZFDQBBACECIANBACsDiMSAgABjDQELQQEhAiAAQQE6ABggACABOQMIIABCATcDAAsgAg8LIAAQgYCAgAAACwkAEIaAgIAAAAs1AAJAAkAgAEEAKAKQxICAAE8NACAAQQ9LDQEgAEEFdEEAOgCYwICAAAsPCyAAEIGAgIAAAAuUAgMBfwF8An8jgICAgABBgARrIgIkgICAgAACQCABRAAAAAAAwJJAoiIBvUIBhkL/////////b1YNACABmUQAAAAAAAAwQ2YNAAJAIAEgAfwGuSIDYw0AIAMhAQwBCyADRAAAAAAAAPC/oCEBC0EAIQQCQANAIARBgARGDQEgAiAEaiIFQgA3AwAgBUEYakEAOgAAIAVBEGpCADcDACAEQSBqIQQMAAsLQYDAgIAAIAJBgAT8CgAAQQAgAEEARzoAmMSAgABBAEIANwOQxICAAEEAIAFEAAAAAAAwoUCgIgE5A4DEgIAAQQBEAAAAAAB8tUAgAUQAAAAAAHy1QKAgABs5A4jEgIAAIAJBgARqJICAgIAAC3sBAn9BAEEAKAKUxICAACICQQFqQQ9xNgKUxICAAEEAQQAoApDEgIAAQQFqIgNBECADQRBJGzYCkMSAgAACQCACQRBJDQAgAhCBgICAAAALIAJBBXQiA0EAOgCYwICAACADIAAgAaE5A5DAgIAAIANCADcDgMCAgAAgAgvEAQIBfAF/RAAAAAAAAAAAIQMCQAJAIABBACgCkMSAgABPDQAgAEEPSw0BQQAtAJjEgIAADQBEAAAAAAAA+H8gASAAQQV0KwOQwICAAKEiASACIAIgAmIiABsiAiACIAEgASABYiIEGyIBIAIgAWQbIAAgBHIbIgJBACsDgMSAgAAiAWNFDQBEAAAAAAAAWUAgASACoSIDIAMgA2IbIgNEAAAAAAAAWUAgA0QAAAAAAABZQGQbIQMLIAMPCyAAEIGAgIAAAAsDAAALC6kEAQBBgMAAC6AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADChQAAAAAAAFL5AAAAAAAAAAAAAAAAAAAAAAA==';
 let compiledTransition; // module cache only; each reader has a distinct instance
 function transitionPolicy(leader,jitter){
  if(compiledTransition!==null)try{
   if(compiledTransition===undefined){
    const b=atob(transitionBytes),u=new Uint8Array(b.length);
    for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
    compiledTransition=new WebAssembly.Module(u);
   }
   const w=new WebAssembly.Instance(compiledTransition,{}).exports;
   w.qwiz_tr_init(leader?1:0,jitter);
   return {insert:w.qwiz_tr_insert,wait:w.qwiz_tr_wait,begin:w.qwiz_tr_begin,finish:w.qwiz_tr_finish};
  }catch{compiledTransition=null;}
  // Restricted browser compatibility only: same frozen rules if WASM is unavailable.
  const fallback=2200+Math.floor(jitter*1200),retry=leader?5500:5500+fallback,slots=[];
  let cursor=0;
  return {insert(stamp,age){const i=cursor;cursor=(i+1)%16;slots[i]={due:stamp-age,last:null,busy:false};return i;},
   wait(i,stamp,age){age=Math.max(age,stamp-slots[i].due);return !leader&&age<fallback?Math.max(100,fallback-age):0;},
   begin(i,stamp){const s=slots[i],dt=s.last===null?Infinity:stamp-s.last;if(s.busy||(dt>=0&&dt<retry))return false;s.last=stamp;s.busy=true;return true;},
   finish(i){slots[i].busy=false;}};
 }
 function create({read,legacy,leader=false,now=()=>Date.now(),random=()=>Math.random()}){
  let unavailable=false;
  const policy=transitionPolicy(leader,random());
  // JS retains exact key identity only. FIFO slot assignment, due ages, retry
  // state and in-flight admission belong to this controller's Rust instance.
  const recent=new Map(),slots=[];
  return async function roomRead({rpc,code,previous,current=()=>true,defer=()=>{},signal}){
   const call=name=>rpc(name,{p_code:code});
   if(unavailable)return current()?call(legacy):{data:null,error:null};
   let result=await call(read);
   if(result?.error?.code==='PGRST202'||result?.error?.code==='42883'){
    if(!current())return result;
    unavailable=true;
    return call(legacy);
   }
   if(result?.error||!result?.data||!current()||result.data.code!==code)return result;
   if(result.data._transition?.action==='refresh'){
    result=await call(read);
    if(result?.error||!result?.data||!current()||result.data.code!==code)return result;
   }
   const snapshot=result.data,hint=snapshot._transition;
   if(!hint||hint.action==='legacy')return current()?call(legacy):result;
   if(hint.action!=='tick'||snapshot.paused||signal?.aborted)return result;
   const activity=snapshot.activity;
   const key=JSON.stringify([code,snapshot.room_id??null,snapshot.index,snapshot.phase,
    snapshot.ends_at??snapshot.cinema_wait_until??null,activity?.type??null,
    activity?.card_position??activity?.settings?.round_card??null,activity?.settings?._noise_attempt??null]);
   const stamp=now(),serverAge=Math.max(0,Number(hint.age_ms)||0);
   let attempt=recent.get(key);
   if(!attempt){
    const i=policy.insert(stamp,serverAge),victim=slots[i];
    if(victim)recent.delete(victim.key);
    attempt={key,i};recent.set(key,attempt);slots[i]=attempt;
   }
   const wait=policy.wait(attempt.i,stamp,serverAge);
   if(wait!==0){defer(wait);return result;}
   if(!current()||!policy.begin(attempt.i,stamp))return result;
   try{return await followTransition({rpc,read,code,result,current,signal});}
   finally{if(slots[attempt.i]===attempt)policy.finish(attempt.i);}
  };
 }
 root.QwizRoomRead={create};
})(globalThis);


/* Optional Rust invalidation transport. Authoritative HTTP snapshots remain
 * unchanged. Explicit trusted bootstrap is required; existing deployments
 * keep their original channel, including its original broadcast semantics. */
(function(root){
 'use strict';
 const native=new WeakSet();
 const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
 const safe=v=>Number.isSafeInteger(v)&&v>=0;
 const options=()=>({config:{broadcast:{ack:false}}});
 function endpoint(config){
  if(config?.enabled!==true||config?.nativeRpc!==true||!root.WebSocket||!root.location)return null;
  try{
   const page=new URL(root.location.href),url=new URL(config.endpoint,page);
   if(url.protocol==='https:')url.protocol='wss:';
   if(url.protocol==='http:')url.protocol='ws:';
   if(url.pathname!=='/stand/room-events/ws'||url.search||url.hash||url.username||url.password)return null;
   const local=page.protocol==='http:'&&['127.0.0.1','localhost'].includes(page.hostname)
    &&url.protocol==='ws:'&&url.hostname===page.hostname;
   const secure=page.protocol==='https:'&&url.protocol==='wss:'&&url.host===page.host;
   const pages=config.pagesTransport===true&&page.origin==="https://dimkazantsev.github.io"&&["/qwiz-priz-rust/","/qwiz-priz-rust/index.html","/qwiz-priz-rust/workspace.html","/qwiz-priz-rust/presenter.html"].includes(page.pathname)&&url.href==="wss://qwiz-rust-isolated-pilot-20261220.onrender.com/stand/room-events/ws";
   return local||secure||pages?url.href:null;
  }catch{return null}
 }
 function validPage(p,room,cursor){
  if(p?.room!==room||!safe(p.head)||!safe(p.next)||p.next>p.head
     ||typeof p.reset!=='boolean'||typeof p.more!=='boolean'||!Array.isArray(p.events)||p.events.length>32)return false;
  if(p.reset)return p.next===p.head&&!p.more&&p.events.length===0;
  return p.next===cursor+p.events.length&&p.more===(p.next<p.head)
   &&p.events.every((e,i)=>e?.seq===cursor+i+1&&e.kind==='state_changed'&&['ordinary','geography'].includes(e.source));
 }
 // Offer only to the actual same-origin audience window. The popup keeps
 // opener=null; credentials are returned exclusively over a transferred port.
 function projectorHost({target,code,room,issue,current}){
  if(!endpoint(root.QwizRustRealtime)||!root.MessageChannel||!target||!uuid.test(room||''))return ()=>{};
  const origin=root.location.origin;
  let closed=false,port=null,busy=false,last=0,serial=0,timer;
  const active=()=>!closed&&!target.closed&&current();
  function release(){serial++;if(port){try{port.postMessage({type:'closed'})}catch{}port.close();port=null;}}
  function stop(){if(closed)return;closed=true;clearInterval(timer);root.removeEventListener('message',connect);release();}
  function connect(e){
   if(!active()||e.origin!==origin||e.source!==target||e.data?.type!=='qwiz-projector-connect'||e.data.code!==code||e.ports.length!==1)return;
   release();const p=port=e.ports[0],epoch=serial;
   p.onmessage=async ev=>{
    if(!active()||port!==p||epoch!==serial||ev.data?.type!=='ticket'||!safe(ev.data.id))return;
    const id=ev.data.id;
    if(busy||Date.now()-last<1000){p.postMessage({id,error:true,kind:'pending'});return;}
    const job={};busy=job;last=Date.now();
    try{
     const value=await issue(room);
     if(!active()||port!==p||epoch!==serial)return;
     if(value?.room!==room||!/^[0-9a-f]{64}$/.test(value.ticket||'')||!safe(value.expires_at)||value.expires_at<=Date.now()/1000)throw Error('invalid ticket');
     p.postMessage({id,room,ticket:value.ticket,expires_at:value.expires_at});
    }catch(e){if(active()&&port===p&&epoch===serial){
      const s=e?.status,pending=s===0||s===408||s===429||Number.isInteger(s)&&s>=500&&s<=599;
      p.postMessage(pending?{id,error:true,kind:'pending'}:{id,error:true,kind:'denied',status:s===403?403:401});
    }}
    finally{if(busy===job)busy=false;}
   };
   p.start();
   p.onmessageerror=()=>{if(port===p&&epoch===serial)release()};
   p.postMessage({type:'ready',room});
  }
  function offer(){
   if(!active()){stop();return;}
   try{target.postMessage({type:'qwiz-projector-offer',code,room},origin)}catch{stop()}
  }
  root.addEventListener('message',connect);
  timer=setInterval(offer,1500);offer();
  return stop;
 }
 function projectorReceiver(code){
  const origin=root.location.origin;
  let port=null,ready=false,closed=false,pending=null,sequence=0;
  const clear=()=>{port?.close();port=null;ready=false;};
  function fail(){
   const p=pending;pending=null;clear();
   if(p){clearTimeout(p.timer);p.reject(Error('projector ticket unavailable'))}
  }
  function send(){
   if(!ready||!pending||pending.sent)return;
   pending.sent=true;port.postMessage({type:'ticket',id:pending.id});
  }
  function offer(e){
   if(closed||port||e.origin!==origin||!e.source||e.source===root||e.data?.type!=='qwiz-projector-offer'||e.data.code!==code)return;
   const ch=new root.MessageChannel();const p=port=ch.port1;
   p.onmessage=ev=>{
    if(port!==p)return;
    if(ev.data?.type==='ready'){ready=true;send();return;}
    if(!pending||ev.data?.id!==pending.id)return;
    if(ev.data.error){fail();return;}
    const request=pending;pending=null;clearTimeout(request.timer);request.resolve(ev.data);
   };
   p.start();
   try{e.source.postMessage({type:'qwiz-projector-connect',code},origin,[ch.port2]);}catch{fail();}
  }
  root.addEventListener('message',offer);
  return {
   credential(){
    if(closed)return Promise.reject(Error('projector channel closed'));
    if(pending)return pending.promise;
    let resolve,reject;
    const promise=new Promise((a,b)=>{resolve=a;reject=b});
    pending={id:++sequence,promise,resolve,reject,sent:false,timer:setTimeout(fail,4000)};
    send();return promise;
   },
   close(){closed=true;root.removeEventListener('message',offer);fail();}
  };
 }
 function channel(client,code,roomId,role){
  const config=root.QwizRustRealtime,url=endpoint(config);
  if(!url||!['player','host','projector'].includes(role)
   ||(role!=='projector'&&!uuid.test(roomId||'')))return client.channel('org-next-'+code,options());
  const receiver=role==='projector'&&typeof config.projectorCredential!=='function'?projectorReceiver(code):null;
  const handlers=[];
  let status=()=>{},legacy=null,socket=null,closed=false,started=false,generation=0;
  let retry=null,opening=null,attempts=0,cursor=0,room=null;
  const current=g=>!closed&&generation===g;
  const clear=()=>{clearTimeout(retry);clearTimeout(opening);retry=opening=null;};
  function dropLegacy(){
   const old=legacy;legacy=null;
   if(old){try{client.removeChannel(old)?.catch?.(()=>{})}catch{}}
  }
  function dropSocket(){
   const old=socket;socket=null;
   if(old){old.onopen=old.onmessage=old.onerror=old.onclose=null;try{old.close()}catch{}}
  }
  function signal(name,data){
   for(const h of handlers)if(h.type==='broadcast'&&h.filter?.event===name)h.callback(data);
  }
  function fallback(g,reason){
   if(!current(g))return;
   clear();dropSocket();const epoch=++generation;
   status(reason);
   if(!current(epoch))return;
   // Fence old callbacks before switching transports. Only one channel can
   // dispatch hints, including while an asynchronous unsubscribe completes.
   try{
    legacy=client.channel('org-next-'+code,options());
    for(const h of handlers)legacy.on(h.type,h.filter,(...args)=>{if(current(epoch))h.callback(...args)});
    legacy.subscribe((...args)=>{if(current(epoch))status(...args)});
   }catch{legacy=null;}
   const delay=Math.min(30000,2000*2**Math.min(attempts++,4))+Math.floor(Math.random()*500);
   retry=setTimeout(()=>{if(current(epoch))start()},delay);
  }
  async function start(){
   if(closed)return;
   clear();const g=++generation;dropLegacy();dropSocket();
   let ready=false;
   opening=setTimeout(()=>fallback(g,'TIMED_OUT'),5000);
   try{
    let identity;
    if(role==='projector'){
     const p=await (receiver?receiver.credential():config.projectorCredential({code,role}));
     if(!uuid.test(p?.room||'')||!/^[0-9a-f]{64}$/.test(p?.ticket||''))throw Error('projector credential unavailable');
     identity={room:p.room,auth:{kind:'projector',ticket:p.ticket}};
    }else{
     const result=await client.auth.getSession();
     const token=result?.data?.session?.access_token;
     if(result?.error||typeof token!=='string'||!token||token.length>6000)throw Error('member credential unavailable');
     identity={room:roomId,auth:{kind:'member',token}};
    }
    if(!current(g))return;
    if(room!==identity.room){room=identity.room;cursor=0;}
    let ws;
    if(config.pagesTransport===true){
     const protocols=await config.pagesWsProtocols({url,room:identity.room,auth:identity.auth});
     if(!current(g))return;
     const roleProtocol=identity.auth.kind==='projector'?'qwiz-pages-projector-v1':'qwiz-pages-member-v1';
     if(!Array.isArray(protocols)||protocols.length!==2||protocols[0]!==roleProtocol||typeof protocols[1]!=='string'||protocols[1].length>4096||!/^qwiz-dpop\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(protocols[1]))throw Error('Pages proof protocol unavailable');
     ws=new root.WebSocket(url,protocols);
    }else ws=new root.WebSocket(url);
    socket=ws;
    let pending=false;
    ws.onopen=()=>{if(current(g))try{ws.send(JSON.stringify({room,after:cursor,auth:identity.auth}))}catch{fallback(g,'CHANNEL_ERROR')}};
    ws.onerror=()=>fallback(g,'CHANNEL_ERROR');
    ws.onclose=()=>fallback(g,'CLOSED');
    ws.onmessage=e=>{
     if(!current(g))return;
     let p;
     try{if(typeof e.data!=='string'||e.data.length>65536)throw Error();p=JSON.parse(e.data);}catch{fallback(g,'CHANNEL_ERROR');return;}
     if(!validPage(p,room,cursor)){fallback(g,'CHANNEL_ERROR');return;}
     pending=pending||p.reset||p.events.length>0;
     cursor=p.next;
     if(p.more)return;
     if(!ready){
      ready=true;clearTimeout(opening);opening=null;attempts=0;
      // Existing subscription callbacks always request a fresh snapshot,
      // even when the resumed cursor has no missing journal entries.
      status('SUBSCRIBED');pending=false;
      if(current(g))signal('phase',{payload:{changed:true}});
     }else if(pending){pending=false;signal('phase',{payload:{changed:true}});}
    };
   }catch{fallback(g,'CHANNEL_ERROR')}
  }
  const handle={
   topic:'realtime:org-next-'+code,
   on(type,filter,callback){handlers.push({type,filter,callback});return handle},
   subscribe(callback){status=typeof callback==='function'?callback:()=>{};if(!started&&!closed){started=true;Promise.resolve().then(start)}return handle},
   send(message){return legacy?legacy.send(message):Promise.resolve('ok')},
   close(){if(closed)return Promise.resolve();closed=true;++generation;clear();dropSocket();dropLegacy();receiver?.close();return Promise.resolve()}
  };
  native.add(handle);
  return handle;
 }
 function remove(client,handle){return native.has(handle)?handle.close():client?.removeChannel?.(handle)}
 root.QwizRoomEvents={channel,remove,projectorHost};
})(globalThis);

// Non-media table adapter. Uses source's existing DOM/locale output with Rust
// classification and bounded stable ordering. No room identity or payload crosses.
;(()=>{const stage=globalThis.window?.QwizStage??globalThis.QwizStage;if(!stage)return;let kernel;function policy(){if(kernel!==undefined)return kernel;try{const s=atob('AGFzbQEAAAABLwhgB398fHx8fHwBf2ABfAF8YAABf2ADfH98AX9gAnx8AXxgAn9/AX9gAX8AYAAAAwoJAAECAwIEBQYHBQQBAQEBB2AIBm1lbW9yeQIACHJhbmtfY21wAAAJcmFua19jb2xzAAEJcmFua19kYXRhAAIKcmFua19ncm91cAADCnJhbmtfb3JkZXIABApyYW5rX3BsYWNlAAUJcmFua19zb3J0AAYK6AkJrQIAAkACQAJAAkAgAA4CAAECCwJAAkAgAUQAAAAAAAAAAGRFDQAgBEQAAAAAAAAAAGQNAQtBfyAFIAKhIgFEAAAAAAAAAABkIAFEAAAAAAAAAABjGw8LQX8gASAEoSIBRAAAAAAAAAAAZCABRAAAAAAAAAAAYxshAAwCC0F/IAQgAaEiAUQAAAAAAAAAAGQgAUQAAAAAAAAAAGMbIgANAUF/IAIgBaEiAUQAAAAAAAAAAGQgAUQAAAAAAAAAAGMbDwtBfyAEIAGhIgFEAAAAAAAAAABkIAFEAAAAAAAAAABjGyIADQBBfyAGIAOhIgFEAAAAAAAAAABkIAFEAAAAAAAAAABjGyIADQBBfyACIAWhIgFEAAAAAAAAAABkIAFEAAAAAAAAAABjGw8LIAAL2wEBAXwCQCAARAAAAAAAAABAZQ0ARAAAAAAAAAhAIQECQCAARAAAAAAAAAhAYQ0AAkAgAEQAAAAAAAAQQGINAEQAAAAAAAAAQA8LIABEAAAAAAAAGEBlDQACQCAARAAAAAAAACBAZUUNAEQAAAAAAAAQQA8LIABEAAAAAAAAIkBhDQACQCAARAAAAAAAACRAYg0ARAAAAAAAABRADwtEAAAAAAAAEEBEAAAAAAAAFEAgAEQAAAAAAAAoQGUbIQELIAEPC0QAAAAAAADwPyAAIABEAAAAAAAAAABhGwsIAEGAwICAAAsnAEEDQQEgAkQAAAAAAAAAAGQbQQAgARtBACAARAAAAAAAAAAAZBsLCABBgKCCgAALMgAgACABRAAAAAAAAPA/oCIBIAAgAJ2hRAAAAAAAAAAAYRsgASAARAAAAAAAAAAAZBsL3gQBEH9BACECAkAgAEGACEsNACABQQJLDQBBACEDQYCggoAAIQQDQAJAIAAgA0cNAEEBIQJBASEFA0AgBSAATw0DQQAhBAJAAkACQAJAA0ACQCAEIABJDQBBACEDIAAhBANAIARFDQYgA0GAoIKAAGogA0GAgIKAAGooAgA2AgAgBEF/aiEEIANBBGohAwwACwsgBCAEIAVqIgMgACADIABJGyIGIAVqIgMgACADIABJGyIHIAQgB0sbIQggBiEJIAQhAwNAIANBAnRBgKCCgABqIQogBEECdEGAgIKAAGohCyAJQQJ0IgxBgKCCgABqIQ0DQAJAIAggBEcNACAHIQQMAwsgBEEBaiEOAkACQAJAAkACQCAGIANGDQAgCSAHRg0CIANB/wdLDQkgCigCACIPQYAITw0KIAlBgAhPDQgCQCANKAIAIhBBgAhPDQAgASAPQRhsIhErA4DAgIAAIBErA4jAgIAAIBErA5DAgIAAIBBBGGwiESsDgMCAgAAgESsDiMCAgAAgESsDkMCAgAAQgICAgABBAU4NAgwECyAQEIeAgIAAAAsgCUH/B0sNByAMKAKAoIKAACEQCyAEQQJ0IBA2AoCAgoAAIAlBAWohCSAOIQQMBAsgA0H/B0sNASAKKAIAIQ8LIAsgDzYCACAKQQRqIQogC0EEaiELIANBAWohAyAOIQQMAQsLCwtBgAgQh4CAgAAACyAJEIeAgIAAAAtBgAgQh4CAgAAACyAPEIeAgIAAAAsgBUEBdCEFDAALCyAEIAM2AgAgBEEEaiEEIANBAWohAwwACwsgAgsJABCIgICAAAALAwAACw=='),b=Uint8Array.from(s,c=>c.charCodeAt(0));kernel=new WebAssembly.Instance(new WebAssembly.Module(b),{}).exports;}catch{kernel=null;}return kernel;}
const {esc,fmt}=stage,orig={rankingList:stage.rankingList,teamMatrix:stage.teamMatrix,questionStats:stage.questionStats,explicitRank:stage.explicitRank,matrixCols:stage.matrixCols};
function sortRows(rows,mode,k){const list=[...(rows||[])];if(list.length<2)return list;const keys=list.map(r=>mode===0?[Number(r.rank||r.position),Number(r.score)||0,0]:mode===1?[Number(r.correct_rate),Number(r.index),0]:[Number(r.incorrect_rate??100-r.correct_rate),Number(r.index),Number(r.incorrect)]);
// Preserve JS stable-sort behaviour when mixed declared/undeclared ranks make
// the original comparator nontransitive. Rust still owns the comparison.
const ranked=mode===0?keys.reduce((v,a)=>v+(a[0]>0),0):0;
const finite=keys.every(a=>a.every((v,i)=>Number.isFinite(v)||(mode===0&&i===0&&Number.isNaN(v))));
if(list.length<=1024&&finite&&(!ranked||ranked===list.length)){const d=new Float64Array(k.memory.buffer,k.rank_data(),3*list.length);for(let i=0;i<keys.length;i++)d.set(keys[i],3*i);if(k.rank_sort(list.length,mode)){const p=new Uint32Array(k.memory.buffer,k.rank_order(),list.length);return Array.from(p,j=>list[j]);}}
return list.map((v,i)=>i).sort((i,j)=>k.rank_cmp(mode,...keys[i],...keys[j])).map(i=>list[i]);}
 function explicitRank(value,i){const k=policy();if(!k||typeof i!=="number")return orig.explicitRank(value,i);return k.rank_place(Number(value),i)}
 function rankOf(row,isTeam,i){return explicitRank(isTeam?(row.rank||row.position):(row.rank||row.position),i)}
 function rankingList(rows,{isTeam=false,limit=Infinity,dense=false,showCorrect=false,showTime=false}={}){
  const k=policy();if(!k)return orig.rankingList(rows,{isTeam,limit,dense,showCorrect,showTime});const ordered=sortRows(rows,0,k);
  if(!ordered.length)return '<p class="projection-final-empty">Результаты пока недоступны.</p>';
  const visible=ordered.slice(0,limit);
  return '<ol class="finale-rank-list'+(isTeam&&dense&&visible.length>6?' is-dense':'')+'" aria-label="'+(isTeam?'Рейтинг команд':'Личный рейтинг')+'">'+visible.map((r,i)=>{
   const place=rankOf(r,isTeam,i),name=isTeam?(r.name||r.label||'Команда'):(r.nickname||r.name||'Участник');
   const details=[];if(isTeam&&r.boost?.title)details.push(r.boost.title);
   if(isTeam&&showTime&&r.mean_seconds!=null&&Number.isFinite(Number(r.mean_seconds)))details.push(Number(r.mean_seconds).toLocaleString('ru-RU',{minimumFractionDigits:1,maximumFractionDigits:1})+' с / чел.');
   if(!isTeam&&showCorrect&&r.correct!=null)details.push(fmt(r.correct)+' верных');
   return '<li class="finale-rank-row'+(place===1?' is-leader':'')+'"><span class="finale-rank-place" aria-label="Место '+place+'">'+place+'</span><div class="finale-rank-name"><strong>'+esc(name)+'</strong>'+(details.length?'<small>'+esc(details.join(' · '))+'</small>':'')+'</div><b class="finale-rank-score">'+fmt(r.score)+'</b></li>';
  }).join('')+'</ol>'+(ordered.length>visible.length?'<p class="projection-rank-more">Ещё '+(ordered.length-visible.length)+' · полный рейтинг на устройствах игроков</p>':'');
 }
 function matrixCols(n){const k=policy();return !k||typeof n!=="number"?orig.matrixCols(n):k.rank_cols(n)}
 function teamMatrix(rows,{ranked=false,value=t=>fmt(t.score),details=t=>t.boost?.title||''}={}){
  const k=policy();if(!k)return orig.teamMatrix(rows,{ranked,value,details});const items=ranked?sortRows(rows,0,k):[...(rows||[])];
  if(!items.length)return '<p class="round-empty">Результаты пока недоступны</p>';
  return '<ol class="team-matrix team-matrix-results" aria-label="Все команды" style="--matrix-cols:'+matrixCols(items.length)+'">'+items.map((t,i)=>{
   const detail=details(t),place=ranked?rankOf(t,true,i):explicitRank(t.rank,i);return '<li class="team-matrix-card'+(place===1?' is-leader':'')+'" data-team-id="'+esc(t.id??i)+'"><span class="team-matrix-rank">'+place+'</span><strong class="team-matrix-name">'+esc(t.name||t.label||'Команда')+'</strong><b class="team-matrix-score">'+esc(value(t))+'</b>'+(detail?'<small class="team-matrix-detail">'+esc(detail)+'</small>':'')+'</li>';
  }).join('')+'</ol>';
 }

 function questionStats(rows){
  const k=policy();if(!k)return orig.questionStats(rows);const scored=[],eligible=[];for(const x of rows||[]){const flags=k.rank_group(Number(x.participants),+(x.correct_rate!=null),Number(x.answered));if(flags&1)scored.push(x);if(flags&2)eligible.push(x);}
  const items=(list,errors=false)=>list.map(x=>'<li><span class="insight-question-number">'+(Number(x.index)+1)+'</span><div><strong>'+esc(x.prompt)+'</strong><small>'+x.correct+' из '+x.participants+' верно · '+x.incorrect+' ошибок · '+x.unanswered+' без ответа</small></div><b title="'+(errors?'Доля ошибочных ответов':'Доля правильных ответов')+'">'+fmt(errors?(x.incorrect_rate??100-x.correct_rate):x.correct_rate)+'%</b></li>').join('');
  const best=sortRows(scored,1,k).slice(0,3);
  const hardest=sortRows(eligible,2,k).slice(0,3);
  return '<div class="question-insights"><section><h2>Знаем лучше всего</h2><p>Три вопроса с наибольшей долей верных ответов.</p><ol>'+items(best)+'</ol></section><section><h2>Чаще ошибались</h2><p>Три вопроса с наибольшей долей ошибок. Пропуски считаются отдельно.</p><ol>'+items(hardest,true)+'</ol></section></div><details class="all-question-stats"><summary>Все вопросы · '+rows.length+'</summary><ol>'+items(rows)+'</ol></details>';
 }

Object.assign(stage,{explicitRank,matrixCols,rankingList,teamMatrix,questionStats});})();
