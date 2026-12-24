/** Browser-local key continuity for the Pages transport. No credentials in
 * web storage: the tab only names a non-extractable Web Crypto key in IDB.
 */
const slots=new Set(['member','projector']);
const id=/^[a-zA-Z0-9_-]{22}$/;
const ttl=86400000; // local stale-key cleanup only; server owns all session TTLs
const enc=new TextEncoder();
const b64=data=>btoa(String.fromCharCode(...new Uint8Array(data)))
  .replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/g,'');
const random=()=>b64(crypto.getRandomValues(new Uint8Array(16)));
function request(req){
  return new Promise((ok,no)=>{req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error);});
}
function database(){
  const req=indexedDB.open('qwiz-priz-pages-proof-v1',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('ephemeral').createIndex('end','end');
  return request(req);
}
async function stored(mode,id,value){
  const db=await database();
  try{
    const tx=db.transaction('ephemeral',mode==='get'?'readonly':'readwrite'),os=tx.objectStore('ephemeral');
    return await new Promise((ok,no)=>{
      let result;
      tx.oncomplete=()=>ok(result?.result);
      tx.onabort=()=>no(tx.error??Error('local key store refused'));
      if(mode==='get')result=os.get(id);
      else if(mode==='remove')result=os.delete(id);
      else {
        const old=os.index('end').openCursor(IDBKeyRange.upperBound(Date.now()));
        old.onsuccess=()=>{
          const cursor=old.result;
          if(cursor){cursor.delete();cursor.continue();return;}
          const size=os.count();
          size.onsuccess=()=>{if(size.result>=32)tx.abort();else result=os.put(value,id);};
        };
      }
    });
  }finally{db.close();}
}
function configured(value){
  const u=new URL(value);
  return u.protocol==='https:'&&u.origin===value&&!u.username&&!u.password;
}

export function pagesProofClient({frontend,origin,scope='/ORG/rust/'}){
  if(!configured(frontend)||!configured(origin)||frontend!==location.origin||origin===frontend||
     !/^\/(?:[A-Za-z0-9_-]+\/)*$/.test(scope)||!location.pathname.startsWith(scope)||!isSecureContext||window.top!==window)throw Error('Pages proof context unavailable');
  const loading=new Map(),resident=new Map();
  const nonceName=role=>'qwiz-pages-proof-nonce:'+scope+':'+role;
  function nonce(role,value){
    if(slots.has(role)&&typeof value==='string'&&/^[A-Za-z0-9_-]{43}$/.test(value))sessionStorage.setItem(nonceName(role),value);
  }
  async function identity(role,creating){
    if(!slots.has(role))return null;
    const slot='qwiz-pages-key-ref-'+role;
    let ref=sessionStorage.getItem(slot);
    if(id.test(ref??'')){
      const row=await stored('get',ref);
      if(row&&row.role===role&&row.end>Date.now()&&row.privateKey?.extractable===false&&row.publicKey)return row;
      await stored('remove',ref);
      sessionStorage.removeItem(slot);
    }
    if(!creating)return null;
    const pair=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign','verify']);
    if(pair.privateKey.extractable!==false)throw Error('extractable private key refused');
    const {crv,kty,x,y}=await crypto.subtle.exportKey('jwk',pair.publicKey);
    ref=random();
    const row={privateKey:pair.privateKey,publicKey:{crv,kty,x,y},role,end:Date.now()+ttl};
    await stored('put',ref,row);
    sessionStorage.setItem(slot,ref); // nonsecret local index, never accepted by the server
    return row;
  }
  async function proof(role,method,path,{create=false,access,nonce}={}){
    if(!slots.has(role)||!['GET','POST'].includes(method)||typeof path!=='string'||
      !/^\/[a-zA-Z0-9_/-]+$/.test(path)||path.includes('//'))return null;
    let row=resident.get(role);
    if(row?.end<=Date.now()){resident.delete(role);row=null;}
    while(!row){
      let work=loading.get(role);
      if(work){row=await work;if(row||!create)break;continue;}
      work=identity(role,create).finally(()=>{if(loading.get(role)===work)loading.delete(role);});
      loading.set(role,work);row=await work;break;
    }
    if(!row)return null;
    resident.set(role,row);
    const claim={jti:random(),htm:method,htu:origin+path,iat:Math.floor(Date.now()/1000)};
    if(typeof access==='string')claim.ath=b64(await crypto.subtle.digest('SHA-256',enc.encode(access)));
    const challenge=nonce??sessionStorage.getItem(nonceName(role));
    if(typeof challenge==='string')claim.nonce=challenge;
    const pack=x=>b64(enc.encode(JSON.stringify(x)));
    const signed=pack({typ:'dpop+jwt',alg:'ES256',jwk:row.publicKey})+'.'+pack(claim);
    const signature=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},row.privateKey,enc.encode(signed));
    return signed+'.'+b64(signature);
  }
  // A tab may have created its member key long before it joins this class.
  // After the ordinary, signed enrollment response only, retain that SAME key
  // until the original classroom deadline (at most the existing 24h ceiling).
  // This is local garbage-collection metadata, NOT a renewed server grant.
  async function retainSeatKey(untilSeconds){
    const row=resident.get('member'),at=Date.now();
    const until=Math.min(untilSeconds*1000,at+ttl);
    if(!row||!Number.isSafeInteger(untilSeconds)||!Number.isSafeInteger(until)||until<=at)return false;
    if(row.end>=until)return true; // usual case: no additional storage read/write
    const slot='qwiz-pages-key-ref-member',ref=sessionStorage.getItem(slot);if(!id.test(ref??''))return false;
    const db=await database();
    try{
      return await new Promise((ok,no)=>{
        const tx=db.transaction('ephemeral','readwrite'),os=tx.objectStore('ephemeral'),r=os.get(ref);let changed=false;
        tx.onabort=()=>no(tx.error??Error('member key window unavailable'));
        tx.oncomplete=()=>{if(changed&&resident.get('member')===row)row.end=Math.max(row.end,until);ok(changed);};
        r.onsuccess=()=>{
          const hit=r.result;
          if(sessionStorage.getItem(slot)!==ref||resident.get('member')!==row||hit?.role!=='member'||hit.privateKey?.extractable!==false||
             hit.publicKey?.x!==row.publicKey.x||hit.publicKey?.y!==row.publicKey.y)return;
          if(hit.end<until){hit.end=until;os.put(hit,ref);}changed=true;
        };
      });
    }finally{db.close();}
  }
  async function forget(role){
    if(!slots.has(role))return;
    const slot='qwiz-pages-key-ref-'+role;
    const ref=sessionStorage.getItem(slot);
    resident.delete(role);
    sessionStorage.removeItem(slot);sessionStorage.removeItem(nonceName(role));
    if(id.test(ref??''))await stored('remove',ref);
  }
  return Object.freeze({proof,forget,nonce,retainSeatKey});
}
