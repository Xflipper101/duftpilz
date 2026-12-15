(function(){var v=document.querySelector(".pour-intro"),l=document.querySelector(".pour-loop"),h=document.querySelector("main h1"),R=.5;if(!v||!l)return;
function play(x){x.muted=true;x.playbackRate=R;var p=x.play();if(p&&p.catch)p.catch(function(){})}
[v,l].forEach(function(x){x.addEventListener("loadedmetadata",function(){x.playbackRate=R})});
v.addEventListener("ended",function(){l.addEventListener("playing",function(){requestAnimationFrame(function(){l.style.visibility="visible";v.style.visibility="hidden"})},{once:true});play(l)});
function go(){play(v)}
if(!h||!("IntersectionObserver"in window))return go();
var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();go()}});o.observe(h)})();
