(function(){
  'use strict';
  if(document.body.dataset.siteChromeReady==='1')return;
  document.body.dataset.siteChromeReady='1';
  if(document.documentElement.dataset.theme==='visual'||(!document.documentElement.dataset.theme&&document.querySelector('.visual-hero')))document.body.classList.add('site-visual-design');

  const copy={
    ru:{'chrome.home':'Домой','chrome.menu':'Меню','chrome.current':'Текущий раздел','chrome.badge':'{n} разделов','chrome.footerText':'{t} инструментов и шаблонов для анализа, планирования и управленческих решений.','chrome.profile':'Мои данные','chrome.glossary':'Справочник','chrome.top':'Наверх ↑','chrome.note':'Принимайте решения увереннее — на основе данных.','chrome.themeClassic':'Классический дизайн','chrome.themeVisual':'Визуальный дизайн'},
    en:{'chrome.home':'Home','chrome.menu':'Menu','chrome.current':'Current section','chrome.badge':'{n} sections','chrome.footerText':'{t} tools and templates for analysis, planning and management decisions.','chrome.profile':'My data','chrome.glossary':'Glossary','chrome.top':'Back to top ↑','chrome.note':'Make decisions with confidence—based on data.','chrome.themeClassic':'Classic design','chrome.themeVisual':'Visual design'},
    de:{'chrome.home':'Start','chrome.menu':'Menü','chrome.current':'Aktueller Bereich','chrome.badge':'{n} Bereiche','chrome.footerText':'{t} Werkzeuge und Vorlagen für Analyse, Planung und Managemententscheidungen.','chrome.profile':'Meine Daten','chrome.glossary':'Glossar','chrome.top':'Nach oben ↑','chrome.note':'Treffen Sie Entscheidungen sicherer – auf Basis von Daten.','chrome.themeClassic':'Klassisches Design','chrome.themeVisual':'Visuelles Design'},
    fa:{'chrome.home':'خانه','chrome.menu':'منو','chrome.current':'بخش فعلی','chrome.badge':'{n} بخش','chrome.footerText':'{t} ابزار و الگو برای تحلیل، برنامه‌ریزی و تصمیم‌های مدیریتی.','chrome.profile':'داده‌های من','chrome.glossary':'واژه‌نامه','chrome.top':'بازگشت به بالا ↑','chrome.note':'با اتکا به داده‌ها مطمئن‌تر تصمیم بگیرید.','chrome.themeClassic':'طراحی کلاسیک','chrome.themeVisual':'طراحی تصویری'}
  };
  if(typeof TRANSLATIONS!=='undefined')Object.keys(copy).forEach(lang=>Object.assign(TRANSLATIONS[lang],copy[lang]));

  function pluralRu(n,one,few,many){
    const abs=Math.abs(n)%100,n1=abs%10;
    if(abs>10&&abs<20)return many;
    if(n1>1&&n1<5)return few;
    if(n1===1)return one;
    return many;
  }
  function updateDynamicCounts(){
    const sections=document.querySelectorAll('main .section');
    const total=sections.length;
    const nonTools=new Set(['sec-overview','sec-profile','sec-glossary']);
    const tools=Array.from(sections).filter(s=>!nonTools.has(s.id)).length;
    const lang=typeof currentLang!=='undefined'?currentLang:'ru';
    const fmtNum=n=>lang==='fa'?String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]):String(n);
    const secWord=lang==='ru'?pluralRu(total,'раздел','раздела','разделов'):(lang==='en'?'sections':(lang==='de'?'Bereiche':'بخش'));
    const pill=document.querySelector('.site-header-pill');
    if(pill)pill.textContent=fmtNum(total)+' '+secWord;
    const heroCount=document.getElementById('heroSectionCount');
    if(heroCount)heroCount.textContent=fmtNum(total);
    const heroLabel=document.querySelector('[data-i18n="visual.sections"]');
    if(heroLabel)heroLabel.textContent=secWord;
    if(typeof TRANSLATIONS!=='undefined'){
      TRANSLATIONS.ru['chrome.badge']=total+' '+pluralRu(total,'раздел','раздела','разделов');
      TRANSLATIONS.en['chrome.badge']=total+' sections';
      TRANSLATIONS.de['chrome.badge']=total+' Bereiche';
      TRANSLATIONS.fa['chrome.badge']=fmtNum(total)+' بخش';
      TRANSLATIONS.ru['chrome.footerText']=tools+' '+pluralRu(tools,'инструмент и шаблон','инструмента и шаблона','инструментов и шаблонов')+' для анализа, планирования и управленческих решений.';
      TRANSLATIONS.en['chrome.footerText']=tools+' tools and templates for analysis, planning and management decisions.';
      TRANSLATIONS.de['chrome.footerText']=tools+' Werkzeuge und Vorlagen für Analyse, Planung und Managemententscheidungen.';
      TRANSLATIONS.fa['chrome.footerText']=fmtNum(tools)+' ابزار و الگو برای تحلیل، برنامه‌ریزی و تصمیم‌های مدیریتی.';
      TRANSLATIONS.ru['visual.sections']=pluralRu(total,'раздел','раздела','разделов');
    }
    const footerDesc=document.querySelector('[data-i18n="chrome.footerText"]');
    if(footerDesc&&typeof TRANSLATIONS!=='undefined'&&TRANSLATIONS[lang])footerDesc.textContent=TRANSLATIONS[lang]['chrome.footerText'];
  }
  if(typeof applyTranslations==='function'&&typeof currentLang!=='undefined')applyTranslations(currentLang);
  updateDynamicCounts();

  const nav=document.getElementById('nav');
  const currentTitle=document.getElementById('siteCurrentTitle');
  const menuButton=document.getElementById('siteMenuButton');
  const progress=document.getElementById('siteScrollProgress');
  const year=document.getElementById('siteFooterYear');
  const storageKey='management-sidebar-collapsed';

  function localText(key){
    const lang=typeof currentLang!=='undefined'?currentLang:'ru';
    return (copy[lang]&&copy[lang][key])||copy.ru[key]||key;
  }
  function updateCurrentTitle(){
    if(!currentTitle||!nav)return;
    const active=nav.querySelector('.nav-item.active');
    const label=active&&active.querySelector('[data-i18n]');
    currentTitle.textContent=label?label.textContent.trim():(typeof t==='function'?t('nav.overview'):'Обзор');
  }
  function updateHomeLabels(){
    document.querySelectorAll('[data-site-home]').forEach(button=>button.setAttribute('aria-label',localText('chrome.home')));
  }
  function setSidebarCollapsed(collapsed,remember){
    document.body.classList.toggle('site-sidebar-collapsed',collapsed);
    if(menuButton)menuButton.setAttribute('aria-expanded',String(!collapsed));
    if(remember){try{localStorage.setItem(storageKey,collapsed?'1':'0');}catch(_error){}}
  }

  let storedCollapsed=false;
  try{storedCollapsed=localStorage.getItem(storageKey)==='1';}catch(_error){}
  setSidebarCollapsed(storedCollapsed,false);
  updateCurrentTitle();
  updateHomeLabels();
  if(year)year.textContent=String(new Date().getFullYear());

  if(menuButton)menuButton.addEventListener('click',()=>setSidebarCollapsed(!document.body.classList.contains('site-sidebar-collapsed'),true));
  document.querySelectorAll('[data-site-home]').forEach(button=>button.addEventListener('click',()=>{if(typeof goTo==='function')goTo('overview');}));
  const topButton=document.getElementById('siteToTop');
  if(topButton)topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  let scrollFrame=0;
  function updateProgress(){
    scrollFrame=0;if(!progress)return;
    const root=document.documentElement,max=Math.max(1,root.scrollHeight-root.clientHeight);
    progress.style.width=Math.min(100,Math.max(0,root.scrollTop/max*100))+'%';
  }
  window.addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateProgress);},{passive:true});
  window.addEventListener('resize',updateProgress,{passive:true});
  updateProgress();

  if(nav){
    const observer=new MutationObserver(updateCurrentTitle);
    observer.observe(nav,{subtree:true,attributes:true,attributeFilter:['class']});
  }
  const langToggle=document.getElementById('langToggle');
  if(langToggle)langToggle.addEventListener('click',()=>setTimeout(()=>{updateCurrentTitle();updateHomeLabels();updateDynamicCounts();},0));
  window.MGMT_UPDATE_COUNTS=updateDynamicCounts;
  document.body.classList.add('site-chrome-ready');
})();
