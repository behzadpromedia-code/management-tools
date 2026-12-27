(function(){
  'use strict';
  if(window.MGMT_DESIGN_V2) return;

  const COLOR_SCHEME_KEY = 'management-color-scheme';
  const FAV_KEY = 'management-favorites-v1';
  const RECENT_KEY = 'management-recents-v1';

  const I18N = {
    ru: {
      'v2.search': 'Поиск инструмента…',
      'v2.searchShort': 'Поиск',
      'v2.cmdHint': '↑↓ выбор · Enter открыть · Esc закрыть',
      'v2.cmdEmpty': 'Ничего не найдено',
      'v2.favorites': 'Избранное',
      'v2.recents': 'Недавние',
      'v2.allTools': 'Все разделы',
      'v2.favAdd': 'В избранное',
      'v2.favRemove': 'В избранном',
      'v2.themeDark': 'Тёмная тема',
      'v2.themeLight': 'Светлая тема',
      'v2.copySummary': 'Скопировать итог',
      'v2.copied': 'Сводка скопирована в буфер',
      'v2.print': 'Печать / PDF',
      'v2.colName': 'Показатель',
      'v2.colCategory': 'Категория',
      'v2.colPlan': 'План',
      'v2.colFact': 'Факт',
      'v2.colMinutes': 'Минуты',
      'v2.colShare': 'Доля',
      'v2.colStatus': 'Статус',
      'v2.kpiAvg': 'Среднее выполнение',
      'v2.kpiOnTrack': 'В плане (≥ 100%)',
      'v2.kpiRisk': 'Требует внимания'
    },
    en: {
      'v2.search': 'Search tools…',
      'v2.searchShort': 'Search',
      'v2.cmdHint': '↑↓ navigate · Enter open · Esc close',
      'v2.cmdEmpty': 'No matching tools',
      'v2.favorites': 'Favorites',
      'v2.recents': 'Recent',
      'v2.allTools': 'All sections',
      'v2.favAdd': 'Favorite',
      'v2.favRemove': 'Favorited',
      'v2.themeDark': 'Dark mode',
      'v2.themeLight': 'Light mode',
      'v2.copySummary': 'Copy summary',
      'v2.copied': 'Summary copied to clipboard',
      'v2.print': 'Print / PDF',
      'v2.colName': 'Metric',
      'v2.colCategory': 'Category',
      'v2.colPlan': 'Plan',
      'v2.colFact': 'Actual',
      'v2.colMinutes': 'Minutes',
      'v2.colShare': 'Share',
      'v2.colStatus': 'Status',
      'v2.kpiAvg': 'Average achievement',
      'v2.kpiOnTrack': 'On track (≥ 100%)',
      'v2.kpiRisk': 'Needs attention'
    },
    de: {
      'v2.search': 'Werkzeug suchen…',
      'v2.searchShort': 'Suche',
      'v2.cmdHint': '↑↓ wählen · Enter öffnen · Esc schließen',
      'v2.cmdEmpty': 'Keine Treffer',
      'v2.favorites': 'Favoriten',
      'v2.recents': 'Zuletzt genutzt',
      'v2.allTools': 'Alle Bereiche',
      'v2.favAdd': 'Merken',
      'v2.favRemove': 'Gemerkt',
      'v2.themeDark': 'Dunkles Design',
      'v2.themeLight': 'Helles Design',
      'v2.copySummary': 'Zusammenfassung kopieren',
      'v2.copied': 'Zusammenfassung kopiert',
      'v2.print': 'Drucken / PDF',
      'v2.colName': 'Kennzahl',
      'v2.colCategory': 'Kategorie',
      'v2.colPlan': 'Plan',
      'v2.colFact': 'Ist',
      'v2.colMinutes': 'Minuten',
      'v2.colShare': 'Anteil',
      'v2.colStatus': 'Status',
      'v2.kpiAvg': 'Ø Erfüllung',
      'v2.kpiOnTrack': 'Im Plan (≥ 100%)',
      'v2.kpiRisk': 'Aufmerksamkeit nötig'
    },
    fa: {
      'v2.search': 'جستجوی ابزار…',
      'v2.searchShort': 'جستجو',
      'v2.cmdHint': '↑↓ انتخاب · Enter باز کردن · Esc بستن',
      'v2.cmdEmpty': 'موردی یافت نشد',
      'v2.favorites': 'علاقه‌مندی‌ها',
      'v2.recents': 'اخیر',
      'v2.allTools': 'همه بخش‌ها',
      'v2.favAdd': 'نشان‌گذاری',
      'v2.favRemove': 'نشان‌شده',
      'v2.themeDark': 'حالت تیره',
      'v2.themeLight': 'حالت روشن',
      'v2.copySummary': 'کپی خلاصه',
      'v2.copied': 'خلاصه در کلیپ‌بورد کپی شد',
      'v2.print': 'چاپ / PDF',
      'v2.colName': 'شاخص',
      'v2.colCategory': 'دسته‌بندی',
      'v2.colPlan': 'برنامه',
      'v2.colFact': 'عملکرد',
      'v2.colMinutes': 'دقیقه',
      'v2.colShare': 'سهم',
      'v2.colStatus': 'وضعیت',
      'v2.kpiAvg': 'میانگین تحقق',
      'v2.kpiOnTrack': 'در برنامه (≥ ۱۰۰٪)',
      'v2.kpiRisk': 'نیازمند توجه'
    }
  };

  if(typeof TRANSLATIONS !== 'undefined'){
    Object.keys(I18N).forEach(lang => Object.assign(TRANSLATIONS[lang], I18N[lang]));
  }

  function vt(key){
    const lang = typeof currentLang !== 'undefined' ? currentLang : 'ru';
    return (I18N[lang] && I18N[lang][key]) || I18N.ru[key] || key;
  }

  function readList(key){
    try{
      const arr = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(arr) ? arr : [];
    }catch(_e){ return []; }
  }
  function writeList(key, list){
    try{ localStorage.setItem(key, JSON.stringify(list)); }catch(_e){}
  }

  function esc(v){
    return window.MGMT_DOM && window.MGMT_DOM.escapeHtml
      ? window.MGMT_DOM.escapeHtml(v)
      : String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  /* ---------- 1. Color scheme (Light / Dark) & Chart CLR sync ---------- */
  function syncChartPalette(){
    if(typeof CLR === 'undefined') return;
    const dark = document.documentElement.dataset.colorScheme === 'dark';
    const classic = document.documentElement.dataset.theme === 'classic';
    if(dark){
      Object.assign(CLR, {
        gold: classic ? '#E2B340' : '#34D399',
        goldSoft: classic ? 'rgba(226,179,64,.16)' : 'rgba(52,211,153,.16)',
        ink: '#EDF2F7',
        teal: classic ? '#34D399' : '#38BDF8',
        rust: '#F87171',
        border: 'rgba(148,163,184,.2)',
        paper: '#090E15',
        panel: '#101722',
        muted: '#8B9AB0',
        ok: '#34D399',
        warn: '#FBBF24',
        danger: '#F87171'
      });
    } else {
      Object.assign(CLR, {
        gold: classic ? '#AD8324' : '#10B981',
        goldSoft: classic ? '#EFE3C3' : '#ECFDF5',
        ink: classic ? '#14181F' : '#0F172A',
        teal: classic ? '#1F6F5C' : '#0284C7',
        rust: classic ? '#A6432F' : '#DC2626',
        border: classic ? '#DEDCD2' : '#DCE5EC',
        paper: classic ? '#F1F3EF' : '#EDF2F6',
        panel: '#FFFFFF',
        muted: classic ? '#6B7178' : '#64748B',
        ok: '#059669',
        warn: '#D97706',
        danger: '#DC2626'
      });
    }
  }

  function setColorScheme(scheme, remember){
    const next = scheme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.colorScheme = next;
    if(remember){
      try{ localStorage.setItem(COLOR_SCHEME_KEY, next); }catch(_e){}
    }
    syncChartPalette();
    const btn = document.getElementById('v2ColorSchemeBtn');
    if(btn){
      const label = next === 'dark' ? vt('v2.themeLight') : vt('v2.themeDark');
      btn.title = label;
      btn.setAttribute('aria-label', label);
    }
    if(typeof SECTION_RENDER !== 'undefined' && typeof currentSection !== 'undefined' && SECTION_RENDER[currentSection]){
      try{ SECTION_RENDER[currentSection](); }catch(_e){}
    }
    if(typeof renderKpi === 'function' && currentSection === 'kpi') try{ renderKpi(); }catch(_e){}
  }

  function toggleColorScheme(){
    setColorScheme(document.documentElement.dataset.colorScheme === 'dark' ? 'light' : 'dark', true);
  }

  /* ---------- 2. Toast helper ---------- */
  let toastTimer = 0;
  function showToast(msg){
    let el = document.getElementById('v2Toast');
    if(!el){
      el = document.createElement('div');
      el.id = 'v2Toast';
      el.className = 'v2-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-open'), 2200);
  }

  /* ---------- 3. Copy Summary & Print ---------- */
  function copyActiveSummary(){
    const section = document.querySelector('.section.active');
    if(!section) return;
    const title = (section.querySelector('.section-title, h1')?.textContent || document.title).trim();
    const lines = [title, '—'.repeat(Math.min(40, title.length))];
    section.querySelectorAll('.stat, .v2-kpi-tile').forEach(tile => {
      const label = tile.querySelector('.stat-label')?.textContent.trim();
      const val = tile.querySelector('.stat-value, .kpi-metric-value')?.textContent.trim();
      if(label && val) lines.push(`${label}: ${val}`);
    });
    const text = lines.join('\n');
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(() => showToast(vt('v2.copied'))).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }
  function fallbackCopy(text){
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try{ document.execCommand('copy'); showToast(vt('v2.copied')); }catch(_e){}
    ta.remove();
  }

  /* ---------- 4. SVG Category Icons in Sidebar ---------- */
  const ICONS = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.9Z"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    moon: '<svg class="ico-moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
    sun: '<svg class="ico-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    print: '<svg viewBox="0 0 24 24"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg>',
    finance: '<svg class="v2-nav-ico" viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 7-8"/><path d="M14 7h6v6"/></svg>',
    marketing: '<svg class="v2-nav-ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v2"/></svg>',
    strategy: '<svg class="v2-nav-ico" viewBox="0 0 24 24"><polygon points="12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9 12 2"/></svg>',
    hr: '<svg class="v2-nav-ico" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/></svg>',
    control: '<svg class="v2-nav-ico" viewBox="0 0 24 24"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z"/><path d="m9 12 2 2 4-4"/></svg>',
    advancedanalytics: '<svg class="v2-nav-ico" viewBox="0 0 24 24"><path d="M4 20V10m6 10V4m6 16v-7m4 7V8"/></svg>',
    strategictemplates: '<svg class="v2-nav-ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    teamtests: '<svg class="v2-nav-ico" viewBox="0 0 24 24"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg>',
    reference: '<svg class="v2-nav-ico" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    fallback: '<svg class="v2-nav-ico" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h6M9 13h6"/></svg>'
  };

  function enhanceSidebarIcons(){
    document.querySelectorAll('#nav .nav-group-toggle').forEach(btn => {
      if(btn.querySelector('.v2-nav-ico')) return;
      const slug = (btn.dataset.group || '').toLowerCase();
      const iconHtml = ICONS[slug] || (slug.includes('test') || slug.includes('lead') ? ICONS.teamtests : ICONS.fallback);
      btn.insertAdjacentHTML('afterbegin', iconHtml);
    });
  }

  /* ---------- 5. Index tools for Command Palette, Favorites & Recents ---------- */
  function collectTools(){
    const items = [];
    const seen = new Set();
    document.querySelectorAll('#nav .nav-item[data-section]').forEach(btn => {
      const id = btn.dataset.section;
      if(!id || seen.has(id)) return;
      seen.add(id);
      const label = (btn.querySelector('[data-i18n]')?.textContent || btn.textContent || id).trim();
      const groupPanel = btn.closest('.nav-group-items');
      const groupBtn = groupPanel && groupPanel.previousElementSibling;
      const groupTitle = groupBtn ? (groupBtn.querySelector('.nav-group-title')?.textContent || '').trim() : '';
      items.push({ id, label, group: groupTitle });
    });
    return items;
  }

  function isFav(id){ return readList(FAV_KEY).includes(id); }
  function toggleFav(id){
    const list = readList(FAV_KEY);
    const idx = list.indexOf(id);
    if(idx >= 0) list.splice(idx, 1); else list.unshift(id);
    writeList(FAV_KEY, list.slice(0, 12));
    renderSidebarQuickList();
    updateSectionFavButtons();
    if(cmdOpen) renderCmdList();
  }
  function pushRecent(id){
    if(!id || id === 'overview') return;
    const list = readList(RECENT_KEY).filter(x => x !== id);
    list.unshift(id);
    writeList(RECENT_KEY, list.slice(0, 5));
    renderSidebarQuickList();
  }

  function renderSidebarQuickList(){
    const box = document.getElementById('v2QuickList');
    if(!box) return;
    const tools = collectTools();
    const map = new Map(tools.map(x => [x.id, x]));
    const favs = readList(FAV_KEY).filter(id => map.has(id));
    const recents = readList(RECENT_KEY).filter(id => map.has(id) && !favs.includes(id)).slice(0, 4);
    if(!favs.length && !recents.length){
      box.hidden = true;
      box.innerHTML = '';
      return;
    }
    box.hidden = false;
    let html = '';
    if(favs.length){
      html += `<div class="v2-quick-heading">${esc(vt('v2.favorites'))}</div>`;
      favs.forEach(id => {
        const item = map.get(id);
        html += `<button type="button" class="v2-quick-item is-fav" data-goto="${esc(id)}">${ICONS.star}<span class="v2-quick-label">${esc(item.label)}</span></button>`;
      });
    }
    if(recents.length){
      html += `<div class="v2-quick-heading">${esc(vt('v2.recents'))}</div>`;
      recents.forEach(id => {
        const item = map.get(id);
        html += `<button type="button" class="v2-quick-item" data-goto="${esc(id)}">${ICONS.clock}<span class="v2-quick-label">${esc(item.label)}</span></button>`;
      });
    }
    box.innerHTML = html;
    box.querySelectorAll('[data-goto]').forEach(btn => {
      btn.addEventListener('click', () => { if(typeof goTo === 'function') goTo(btn.dataset.goto); });
    });
  }

  function updateSectionFavButtons(){
    document.querySelectorAll('.v2-fav-btn[data-fav-sec]').forEach(btn => {
      const id = btn.dataset.favSec;
      const fav = isFav(id);
      btn.classList.toggle('is-fav', fav);
      btn.setAttribute('aria-pressed', String(fav));
      const span = btn.querySelector('span');
      if(span) span.textContent = fav ? vt('v2.favRemove') : vt('v2.favAdd');
    });
  }

  function injectSectionHeadActions(){
    document.querySelectorAll('main .section').forEach(section => {
      if(section.id === 'sec-overview') return;
      const head = section.querySelector('.section-head');
      if(!head || head.querySelector('.v2-head-actions')) return;
      const secId = section.id.replace(/^sec-/, '');
      const actions = document.createElement('div');
      actions.className = 'v2-head-actions';
      actions.innerHTML = `<button type="button" class="v2-fav-btn" data-fav-sec="${esc(secId)}" aria-pressed="false">${ICONS.star}<span>${esc(vt('v2.favAdd'))}</span></button>`;
      head.appendChild(actions);
      actions.querySelector('.v2-fav-btn').addEventListener('click', () => toggleFav(secId));
    });
    updateSectionFavButtons();
  }

  /* ---------- 6. Command Palette (Ctrl+K) ---------- */
  let cmdOpen = false;
  let cmdActiveIdx = 0;
  let cmdFiltered = [];

  function ensureCmdPalette(){
    if(document.getElementById('v2CmdBackdrop')) return;
    const backdrop = document.createElement('div');
    backdrop.id = 'v2CmdBackdrop';
    backdrop.className = 'v2-cmd-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.innerHTML =
      `<div class="v2-cmd-box">` +
        `<div class="v2-cmd-input-wrap">${ICONS.search}<input type="text" class="v2-cmd-input" id="v2CmdInput" autocomplete="off" spellcheck="false" placeholder="${esc(vt('v2.search'))}"><span class="v2-kbd">Esc</span></div>` +
        `<div class="v2-cmd-list" id="v2CmdList"></div>` +
        `<div class="v2-cmd-foot"><span id="v2CmdHint">${esc(vt('v2.cmdHint'))}</span></div>` +
      `</div>`;
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', e => { if(e.target === backdrop) closeCmd(); });
    const input = document.getElementById('v2CmdInput');
    input.addEventListener('input', () => { cmdActiveIdx = 0; renderCmdList(); });
    input.addEventListener('keydown', e => {
      if(e.key === 'Escape'){ e.preventDefault(); closeCmd(); return; }
      if(e.key === 'ArrowDown'){ e.preventDefault(); if(cmdFiltered.length){ cmdActiveIdx = (cmdActiveIdx + 1) % cmdFiltered.length; highlightCmd(); } return; }
      if(e.key === 'ArrowUp'){ e.preventDefault(); if(cmdFiltered.length){ cmdActiveIdx = (cmdActiveIdx - 1 + cmdFiltered.length) % cmdFiltered.length; highlightCmd(); } return; }
      if(e.key === 'Enter'){
        e.preventDefault();
        const chosen = cmdFiltered[cmdActiveIdx];
        if(chosen && typeof goTo === 'function'){ goTo(chosen.id); closeCmd(); }
      }
    });
  }

  function highlightCmd(){
    const nodes = document.querySelectorAll('#v2CmdList .v2-cmd-item');
    nodes.forEach((n, i) => {
      n.classList.toggle('is-active', i === cmdActiveIdx);
      if(i === cmdActiveIdx) n.scrollIntoView({ block: 'nearest' });
    });
  }

  function renderCmdList(){
    const listEl = document.getElementById('v2CmdList');
    const q = (document.getElementById('v2CmdInput')?.value || '').trim().toLowerCase();
    const tools = collectTools();
    const favs = new Set(readList(FAV_KEY));
    const recents = readList(RECENT_KEY);

    let html = '';
    cmdFiltered = [];
    if(!q){
      const map = new Map(tools.map(t => [t.id, t]));
      const favItems = readList(FAV_KEY).filter(id => map.has(id)).map(id => map.get(id));
      const recItems = recents.filter(id => map.has(id) && !favs.has(id)).map(id => map.get(id));
      const rest = tools.filter(t => !favs.has(t.id) && !recents.includes(t.id)).slice(0, 30);

      const renderGroup = (title, items) => {
        if(!items.length) return;
        html += `<div class="v2-cmd-section">${esc(title)}</div>`;
        items.forEach(item => {
          const idx = cmdFiltered.length;
          cmdFiltered.push(item);
          html += `<button type="button" class="v2-cmd-item${idx === cmdActiveIdx ? ' is-active' : ''}" data-idx="${idx}" data-id="${esc(item.id)}">` +
            `<span class="v2-cmd-title">${esc(item.label)}</span>` +
            (item.group ? `<span class="v2-cmd-group">${esc(item.group)}</span>` : '') +
            `<span class="v2-cmd-star${favs.has(item.id) ? ' is-fav' : ''}" data-star="${esc(item.id)}" role="button" tabindex="-1">${ICONS.star}</span>` +
          `</button>`;
        });
      };
      renderGroup(vt('v2.favorites'), favItems);
      renderGroup(vt('v2.recents'), recItems);
      renderGroup(vt('v2.allTools'), rest);
    } else {
      const matched = tools.filter(item =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      );
      if(!matched.length){
        listEl.innerHTML = `<div class="v2-cmd-empty">${esc(vt('v2.cmdEmpty'))}</div>`;
        return;
      }
      matched.forEach((item, idx) => {
        cmdFiltered.push(item);
        html += `<button type="button" class="v2-cmd-item${idx === cmdActiveIdx ? ' is-active' : ''}" data-idx="${idx}" data-id="${esc(item.id)}">` +
          `<span class="v2-cmd-title">${esc(item.label)}</span>` +
          (item.group ? `<span class="v2-cmd-group">${esc(item.group)}</span>` : '') +
          `<span class="v2-cmd-star${favs.has(item.id) ? ' is-fav' : ''}" data-star="${esc(item.id)}" role="button" tabindex="-1">${ICONS.star}</span>` +
        `</button>`;
      });
    }
    listEl.innerHTML = html;
    listEl.querySelectorAll('.v2-cmd-item').forEach(btn => {
      btn.addEventListener('click', e => {
        const star = e.target.closest('[data-star]');
        if(star){ e.stopPropagation(); toggleFav(star.dataset.star); return; }
        const id = btn.dataset.id;
        if(id && typeof goTo === 'function'){ goTo(id); closeCmd(); }
      });
    });
  }

  function openCmd(){
    ensureCmdPalette();
    cmdOpen = true;
    cmdActiveIdx = 0;
    const backdrop = document.getElementById('v2CmdBackdrop');
    const input = document.getElementById('v2CmdInput');
    const hint = document.getElementById('v2CmdHint');
    input.placeholder = vt('v2.search');
    if(hint) hint.textContent = vt('v2.cmdHint');
    input.value = '';
    backdrop.classList.add('is-open');
    renderCmdList();
    setTimeout(() => input.focus(), 10);
  }
  function closeCmd(){
    cmdOpen = false;
    document.getElementById('v2CmdBackdrop')?.classList.remove('is-open');
  }

  /* ---------- 7. Inject Header Controls & Sidebar Search ---------- */
  function injectChromeUpgrades(){
    // Sidebar search + quick list right at top of #nav
    const nav = document.getElementById('nav');
    if(nav && !document.getElementById('v2SidebarSearch')){
      const searchBtn = document.createElement('button');
      searchBtn.type = 'button';
      searchBtn.id = 'v2SidebarSearch';
      searchBtn.className = 'v2-sidebar-search';
      searchBtn.innerHTML = `${ICONS.search}<span>${esc(vt('v2.searchShort'))}</span><kbd class="v2-kbd">Ctrl K</kbd>`;
      searchBtn.addEventListener('click', openCmd);
      nav.prepend(searchBtn);

      const quick = document.createElement('div');
      quick.id = 'v2QuickList';
      quick.className = 'v2-quick-list';
      quick.hidden = true;
      searchBtn.after(quick);
    }

    // Header search trigger + icon buttons (Dark mode, Copy summary, Print/PDF)
    const headerInner = document.querySelector('#siteHeader .site-header-inner');
    const currentWrap = document.querySelector('#siteHeader .site-header-current');
    if(currentWrap && !document.getElementById('v2HeaderSearch')){
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'v2HeaderSearch';
      btn.className = 'v2-header-search';
      btn.innerHTML = `${ICONS.search}<span>${esc(vt('v2.search'))}</span><kbd class="v2-kbd">Ctrl K</kbd>`;
      btn.addEventListener('click', openCmd);
      currentWrap.prepend(btn);
    }
    if(headerInner && !document.getElementById('v2HeaderTools')){
      const tools = document.createElement('div');
      tools.id = 'v2HeaderTools';
      tools.className = 'v2-header-tools';
      const darkLabel = document.documentElement.dataset.colorScheme === 'dark' ? vt('v2.themeLight') : vt('v2.themeDark');
      tools.innerHTML =
        `<button type="button" class="v2-icon-btn" id="v2CopyBtn" title="${esc(vt('v2.copySummary'))}" aria-label="${esc(vt('v2.copySummary'))}">${ICONS.copy}</button>` +
        `<button type="button" class="v2-icon-btn" id="v2PrintBtn" title="${esc(vt('v2.print'))}" aria-label="${esc(vt('v2.print'))}">${ICONS.print}</button>` +
        `<button type="button" class="v2-icon-btn" id="v2ColorSchemeBtn" title="${esc(darkLabel)}" aria-label="${esc(darkLabel)}">${ICONS.moon}${ICONS.sun}</button>`;
      headerInner.appendChild(tools);
      document.getElementById('v2CopyBtn').addEventListener('click', copyActiveSummary);
      document.getElementById('v2PrintBtn').addEventListener('click', () => window.print());
      document.getElementById('v2ColorSchemeBtn').addEventListener('click', toggleColorScheme);
    }

    // Sticky header scroll state (shows current title only after scrolling down)
    const header = document.getElementById('siteHeader');
    if(header){
      const onScroll = () => { header.dataset.scrolled = window.scrollY > 110 ? '1' : '0'; };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  /* ---------- 8. KPI & Timelog Table Headers + 3-Tile Executive Strip ---------- */
  function upgradeKpiAndTimelog(){
    const kpiList = document.getElementById('kpiList');
    if(kpiList && !document.getElementById('v2KpiHead')){
      const head = document.createElement('div');
      head.id = 'v2KpiHead';
      head.className = 'v2-table-head is-kpi';
      head.innerHTML =
        `<span>${esc(vt('v2.colName'))}</span><span>${esc(vt('v2.colPlan'))}</span><span>${esc(vt('v2.colFact'))}</span><span>${esc(vt('v2.colStatus'))}</span><span></span>`;
      kpiList.before(head);
    }
    const tlList = document.getElementById('timelogList');
    if(tlList && !document.getElementById('v2TlHead')){
      const head = document.createElement('div');
      head.id = 'v2TlHead';
      head.className = 'v2-table-head is-timelog';
      head.innerHTML =
        `<span>${esc(vt('v2.colCategory'))}</span><span>${esc(vt('v2.colMinutes'))}</span><span>${esc(vt('v2.colShare'))}</span><span></span>`;
      tlList.before(head);
    }

    // Replace lone KPI average stat box with 3-tile executive strip while keeping #kpi_avg intact
    const kpiAvgEl = document.getElementById('kpi_avg');
    const oldGrid = kpiAvgEl && kpiAvgEl.closest('.stat-grid');
    if(oldGrid && !document.getElementById('v2KpiStrip')){
      const strip = document.createElement('div');
      strip.id = 'v2KpiStrip';
      strip.className = 'v2-kpi-strip';
      strip.innerHTML =
        `<div class="v2-kpi-tile is-primary">` +
          `<p class="stat-label" id="v2KpiAvgLabel">${esc(vt('v2.kpiAvg'))}</p>` +
          `<p class="kpi-metric-value" id="kpi_avg">–</p>` +
          `<div class="v2-kpi-progress"><i id="v2KpiBar"></i></div>` +
        `</div>` +
        `<div class="v2-kpi-tile">` +
          `<p class="stat-label" id="v2KpiOnLabel">${esc(vt('v2.kpiOnTrack'))}</p>` +
          `<p class="kpi-metric-value is-ok" id="v2KpiOnTrack">0</p>` +
        `</div>` +
        `<div class="v2-kpi-tile">` +
          `<p class="stat-label" id="v2KpiRiskLabel">${esc(vt('v2.kpiRisk'))}</p>` +
          `<p class="kpi-metric-value is-warn" id="v2KpiRisk">0</p>` +
        `</div>`;
      oldGrid.replaceWith(strip);
    }

    // Patch updateKpiSummary / updateKpiRow to use semantic status tokens (--ok / --warn / --danger)
    if(typeof window.updateKpiSummary === 'function' && !window.updateKpiSummary._v2){
      const patchedSummary = function(){
        const list = typeof KPI_STATE !== 'undefined' ? KPI_STATE : [];
        const pcts = list.map(k => k.plan ? (k.fact / k.plan) * 100 : 0);
        const avg = pcts.length ? pcts.reduce((s, p) => s + p, 0) / pcts.length : NaN;
        const onTrack = pcts.filter(p => p >= 100).length;
        const atRisk = pcts.filter(p => p < 80).length;
        const avgEl = document.getElementById('kpi_avg');
        const barEl = document.getElementById('v2KpiBar');
        if(avgEl){
          avgEl.textContent = isFinite(avg) ? Math.round(avg) + '%' : '–';
          avgEl.className = 'kpi-metric-value ' + (!isFinite(avg) ? '' : (avg >= 100 ? 'is-ok' : (avg >= 80 ? 'is-warn' : 'is-danger')));
        }
        if(barEl){
          const clamped = isFinite(avg) ? Math.min(100, Math.max(0, avg)) : 0;
          barEl.style.width = clamped + '%';
          barEl.style.background = avg >= 100 ? 'var(--ok)' : (avg >= 80 ? 'var(--warn)' : 'var(--danger)');
        }
        const okEl = document.getElementById('v2KpiOnTrack');
        const riskEl = document.getElementById('v2KpiRisk');
        if(okEl) okEl.textContent = `${onTrack} / ${list.length}`;
        if(riskEl){
          riskEl.textContent = String(atRisk);
          riskEl.className = 'kpi-metric-value ' + (atRisk > 0 ? 'is-danger' : 'is-ok');
        }
        list.forEach((k, i) => {
          const pct = k.plan ? Math.round((k.fact / k.plan) * 100) : 0;
          const el = document.getElementById('kpiPct_' + i);
          if(el){
            el.textContent = pct + '%';
            el.style.color = pct >= 100 ? 'var(--ok)' : (pct >= 80 ? 'var(--warn)' : 'var(--danger)');
          }
        });
      };
      patchedSummary._v2 = true;
      window.updateKpiSummary = patchedSummary;
      window.updateKpiRow = function(){ patchedSummary(); };
      try{ patchedSummary(); }catch(_e){}
    }
  }

  function refreshV2Labels(){
    const sideSpan = document.querySelector('#v2SidebarSearch span');
    if(sideSpan) sideSpan.textContent = vt('v2.searchShort');
    const hdrSpan = document.querySelector('#v2HeaderSearch span');
    if(hdrSpan) hdrSpan.textContent = vt('v2.search');
    const kpiHead = document.getElementById('v2KpiHead');
    if(kpiHead){
      const s = kpiHead.querySelectorAll('span');
      if(s.length >= 4){ s[0].textContent = vt('v2.colName'); s[1].textContent = vt('v2.colPlan'); s[2].textContent = vt('v2.colFact'); s[3].textContent = vt('v2.colStatus'); }
    }
    const tlHead = document.getElementById('v2TlHead');
    if(tlHead){
      const s = tlHead.querySelectorAll('span');
      if(s.length >= 3){ s[0].textContent = vt('v2.colCategory'); s[1].textContent = vt('v2.colMinutes'); s[2].textContent = vt('v2.colShare'); }
    }
    const l1 = document.getElementById('v2KpiAvgLabel'); if(l1) l1.textContent = vt('v2.kpiAvg');
    const l2 = document.getElementById('v2KpiOnLabel'); if(l2) l2.textContent = vt('v2.kpiOnTrack');
    const l3 = document.getElementById('v2KpiRiskLabel'); if(l3) l3.textContent = vt('v2.kpiRisk');
    const cp = document.getElementById('v2CopyBtn'); if(cp){ cp.title = vt('v2.copySummary'); cp.setAttribute('aria-label', vt('v2.copySummary')); }
    const pr = document.getElementById('v2PrintBtn'); if(pr){ pr.title = vt('v2.print'); pr.setAttribute('aria-label', vt('v2.print')); }
    const th = document.getElementById('v2ColorSchemeBtn');
    if(th){
      const label = document.documentElement.dataset.colorScheme === 'dark' ? vt('v2.themeLight') : vt('v2.themeDark');
      th.title = label; th.setAttribute('aria-label', label);
    }
    renderSidebarQuickList();
    updateSectionFavButtons();
  }

  /* ---------- 9. Interactive Hover Tooltips for Canvas Charts ---------- */
  function ensureTooltip(){
    let tip = document.getElementById('v2ChartTooltip');
    if(!tip){
      tip = document.createElement('div');
      tip.id = 'v2ChartTooltip';
      tip.className = 'v2-chart-tooltip';
      document.body.appendChild(tip);
    }
    return tip;
  }

  function bindCanvasTooltip(canvas){
    if(!canvas || canvas._v2TooltipBound) return;
    canvas._v2TooltipBound = true;
    canvas.addEventListener('mousemove', e => {
      const hits = canvas._mgmtHits;
      if(!hits || !hits.length) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      let match = null;
      for(let i = 0; i < hits.length; i++){
        const h = hits[i];
        if(h.type === 'rect'){
          if(x >= h.x && x <= h.x + h.w && y >= Math.min(h.y, h.y + h.h) && y <= Math.max(h.y, h.y + h.h)){ match = h; break; }
        } else if(h.type === 'arc'){
          const dx = x - h.cx, dy = y - h.cy;
          const dist = Math.hypot(dx, dy);
          if(dist >= h.rIn && dist <= h.rOut){
            let ang = Math.atan2(dy, dx);
            if(ang < -Math.PI / 2) ang += Math.PI * 2;
            if(ang >= h.a0 && ang <= h.a1){ match = h; break; }
          }
        }
      }
      const tip = ensureTooltip();
      if(!match){
        tip.classList.remove('is-visible');
        return;
      }
      tip.innerHTML = `${esc(match.label)}<strong>${esc(match.value)}</strong>`;
      tip.style.left = e.clientX + 'px';
      tip.style.top = e.clientY + 'px';
      tip.classList.add('is-visible');
    });
    canvas.addEventListener('mouseleave', () => {
      document.getElementById('v2ChartTooltip')?.classList.remove('is-visible');
    });
  }

  function hookCharts(){
    if(typeof window.drawBarChart === 'function' && !window.drawBarChart._v2){
      const origBar = window.drawBarChart;
      const wrapped = function(canvasId, labels, values, colors, opts){
        origBar(canvasId, labels, values, colors, opts);
        const canvas = document.getElementById(canvasId);
        if(canvas) bindCanvasTooltip(canvas);
      };
      wrapped._v2 = true;
      window.drawBarChart = wrapped;
    }

    if(typeof window.drawDoughnut === 'function' && !window.drawDoughnut._v2){
      const origDough = window.drawDoughnut;
      const wrapped = function(canvasId, labels, values, colors){
        origDough(canvasId, labels, values, colors);
        const canvas = document.getElementById(canvasId);
        if(!canvas) return;
        const w = canvas.getBoundingClientRect().width || 300;
        const cx = w / 2, cy = 100, rOuter = 78, rInner = 48;
        const total = values.reduce((a, b) => a + (isFinite(b) ? Math.max(b, 0) : 0), 0) || 1;
        let start = -Math.PI / 2;
        canvas._mgmtHits = values.map((v, i) => {
          const val = isFinite(v) ? Math.max(v, 0) : 0;
          const angle = (val / total) * Math.PI * 2;
          const pct = Math.round((val / total) * 100);
          const hit = {
            type: 'arc',
            cx, cy, rIn: rInner, rOut: rOuter,
            a0: start, a1: start + angle,
            label: String(labels[i] || ''),
            value: `${Math.round(val * 100) / 100} (${pct}%)`
          };
          start += angle;
          return hit;
        });
        bindCanvasTooltip(canvas);
      };
      wrapped._v2 = true;
      window.drawDoughnut = wrapped;
    }
  }

  /* ---------- 10. Hook goTo & setTheme & keyboard shortcuts ---------- */
  function hookNavigation(){
    if(typeof window.goTo === 'function' && !window.goTo._v2){
      const orig = window.goTo;
      const wrapped = function(section){
        const r = orig(section);
        pushRecent(section);
        return r;
      };
      wrapped._v2 = true;
      window.goTo = wrapped;
    }
    if(typeof window.setTheme === 'function' && !window.setTheme._v2){
      const orig = window.setTheme;
      const wrapped = function(theme){
        const r = orig(theme);
        syncChartPalette();
        if(typeof SECTION_RENDER !== 'undefined' && SECTION_RENDER[currentSection]){
          try{ SECTION_RENDER[currentSection](); }catch(_e){}
        }
        return r;
      };
      wrapped._v2 = true;
      window.setTheme = wrapped;
    }
  }

  document.addEventListener('keydown', e => {
    if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){
      e.preventDefault();
      if(cmdOpen) closeCmd(); else openCmd();
    }
  });
  document.getElementById('langToggle')?.addEventListener('click', () => setTimeout(refreshV2Labels, 10));

  /* ---------- Boot ---------- */
  syncChartPalette();
  hookCharts();
  hookNavigation();
  injectChromeUpgrades();
  enhanceSidebarIcons();
  injectSectionHeadActions();
  upgradeKpiAndTimelog();
  renderSidebarQuickList();
  // Redraw active chart once with v2 palette + tooltip hitboxes
  if(typeof SECTION_RENDER !== 'undefined' && typeof currentSection !== 'undefined' && SECTION_RENDER[currentSection]){
    try{ SECTION_RENDER[currentSection](); }catch(_e){}
  }

  window.MGMT_DESIGN_V2 = {
    openSearch: openCmd,
    closeSearch: closeCmd,
    setColorScheme,
    toggleColorScheme,
    toggleFav,
    copyActiveSummary,
    refreshLabels: refreshV2Labels
  };
})();
