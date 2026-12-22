// Phone menu: opens and closes the top links. Without this file the links simply show in a row.
(function(){
  var b=document.querySelector('.menubtn'),n=document.getElementById('menu');
  if(!b||!n)return;
  function set(open){b.setAttribute('aria-expanded',open?'true':'false');n.classList.toggle('open',open);}
  function isOpen(){return b.getAttribute('aria-expanded')==='true';}
  b.addEventListener('click',function(){set(!isOpen());});
  n.addEventListener('click',function(e){if(e.target.closest('a'))set(false);});
  document.addEventListener('click',function(e){if(isOpen()&&!e.target.closest('header.top'))set(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen()){set(false);b.focus();}});
})();
