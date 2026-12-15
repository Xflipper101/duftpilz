document.querySelectorAll(".logo3d").forEach(function(l){
  var choc=l.querySelector(".choc3"),c=document.createElement("canvas"),x=c.getContext("2d"),last=null,raf=0,dir=0,dist=0,strokes=0,NEED=4,timer=0,down=null,moved=false;
  l.querySelectorAll("img").forEach(function(i){i.draggable=false});
  l.addEventListener("dragstart",function(e){e.preventDefault()});
  c.width=400;c.height=122;
  function size(){var h=Math.round(400*l.offsetHeight/l.offsetWidth);if(h>0)c.height=h}
  function reset(){size();x.globalCompositeOperation="source-over";x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);choc.style.webkitMaskImage=choc.style.maskImage="";strokes=0;dist=0;dir=0;last=null}
  function paint(){raf=0;var u="url("+c.toDataURL()+")";choc.style.webkitMaskImage=choc.style.maskImage=u}
  function idle(){l.classList.remove("go","done","clean");l.title="Klick mich!";reset()}
  function go(){if(l.classList.contains("go"))return;clearTimeout(timer);idle();void l.offsetWidth;l.classList.add("go")}
  function stroke(){if(dist>c.width*.12){strokes++;if(strokes>=NEED&&!l.classList.contains("clean")){l.classList.add("clean");timer=setTimeout(idle,1000)}}dist=0}
  function wipe(e){
    if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)moved=true;
    if(!l.classList.contains("done")||l.classList.contains("clean"))return;
    var r=l.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*c.width,py=(e.clientY-r.top)/r.height*c.height;
    if(last){
      var dx=px-last[0],d=dx>0?1:dx<0?-1:0;
      if(d&&dir&&d!==dir)stroke();
      if(d)dir=d;
      dist+=Math.hypot(dx,py-last[1]);
    }
    x.globalCompositeOperation="destination-out";x.lineCap=x.lineJoin="round";x.lineWidth=c.width*.11;x.strokeStyle="#000";
    x.beginPath();x.moveTo(last?last[0]:px,last?last[1]:py);x.lineTo(px+.01,py);x.stroke();last=[px,py];
    if(!raf)raf=requestAnimationFrame(paint);
  }
  function end(){if(last){stroke();last=null;dir=0}}
  choc.addEventListener("animationend",function(){if(l.classList.contains("go")){reset();l.classList.add("done");l.title="Wisch die Schokolade weg!"}});
  l.addEventListener("pointerdown",function(e){down=[e.clientX,e.clientY];moved=false;if(l.classList.contains("done")){try{l.setPointerCapture(e.pointerId)}catch(_){}wipe(e)}});
  l.addEventListener("click",function(){if(!moved)go();moved=false});
  l.addEventListener("keydown",function(e){if(e.key=="Enter"||e.key==" "){e.preventDefault();go()}});
  l.addEventListener("pointermove",wipe);
  l.addEventListener("pointerleave",end);
  l.addEventListener("pointerup",function(){down=null;end()});
  l.addEventListener("pointercancel",function(){down=null;end()});
});
