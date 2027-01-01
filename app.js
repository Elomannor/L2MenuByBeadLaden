(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const translations = JSON.parse($('#translations').textContent);
  const images = JSON.parse($('#screens').textContent);
  const languages = ['ru','uk','en'];
  const choices = all('.pick');
  const viewer = $('#viewer');
  const nav = $('#navigation');
  const toggle = $('.menu');
  let current = 0;
  let locale = 0;
  function t(key) { return translations[key][locale]; }
  function select(index) {
    current = index;
    choices.forEach((item,i) => item.setAttribute('aria-expanded',String(index === i)));
    $('.compact').textContent = t('d'+index);
    const img = $('#screenshot');
    img.src = images[languages[locale]][index];
    img.alt = 'L2Menu — ' + t('f'+index);
    $('.preview').setAttribute('aria-label',img.alt+' · '+t('caption'));
  }
  function language(code) {
    locale = Math.max(0,languages.indexOf(code));
    document.documentElement.lang = languages[locale];
    document.title = 'L2MenuByBeadLaden v0.2.7 — ' + t('eyebrow')+' · Lineage 2 Interlude';
    all('[data-t]').forEach(el => el.textContent=t(el.dataset.t));
    all('[data-lang]').forEach(btn => btn.setAttribute('aria-pressed',String(btn.dataset.lang === languages[locale])));
    toggle.setAttribute('aria-label',t('menu'));
    nav.setAttribute('aria-label',t('menu'));
    select(current);
  }
  function openNav(open) {
    nav.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
    if(open) nav.querySelector('a').focus({preventScroll:true});
  }
  toggle.addEventListener('click',()=>openNav(!nav.classList.contains('open')));
  document.addEventListener('click',e=>{if(!toggle.contains(e.target)) openNav(false)});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && nav.classList.contains('open')) {openNav(false);toggle.focus()}
  });
  document.addEventListener('focusin',e=>{if(!e.target.closest('header')) openNav(false)});
  all('[data-lang]').forEach(button=>button.addEventListener('click',()=>{
    language(button.dataset.lang);
    try { localStorage.setItem('l2menu-language',button.dataset.lang); } catch {}
    highlight();
  }));
  choices.forEach((button,i)=>button.addEventListener('click',()=>select(i)));
  $('.preview').addEventListener('click',()=>{
    $('#full').src=$('#screenshot').src;
    $('#full').alt=$('#screenshot').alt;
    viewer.showModal();
    $('.pan').scrollTo(0,0);
  });
  viewer.addEventListener('click',e=>{if(e.target===viewer || e.target.closest('button'))viewer.close()});
  const links=all('#navigation a');
  const sections=links.map(a=>$(a.hash));
  function highlight(){
    let active=0;
    sections.forEach((s,i)=>{if(s.getBoundingClientRect().top < Math.min(210, Math.max(105,innerHeight*.32)))active=i});
    if(scrollY>0 && innerHeight+scrollY>=document.documentElement.scrollHeight-2)active=sections.length-1;
    links.forEach((link,i)=>{
      if(i===active)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  let lang = 'ru';
  try {lang=localStorage.getItem('l2menu-language')||lang} catch {}
  language(lang);
  highlight();
  addEventListener('scroll',highlight,{passive:true});
  addEventListener('resize',highlight);
  all('details').forEach(el=>el.addEventListener('toggle',highlight));
})();
