(function(){
  'use strict';

  if(window.MANAGEMENT_CLOUD)return;

  const config=(window.MANAGEMENT_APP_CONFIG&&window.MANAGEMENT_APP_CONFIG.cloud)||{enabled:false};
  let provider=null;
  let timer=0;
  const state={
    enabled:config.enabled===true,
    status:config.enabled===true?'waiting-for-provider':'local-only',
    lastAttemptAt:null,
    lastSyncedAt:null,
    error:null
  };

  function emit(){
    window.dispatchEvent(new CustomEvent('management:cloud-status',{detail:Object.assign({},state)}));
  }

  function setState(next){Object.assign(state,next);emit();}

  function localSnapshot(){
    const reliability=window.MANAGEMENT_RELIABILITY;
    return reliability&&typeof reliability.exportData==='function'?reliability.exportData():null;
  }

  async function syncNow(snapshot){
    if(!state.enabled){setState({status:'local-only',error:null});return {ok:false,reason:'disabled'};}
    if(!provider||typeof provider.push!=='function'){setState({status:'waiting-for-provider',error:null});return {ok:false,reason:'provider-not-registered'};}
    const data=snapshot||localSnapshot();
    if(!data)return {ok:false,reason:'workspace-not-ready'};
    setState({status:'syncing',lastAttemptAt:new Date().toISOString(),error:null});
    try{
      const result=await provider.push(data,{conflictPolicy:config.conflictPolicy||'version-check'});
      setState({status:'synced',lastSyncedAt:new Date().toISOString(),error:null});
      return {ok:true,result};
    }catch(error){
      setState({status:'error',error:error&&error.message?error.message:'Cloud sync failed'});
      return {ok:false,reason:'sync-error'};
    }
  }

  function schedule(snapshot){
    if(!state.enabled)return;
    clearTimeout(timer);
    setState({status:provider?'pending':'waiting-for-provider'});
    timer=setTimeout(()=>syncNow(snapshot),Math.max(400,Number(config.syncDebounceMs)||1400));
  }

  function registerProvider(nextProvider){
    if(!nextProvider||typeof nextProvider.push!=='function')throw new TypeError('Cloud provider must implement push(snapshot).');
    provider=nextProvider;
    setState({status:state.enabled?'ready':'local-only',error:null});
  }

  window.addEventListener('management:workspace-saved',event=>schedule(event.detail&&event.detail.workspace));
  window.addEventListener('online',()=>{if(state.enabled)schedule();});
  window.addEventListener('offline',()=>{if(state.enabled)setState({status:'offline'});});

  window.MANAGEMENT_CLOUD={
    state,
    registerProvider,
    syncNow,
    schedule,
    getLocalSnapshot:localSnapshot
  };
  emit();
})();
