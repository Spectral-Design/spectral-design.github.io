(function(){
 document.documentElement.classList.add('js');
 var root=document.documentElement,theme=document.getElementById('theme'),menu=document.getElementById('menu'),links=document.getElementById('nav-links');
 function sync(){var dark=root.dataset.theme==='dark';theme.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');theme.title=theme.getAttribute('aria-label');document.querySelector('meta[name="theme-color"]').content=dark?'#111115':'#faf9fc'}
 theme.hidden=false;sync();
 theme.addEventListener('click',function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('spectral-theme',root.dataset.theme)}catch(e){}sync()});
 function setMenu(open){links.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')}
 menu.addEventListener('click',function(){setMenu(menu.getAttribute('aria-expanded')!=='true')});
 links.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}});
 document.addEventListener('click',function(e){if(!links.contains(e.target)&&!menu.contains(e.target))setMenu(false)});
})();

/* Desktop navigation indicator with static CSS fallback. */
(function(){
 var links=document.getElementById('nav-links');if(!links)return;
 var items=Array.from(links.querySelectorAll('a')),active=links.querySelector('[aria-current="page"]');
 var indicator=document.createElement('span');indicator.className='nav-indicator';indicator.setAttribute('aria-hidden','true');links.prepend(indicator);
 var desktop=window.matchMedia('(min-width: 1001px)');
 function move(target){
  if(!desktop.matches||!target){indicator.classList.remove('visible');return}
  var a=target.getBoundingClientRect(),b=links.getBoundingClientRect();
  if(!a.width)return;
  indicator.style.width=a.width+'px';indicator.style.height=a.height+'px';indicator.style.transform='translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px)';indicator.classList.add('visible');
 }
 function reset(){links.classList.toggle('has-indicator',desktop.matches&&!!active);move(active)}
 items.forEach(function(a){a.addEventListener('pointerenter',function(){move(a)});a.addEventListener('focus',function(){move(a)})});
 links.addEventListener('pointerleave',reset);links.addEventListener('focusout',function(e){if(!links.contains(e.relatedTarget))reset()});
 window.addEventListener('resize',reset);window.addEventListener('load',reset);reset();
})();
