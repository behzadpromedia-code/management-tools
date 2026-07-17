(function(){
  'use strict';
  const nav=document.getElementById('nav');
  if(!nav||nav.dataset.accordionReady==='1')return;
  nav.dataset.accordionReady='1';

  const storageKey='management-nav-open-group';
  let saved='';
  try{saved=localStorage.getItem(storageKey)||'';}catch(_error){}

  const groups=[];
  Array.from(nav.querySelectorAll(':scope > .nav-group-label')).forEach((label,index)=>{
    const translationKey=label.getAttribute('data-i18n')||'';
    const slug=(translationKey.split('.').pop()||('group-'+index)).replace(/[^a-z0-9-]/gi,'').toLowerCase();
    const panel=document.createElement('div');
    const panelId='nav-group-'+slug;
    panel.className='nav-group-items';
    panel.id=panelId;
    panel.dataset.group=slug;
    panel.setAttribute('role','region');

    let sibling=label.nextElementSibling;
    while(sibling&&!sibling.classList.contains('nav-group-label')){
      const next=sibling.nextElementSibling;
      panel.appendChild(sibling);
      sibling=next;
    }

    const button=document.createElement('button');
    button.type='button';
    button.className='nav-group-toggle';
    button.dataset.group=slug;
    button.setAttribute('aria-controls',panelId);
    button.setAttribute('aria-expanded','false');

    const title=document.createElement('span');
    title.className='nav-group-title';
    if(translationKey)title.setAttribute('data-i18n',translationKey);
    title.textContent=label.textContent;

    const count=document.createElement('span');
    count.className='nav-group-count';
    count.setAttribute('aria-hidden','true');
    count.textContent=String(panel.querySelectorAll('.nav-item').length);

    const chevron=document.createElement('span');
    chevron.className='nav-group-chevron';
    chevron.setAttribute('aria-hidden','true');
    button.append(title,count,chevron);
    label.replaceWith(button);
    button.after(panel);
    groups.push({slug,button,panel});
  });

  function setOpen(group,open,remember){
    group.button.setAttribute('aria-expanded',String(open));
    group.panel.classList.toggle('is-open',open);
    group.panel.setAttribute('aria-hidden',String(!open));
    if('inert' in group.panel)group.panel.inert=!open;
    if(remember){
      try{localStorage.setItem(storageKey,open?group.slug:'');}catch(_error){}
    }
  }
  function openOnly(target,remember){groups.forEach(group=>setOpen(group,group===target,false));if(remember){try{localStorage.setItem(storageKey,target?target.slug:'');}catch(_error){}}}

  groups.forEach(group=>{
    group.button.addEventListener('click',()=>{
      const willOpen=group.button.getAttribute('aria-expanded')!=='true';
      if(willOpen)openOnly(group,true);else setOpen(group,false,true);
    });
  });

  const activeItem=nav.querySelector('.nav-item.active');
  const activeGroup=activeItem&&groups.find(group=>group.panel.contains(activeItem));
  const initialGroup=activeGroup||groups.find(group=>group.slug===saved);
  if(initialGroup)openOnly(initialGroup,false);else groups.forEach(group=>setOpen(group,false,false));

  nav.addEventListener('click',event=>{
    const item=event.target.closest('.nav-item');
    if(!item)return;
    const group=groups.find(candidate=>candidate.panel.contains(item));
    if(group&&group.button.getAttribute('aria-expanded')!=='true')openOnly(group,true);
  });

  const observer=new MutationObserver(records=>{
    // Accordion panels also change their class when they open or close. Those
    // mutations must not be treated as a navigation change, otherwise the
    // group containing the active item immediately reopens after being closed.
    const activeItemChanged=records.some(record=>record.target.classList&&record.target.classList.contains('nav-item'));
    if(!activeItemChanged)return;
    const current=nav.querySelector('.nav-item.active');
    if(!current)return;
    const group=groups.find(candidate=>candidate.panel.contains(current));
    if(group&&group.button.getAttribute('aria-expanded')!=='true')openOnly(group,true);
  });
  observer.observe(nav,{subtree:true,attributes:true,attributeFilter:['class']});
})();
