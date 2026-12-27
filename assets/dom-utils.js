(function(global){
  'use strict';

  const ESC_MAP = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };

  function escapeHtml(value){
    if(value === null || value === undefined) return '';
    return String(value).replace(/[&<>"']/g, function(ch){ return ESC_MAP[ch]; });
  }

  function escapeAttr(value){
    return escapeHtml(value);
  }

  function safeNumber(value, fallback){
    const n = parseFloat(value);
    return Number.isFinite(n) ? n : (fallback === undefined ? 0 : fallback);
  }

  const api = {
    escapeHtml: escapeHtml,
    escapeAttr: escapeAttr,
    safeNumber: safeNumber
  };

  if(typeof global !== 'undefined'){
    global.MGMT_DOM = api;
  }
  if(typeof module !== 'undefined' && module.exports){
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
