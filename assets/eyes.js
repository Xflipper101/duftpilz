(function(){
  var eyes=document.querySelectorAll('.cm-eye');
  function look(x,y){
    eyes.forEach(function(e){
      var r=e.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
      var dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy)||1,m=r.width*0.27,k=Math.min(m,d/8);
      e.firstElementChild.style.transform='translate('+(dx/d*k)+'px,'+(dy/d*k)+'px)';
    });
  }
  document.addEventListener('mousemove',function(ev){look(ev.clientX,ev.clientY)});
  document.addEventListener('touchmove',function(ev){var t=ev.touches[0];look(t.clientX,t.clientY)},{passive:true});
})();
(function(){
  var f=document.getElementById('pilz-ask'),b=document.getElementById('pilz-bubble');
  if(!f||!window.PILZ)return;
  function norm(t){return t.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss')}
  function esc(t){return t.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function answer(q){
    var n=' '+norm(q)+' ',best=null,score=0;
    PILZ.answers.forEach(function(a){
      var sc=0;a.k.forEach(function(k){if(n.indexOf(k)>=0)sc+=k.length});
      if(sc>score){score=sc;best=a}
    });
    return best||PILZ.fallback;
  }
  f.addEventListener('submit',function(e){
    e.preventDefault();var q=f.q.value.trim();if(!q)return;
    var a=answer(q);
    b.innerHTML='<p class="pilz-q">„'+esc(q)+'“</p><p>'+esc(a.a)+'</p>'+(a.link?'<a href="'+a.link[0]+'">'+esc(a.link[1])+' →</a>':'');
    b.hidden=false;f.q.value='';
    document.querySelectorAll('.cm-eye').forEach(function(e){e.classList.remove('blink');void e.offsetWidth;e.classList.add('blink')});
  });
})();
