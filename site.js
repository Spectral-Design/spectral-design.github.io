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
