(function(){
  'use strict';

  if(window.MANAGEMENT_CLOUD)return;

  const config=(window.MANAGEMENT_APP_CONFIG&&window.MANAGEMENT_APP_CONFIG.cloud)||{enabled:false};
  let provider=null;
  let timer=0;
  let retryTimer=0;
  let inFlight=false;
  let pendingSnapshot=null;
  let lastChecksum=null;
  let retryAttempt=0;
  let conflictState=null;

  const MAX_RETRIES=Math.max(0,Number(config.maxRetries)||5);
  const BASE_RETRY_MS=Math.max(500,Number(config.retryBaseMs)||2000);

  const state={
    enabled:config.enabled===true,
    status:config.enabled===true?'waiting-for-provider':'local-only',
    lastAttemptAt:null,
    lastSyncedAt:null,
    lastVersion:null,
    retryAttempt:0,
    error:null,
    conflict:null
  };

  function emit(name,detail){
    window.dispatchEvent(new CustomEvent(name,{detail:detail}));
  }

  function setState(next){
    Object.assign(state,next);
    emit('management:cloud-status',Object.assign({},state));
  }

  // Deterministic FNV-1a 32-bit hash over canonicalized workspace payload (ignoring savedAt / section)
  function snapshotChecksum(snapshot){
    if(!snapshot||typeof snapshot!=='object')return '';
    try{
      const comparable=Object.assign({},snapshot,{savedAt:null,section:null});
      const text=JSON.stringify(comparable);
      let hash=0x811c9dc5;
      for(let i=0;i<text.length;i++){
        hash^=text.charCodeAt(i);
        hash=Math.imul(hash,0x01000193);
      }
      return (hash>>>0).toString(16)+':'+text.length;
    }catch(_error){
      return String(Date.now());
    }
  }

  function localSnapshot(){
    const reliability=window.MANAGEMENT_RELIABILITY;
    return reliability&&typeof reliability.exportData==='function'?reliability.exportData():null;
  }

  function clearRetry(){
    if(retryTimer){clearTimeout(retryTimer);retryTimer=0;}
    retryAttempt=0;
  }

  function scheduleRetry(snapshot){
    if(!state.enabled||retryAttempt>=MAX_RETRIES||navigator.onLine===false)return;
    const delay=Math.min(60000,BASE_RETRY_MS*Math.pow(2,retryAttempt));
    retryAttempt+=1;
    setState({retryAttempt:retryAttempt});
    clearTimeout(retryTimer);
    retryTimer=setTimeout(()=>{retryTimer=0;syncNow(snapshot,{force:false});},delay);
  }

  async function syncNow(snapshot,options){
    const opts=options||{};
    if(!state.enabled){setState({status:'local-only',error:null});return {ok:false,reason:'disabled'};}
    if(!provider||typeof provider.push!=='function'){setState({status:'waiting-for-provider',error:null});return {ok:false,reason:'provider-not-registered'};}
    if(navigator.onLine===false){setState({status:'offline'});return {ok:false,reason:'offline'};}

    const data=snapshot||localSnapshot();
    if(!data)return {ok:false,reason:'workspace-not-ready'};

    const checksum=snapshotChecksum(data);
    if(!opts.force&&lastChecksum&&checksum===lastChecksum&&!conflictState){
      return {ok:true,skipped:true,reason:'unchanged'};
    }

    if(inFlight){
      pendingSnapshot=data;
      return {ok:false,reason:'queued'};
    }

    inFlight=true;
    setState({status:'syncing',lastAttemptAt:new Date().toISOString(),error:null});
    try{
      const result=await provider.push(data,{
        conflictPolicy:config.conflictPolicy||'version-check',
        expectedVersion:opts.expectedVersion!==undefined?opts.expectedVersion:state.lastVersion
      });
      if(result&&result.conflict){
        conflictState={
          localSnapshot:data,
          serverData:result.serverData||null,
          serverVersion:result.serverVersion||null
        };
        clearRetry();
        setState({status:'conflict',conflict:{serverVersion:conflictState.serverVersion},error:null});
        emit('management:cloud-conflict',Object.assign({},conflictState));
        return {ok:false,reason:'conflict',conflict:conflictState};
      }
      lastChecksum=checksum;
      conflictState=null;
      clearRetry();
      const nextVersion=result&&typeof result.version==='number'?result.version:state.lastVersion;
      setState({status:'synced',lastSyncedAt:new Date().toISOString(),lastVersion:nextVersion,retryAttempt:0,conflict:null,error:null});
      return {ok:true,result:result};
    }catch(error){
      const message=error&&error.message?error.message:'Cloud sync failed';
      setState({status:'error',error:message});
      scheduleRetry(data);
      return {ok:false,reason:'sync-error',error:message};
    }finally{
      inFlight=false;
      if(pendingSnapshot&&!conflictState){
        const next=pendingSnapshot;
        pendingSnapshot=null;
        schedule(next);
      }
    }
  }

  async function resolveConflict(choice){
    if(!conflictState)return {ok:false,reason:'no-conflict'};
    const current=conflictState;
    if(choice==='server'&&current.serverData){
      const reliability=window.MANAGEMENT_RELIABILITY;
      if(reliability&&typeof reliability.restore==='function'){
        reliability.restore(current.serverData);
      }
      conflictState=null;
      lastChecksum=snapshotChecksum(localSnapshot());
      setState({status:'synced',lastVersion:current.serverVersion,conflict:null,error:null});
      return {ok:true,resolution:'server'};
    }
    if(choice==='local'){
      conflictState=null;
      return syncNow(current.localSnapshot,{force:true,expectedVersion:current.serverVersion});
    }
    return {ok:false,reason:'unknown-choice'};
  }

  function schedule(snapshot){
    if(!state.enabled)return;
    clearTimeout(timer);
    if(conflictState)return;
    const data=snapshot||localSnapshot();
    const checksum=snapshotChecksum(data);
    if(lastChecksum&&checksum===lastChecksum)return;
    setState({status:provider?'pending':'waiting-for-provider'});
    timer=setTimeout(()=>syncNow(data),Math.max(400,Number(config.syncDebounceMs)||1400));
  }

  function registerProvider(nextProvider){
    if(!nextProvider||typeof nextProvider.push!=='function')throw new TypeError('Cloud provider must implement push(snapshot).');
    provider=nextProvider;
    setState({status:state.enabled?'ready':'local-only',error:null});
  }

  window.addEventListener('management:workspace-saved',event=>schedule(event.detail&&event.detail.workspace));
  window.addEventListener('online',()=>{if(state.enabled){clearRetry();schedule();}});
  window.addEventListener('offline',()=>{if(state.enabled){clearRetry();setState({status:'offline'});}});

  window.MANAGEMENT_CLOUD={
    state:state,
    registerProvider:registerProvider,
    syncNow:syncNow,
    resolveConflict:resolveConflict,
    schedule:schedule,
    getLocalSnapshot:localSnapshot,
    getChecksum:snapshotChecksum
  };
  emit('management:cloud-status',Object.assign({},state));
})();
