(function(){
  if(window.__qolInit)return;window.__qolInit=1;
  var pop=document.createElement('div');pop.id='qol-pop';document.body.appendChild(pop);
  function textOf(t){if(!t)return'';var c=t.cloneNode(true);var b=c.querySelector('.footnote-backref');if(b)b.remove();return c.textContent.trim();}
  document.querySelectorAll('a[href^="#fn:"], a[href^="#fn\:"]').forEach(function(a){
    a.addEventListener('mouseenter',function(){
      var t=document.querySelector(decodeURIComponent(a.getAttribute('href')));
      var s=textOf(t);if(!s)return;pop.textContent=s;pop.style.display='block';});
    a.addEventListener('mousemove',function(e){
      var x=Math.min(e.clientX+14,window.innerWidth-pop.offsetWidth-10);
      var y=e.clientY+16;if(y+pop.offsetHeight>window.innerHeight-8)y=e.clientY-pop.offsetHeight-12;
      pop.style.left=x+'px';pop.style.top=y+'px';});
    a.addEventListener('mouseleave',function(){pop.style.display='none';});
  });
  var REF=/^\/(blog|guides)\//.test(location.pathname)||/^\/hobbies\/cookbook\//.test(location.pathname);
  if(REF && document.querySelectorAll('h1[id],h2[id],h3[id],h4[id]').length > 1){
  document.querySelectorAll('h1[id],h2[id],h3[id],h4[id]').forEach(function(h){
    var a=document.createElement('a');a.className='heading-anchor';a.href='#'+h.id;a.textContent='\u00B6';
    a.setAttribute('aria-hidden','true');h.appendChild(a);});
}
})();
