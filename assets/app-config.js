(function(){
  'use strict';

  /*
    This file contains public browser configuration only.
    Never place a Supabase service-role key or a currency-provider secret here.
  */
  const existing=window.MANAGEMENT_APP_CONFIG||{};
  const defaults={
    environment:'local',
    cloud:{
      enabled:false,
      provider:'supabase',
      projectUrl:'',
      publishableKey:'',
      syncDebounceMs:1400,
      conflictPolicy:'version-check',
      maxRetries:5,
      retryBaseMs:2000
    },
    exchangeRates:{
      enabled:false,
      endpoint:'',
      baseCurrency:'USD',
      refreshHours:24
    }
  };

  function merge(base,override){
    const result=Object.assign({},base);
    Object.keys(override||{}).forEach(key=>{
      const value=override[key];
      result[key]=value&&typeof value==='object'&&!Array.isArray(value)?merge(base[key]||{},value):value;
    });
    return result;
  }

  window.MANAGEMENT_APP_CONFIG=merge(defaults,existing);
})();

