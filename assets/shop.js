(function(){
var D=window.SHOPDATA,P=D.products,KEY="fraukopp-cart",ROW=40,DRAG=.625,WSTEP=60;function dyn(s){var m=/^(raeucherpulver|fliegenpilz-kappen)-(\d+)g$/.exec(s||"");if(m&&!P[s])P[s]={name:m[1]=="raeucherpulver"?"Räucherpulver":"Fliegenpilz-Kappen (Amanita muscaria)",unit:m[2]+" g",price:Math.round(m[2]*1000/3),alcohol:false,img:"/duftpilz/favicon.png?v=2"}}try{JSON.parse(localStorage.getItem(KEY)).state.lines.forEach(function(l){dyn(l.slug)})}catch(e){}

var BTN="inline-flex items-center justify-center gap-2 font-medium transition-[transform,background-color,color,border-color,opacity] duration-150 ease-out active:not-disabled:scale-[0.96] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary h-11 px-5 text-sm rounded-md ";
var PRI=BTN+"bg-primary text-primary-fg hover:bg-leaf",OUT=BTN+"border border-border bg-transparent text-fg hover:bg-surface";
var INP="h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-fg placeholder:text-faint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
var SHOPS={moos:{list:"moos",pre:"Wald-Duft "},pilz:{list:"pilz",pre:"Wald-Duft "},rinden:{list:"rinden",pre:"Wald-Duft "},tinktur:{list:"tinktur",pre:"Wiesen-Duft "},spray:{list:"spray",pre:"DuftPilz ",tag:"Spray",rows:3,single:true,prices:{20:2000,50:3000},mix:{"Mischung Activ":"activ-duftspray","Mischung Stop":"stop-duftspray"},img:"/duftpilz/assets/images/spray-flasche.webp"}};
var SIZES=[20,50],PRICES={20:1500,50:2500},IMG="/duftpilz/assets/images/moos-flasche.webp";
var ICON={flower:'<circle cx="32" cy="22" r="5"/><ellipse cx="32" cy="11" rx="4.5" ry="7"/><ellipse cx="32" cy="33" rx="4.5" ry="7"/><ellipse cx="21" cy="22" rx="7" ry="4.5"/><ellipse cx="43" cy="22" rx="7" ry="4.5"/><path d="M32 38v18"/><path d="M32 46c-5 0-8-3-9-7 5-1 8 2 9 7z"/>',
leaf:'<path d="M46 12c2 18-8 32-24 34C20 28 30 14 46 12z"/><path d="M40 18 22 46"/><path d="M34 24h-7M37 31h-8M31 38h-6"/>',
needle:'<path d="M32 8v48"/><path d="M32 18 20 26M32 18l12 8M32 30 18 40M32 30l14 10M32 42l-10 8M32 42l10 8"/>',
tree:'<path d="M32 36c-10 0-16-6-16-13S23 10 32 10s16 6 16 13-6 13-16 13z"/><path d="M32 36v20"/><path d="M32 44l-8-6M32 48l9-7"/>',
berry:'<circle cx="24" cy="30" r="7"/><circle cx="38" cy="26" r="7"/><circle cx="31" cy="42" r="7"/><path d="M31 19V9"/><path d="M31 13c-5 0-8-2-9-6 5-1 8 1 9 6z"/>',
thistle:'<path d="M32 12c6 0 10 5 10 11s-4 11-10 11-10-5-10-11 4-11 10-11z"/><path d="M32 12V4M24 15l-5-6M40 15l5-6"/><path d="M32 34v22"/><path d="M32 44l-9-5M32 48l9-5"/>',
umbel:'<path d="M14 20h36"/><path d="M32 20v36"/><path d="M14 20 26 36M50 20 38 36M23 20l5 12M41 20l-5 12"/><circle cx="14" cy="18" r="2.5"/><circle cx="23" cy="17" r="2.5"/><circle cx="32" cy="16" r="2.5"/><circle cx="41" cy="17" r="2.5"/><circle cx="50" cy="18" r="2.5"/>',
root:'<path d="M32 26c8 0 13 6 13 13s-6 15-13 15-13-7-13-15 5-13 13-13z"/><path d="M32 26V8"/><path d="M32 16c-6 0-9-3-10-8 6-1 10 2 10 8zM32 20c5 0 8-3 9-7-5-1-9 2-9 7z"/>'};
var BY={};Object.keys(P).forEach(function(k){var m=/^(\d+) ml/.exec(P[k].unit);if(m)BY[P[k].name+"|"+m[1]]=k});
function eur(c){return new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"}).format(c/100)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function svg(p,c){return '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="'+c+'">'+ICON[D.icons[p]||"leaf"]+"</svg>"}
function show(e,v){e.style.display=v?"":"none"}

function load(){try{var s=JSON.parse(localStorage.getItem(KEY));return s&&s.state&&Array.isArray(s.state.lines)?s.state.lines:[]}catch(e){return[]}}
function save(l){localStorage.setItem(KEY,JSON.stringify({state:{lines:l},version:0}));badge()}
function line(slug,q,n){var o={slug:slug,qty:q};if(n)o.note=n;return o}
function add(slug,q,n){n=(n||"").trim();var l=load(),i=l.findIndex(function(x){return x.slug===slug&&(x.note||"")===n});if(i>=0)l[i]=line(slug,l[i].qty+q,n);else l.push(line(slug,q,n));save(l)}
function setQty(k,q){var l=load();save(q<=0?l.filter(function(x,i){return i!==k}):l.map(function(x,i){return i===k?line(x.slug,q,x.note):x}))}
function badge(){var n=load().reduce(function(a,x){return a+x.qty},0);document.querySelectorAll(".ph-cart b").forEach(function(b){b.textContent=n;show(b,n>0)})}
function totals(){var items=load().map(function(l,i){dyn(l.slug);var p=P[l.slug];return p?{idx:i,slug:l.slug,note:l.note||"",product:p,qty:l.qty,line:p.price*l.qty}:null}).filter(Boolean);
 var sub=items.reduce(function(a,x){return a+x.line},0),ship=sub>=8000||sub===0?0:900;return{items:items,subtotal:sub,shipping:ship,total:sub+ship}}

function combos(sizes,prices){var r=[],S=function(a){return a.reduce(function(x,y){return x+y},0)};
 (function rec(t,n){if(n.length)r.push(n.slice());if(n.length!==4)for(var i=t;i<sizes.length;i++)rec(i,n.concat(sizes[i]))})(0,[]);
 r.sort(function(a,b){return S(a)-S(b)||a.length-b.length});
 return r.map(function(n){var parts=sizes.filter(function(s){return n.indexOf(s)>=0}).map(function(s){var c=n.filter(function(x){return x===s}).length;return c>1?c+" \u00d7 "+s+" ml":s+" ml"});
  return{label:n.length>1?parts.join(" + ")+" ("+S(n)+" ml)":parts[0],bottles:n,price:n.reduce(function(x,s){return x+prices[s]},0)}})}

function drum(opts,idx,onChange,label,rows){
 var a=Math.floor(rows/2)*ROW,cur=idx,active=false,drag=null,acc=0;
 var wrap=document.createElement("div");wrap.style.height=rows*ROW+"px";
 wrap.innerHTML='<div class="pointer-events-none absolute inset-x-0 border-y border-leaf/40 bg-leaf/5" style="top:'+a+'px;height:'+ROW+'px"></div>';
 var sc=document.createElement("div");sc.setAttribute("role","listbox");sc.setAttribute("aria-label",label);sc.tabIndex=0;sc.style.paddingBlock=a+"px";sc.style.overflowAnchor="none";
 opts.forEach(function(o,i){var b=document.createElement("button");b.type="button";b.setAttribute("role","option");b.tabIndex=-1;b.textContent=o;
  b.addEventListener("mousedown",function(e){e.preventDefault()});sc.appendChild(b)});
 wrap.appendChild(sc);
 function cls(){wrap.className="relative overflow-hidden rounded-md border bg-surface "+(active?"border-leaf ring-2 ring-leaf/30":"border-border");
  sc.className="h-full touch-none select-none overflow-y-auto overscroll-contain outline-none "+(active?"cursor-grab active:cursor-grabbing":"cursor-pointer")}
 function paint(){Array.prototype.forEach.call(sc.children,function(b,i){b.className=i===cur?"flex h-[40px] w-full items-center justify-center text-base font-medium":"flex h-[40px] w-full items-center justify-center text-sm text-faint";b.setAttribute("aria-selected",i===cur)})}
 function setActive(v){if(active!==v){active=v;cls()}}
 function go(t){var r=Math.max(0,Math.min(opts.length-1,t));sc.scrollTop=r*ROW;if(r!==cur){cur=r;paint();onChange(r)}}
 sc.addEventListener("scroll",function(){if(drag)return;var r=Math.min(opts.length-1,Math.round(sc.scrollTop/ROW));if(r!==cur){cur=r;paint();onChange(r)}});
 sc.addEventListener("wheel",function(e){e.preventDefault();if(!active){window.scrollBy({top:e.deltaY});return}acc+=e.deltaY;if(Math.abs(acc)<WSTEP)return;var n=Math.trunc(acc/WSTEP);acc-=n*WSTEP;go(Math.round(sc.scrollTop/ROW)+n)},{passive:false});
 sc.addEventListener("pointerdown",function(e){e.preventDefault();sc.focus({preventScroll:true});setActive(true);drag={y:e.clientY,top:sc.scrollTop,moved:false};sc.setPointerCapture(e.pointerId)});
 sc.addEventListener("pointermove",function(e){if(!drag)return;var n=(e.clientY-drag.y)/DRAG;if(Math.abs(n)>3)drag.moved=true;sc.scrollTop=drag.top-n});
 sc.addEventListener("pointerup",function(e){if(!drag)return;sc.releasePointerCapture(e.pointerId);var m=drag.moved;drag=null;if(m){go(Math.round(sc.scrollTop/ROW));return}go(Math.floor((sc.scrollTop+e.clientY-sc.getBoundingClientRect().top-a)/ROW))});
 sc.addEventListener("focus",function(){setActive(true)});
 sc.addEventListener("keydown",function(e){if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();go(cur+(e.key==="ArrowDown"?1:-1))}});
 document.addEventListener("pointerdown",function(e){if(!sc.contains(e.target))setActive(false)});
 cls();paint();requestAnimationFrame(function(){sc.scrollTop=cur*ROW});
 return{el:wrap,set:function(i){if(i!==cur){cur=i;paint()}sc.scrollTo({top:i*ROW})}};
}

function shop(host){
 var cfg=SHOPS[host.dataset.shop],plants=D[cfg.list].concat(Object.keys(cfg.mix||{})).sort(function(a,b){return a.localeCompare(b,"de")}),C=combos(SIZES,cfg.prices||PRICES).filter(function(c){return !cfg.single||c.bottles.length===1}),plant=plants[0],combo=C[0];
 var q=new URLSearchParams(location.search).get("pflanze");if(q){var f=plants.find(function(p){return p.toLowerCase()===q.toLowerCase()});if(f)plant=f}
 host.className="grid scroll-mt-28 items-center gap-10 sm:grid-cols-2 "+(host.dataset.cls||"");
 host.innerHTML='<div data-media><div class="relative w-full max-w-[180px]"><img src="'+(cfg.img||IMG)+'" alt="" class="w-full"><div class="absolute left-1/2 -translate-x-1/2 rounded-sm border border-forest/30 bg-surface/95 px-2 py-3 text-center shadow-sm top-[48%] w-[72%]"><span data-icon></span><p class="mt-1 font-display text-base leading-tight text-forest" data-name></p><p class="text-[9px] uppercase tracking-[0.18em] text-muted">'+(cfg.tag||"Destillat")+'</p></div></div></div>'
 +'<div class="rounded-lg border border-border bg-surface p-6"><p class="text-xs uppercase tracking-[0.18em] text-leaf">Shop</p><h3 class="mt-2 font-display text-2xl">'+esc(host.dataset.title)+'</h3><p class="mt-1 text-sm text-muted">Pflanze und Menge durch Drehen aussuchen.</p>'
 +'<label class="mt-4 block text-xs uppercase tracking-[0.18em] text-muted">Pflanze suchen<input type="search" placeholder="'+esc(host.dataset.ph)+'" class="mt-1 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm normal-case tracking-normal outline-none focus:border-leaf"></label>'
 +'<div data-miss></div><div class="mt-4" data-d1></div><p class="mt-4 text-xs uppercase tracking-[0.18em] text-muted">Menge</p><div class="mt-2" data-d2></div>'
 +'<p class="mt-4 text-sm" data-sel></p><p class="text-xs text-muted">inkl. 19 % MwSt.</p><button type="button" class="'+PRI+' mt-4 w-full" data-add>In den Warenkorb</button><a href="/duftpilz/warenkorb" class="'+OUT+' mt-2 w-full" data-go>Zum Warenkorb</a></div>';
 function slugOf(s){return cfg.mix&&cfg.mix[plant]?cfg.mix[plant]+"-"+s:BY[cfg.pre+plant+"|"+s]}
 var $=function(s){return host.querySelector(s)},go=$("[data-go]"),img=$("img"),miss=$("[data-miss]");
 function upd(){$("[data-icon]").innerHTML=svg(plant,"mx-auto size-12 text-forest");$("[data-name]").textContent=plant;img.alt="Braune Flasche mit Etikett „"+plant+"“";
  $("[data-sel]").innerHTML='Auswahl: <span class="font-medium">'+esc(plant)+"</span> · "+esc(combo.label)+" · "+eur(cfg.single&&P[slugOf(combo.bottles[0])]?P[slugOf(combo.bottles[0])].price:combo.price)}
 var d1=drum(plants,plants.indexOf(plant),function(i){plant=plants[i];show(go,0);upd()},"Pflanze wählen",cfg.rows||7);
 var d2=drum(C.map(function(c){return c.label}),0,function(i){combo=C[i];show(go,0);upd()},"Menge wählen",3);
 $("[data-d1]").appendChild(d1.el);$("[data-d2]").appendChild(d2.el);show(go,0);upd();
 $("input").addEventListener("input",function(e){var t=e.target.value,n=t.trim().toLowerCase();
  var r=plants.find(function(p){return p.toLowerCase().startsWith(n)})||plants.find(function(p){return p.toLowerCase().indexOf(n)>=0});
  miss.innerHTML=n&&!r?'<div class="mt-3 rounded-md border border-leaf/40 bg-leaf/5 p-3 text-sm"><p class="text-muted">„'+esc(t.trim())+'“ ist noch nicht auf der Website zu finden. Gerne finden wir in einem persönlichen Gespräch das passende Kraut für dich.</p><a href="/duftpilz/kontakt" class="'+OUT+' mt-3 w-full">Zum Kontaktformular</a></div>':"";
  if(n&&r){plant=r;d1.set(plants.indexOf(r));show(go,0);upd()}});
 $("[data-add]").addEventListener("click",function(){var seen={};combo.bottles.forEach(function(s){if(seen[s])return;seen[s]=1;var slug=slugOf(s);
  if(slug)add(slug,combo.bottles.filter(function(x){return x===s}).length)});show(go,1)});
}

var cartEl=document.getElementById("warenkorb"),done=false,full=null;
function renderCart(){
 if(done){full=null;cartEl.innerHTML='<div class="mx-auto max-w-lg px-4 py-24 text-center"><h1 class="font-display text-4xl">Danke</h1><p class="mt-3 text-muted">Vielen Dank für Ihre Bestellung. Sie erhalten in Kürze eine Bestätigung per E-Mail.</p><a href="/duftpilz/" class="mt-8 inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm text-primary-fg">Weiter einkaufen</a></div>';return}
 var t=totals();
 if(!t.items.length){full=null;cartEl.innerHTML='<div class="mx-auto max-w-lg px-4 py-24 text-center"><h1 class="font-display text-4xl">Warenkorb</h1><p class="mt-3 text-muted">Noch leer.</p><a href="/duftpilz/tinkturen" class="mt-8 inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm text-primary-fg">Zu den Produkten</a></div>';return}
 if(!full){cartEl.innerHTML='<div class="mx-auto grid max-w-6xl gap-12 px-4 py-12 lg:grid-cols-5"><div class="lg:col-span-3"><h1 class="font-display text-4xl">Warenkorb</h1><ul class="mt-8 divide-y divide-border border-y border-border" data-list></ul></div>'
  +'<aside class="lg:col-span-2"><div class="rounded-lg border border-border bg-surface p-6"><h2 class="font-display text-2xl">Kasse</h2>'
  +'<div class="mt-4 flex justify-between text-sm"><span>Zwischensumme</span><span data-sub></span></div><div class="mt-2 flex justify-between text-sm"><span>Versand</span><span data-ship></span></div><div class="mt-3 flex justify-between font-medium"><span>Gesamt</span><span data-tot></span></div>'
  +'<form class="mt-6 flex flex-col gap-3" novalidate><input class="'+INP+'" name="name" required placeholder="Name"><input class="'+INP+'" name="email" type="email" required placeholder="E-Mail"><input class="'+INP+'" name="street" required placeholder="Straße">'
  +'<div class="grid grid-cols-3 gap-2"><input class="'+INP+'" name="zip" required placeholder="PLZ"><input class="'+INP+' col-span-2" name="city" required placeholder="Ort"></div>'
  +'<p class="text-xs text-muted">Zahlung per Rechnung. Es gelten unsere <a href="/duftpilz/agb" class="text-fg underline">AGB</a>. Informationen zu Ihrem Widerrufsrecht finden Sie in der <a href="/duftpilz/widerruf" class="text-fg underline">Widerrufsbelehrung</a>. Alkoholhaltige Produkte nur ab 18 Jahren.</p>'
  +'<label class="flex items-start gap-3 rounded-md border-2 border-leaf/60 bg-leaf/5 p-3 text-sm text-fg" data-age><input type="checkbox" name="age18" class="mt-0.5 size-4 shrink-0 accent-[var(--color-leaf)]"><span>Ihr Warenkorb enthält alkoholhaltige Produkte. Ich bestätige, dass ich 18 Jahre oder älter bin.</span></label>'
  +'<input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="hidden"><p role="alert" class="text-sm text-danger" data-err></p><button type="submit" class="'+PRI+' mt-2">Zahlungspflichtig bestellen</button></form></div></aside></div>';
  full=cartEl;var form=cartEl.querySelector("form"),err=cartEl.querySelector("[data-err]"),btn=form.querySelector("button[type=submit]");show(err,0);
  form.addEventListener("submit",function(e){e.preventDefault();if(!form.reportValidity())return;
   var fd=new FormData(form);fd.set("items",JSON.stringify(totals().items.map(function(x){return{slug:x.slug,qty:x.qty,note:x.note}})));
   btn.disabled=true;btn.textContent="Wird gesendet…";show(err,0);
   fetch("/duftpilz/api/order.php",{method:"POST",body:fd}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok)throw Error(j.error||"");return j})})
   .then(function(){save([]);done=true;renderCart()})
   .catch(function(x){err.textContent=x instanceof TypeError||!x.message?"Die Bestellung konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.":x.message;show(err,1)})
   .finally(function(){btn.disabled=false;btn.textContent="Zahlungspflichtig bestellen"})});
 }
 var list=cartEl.querySelector("[data-list]"),focused=document.activeElement&&document.activeElement.dataset.idx;
 list.innerHTML=t.items.map(function(x){return '<li class="flex gap-4 py-4"><img src="'+(x.product.img||(x.slug.indexOf("duftpilz-spray-")===0?SHOPS.spray.img:IMG))+'" alt="" class="size-20 rounded-sm object-cover"><div class="flex-1"><p class="font-medium">'+esc(x.product.name)+'</p><p class="text-xs text-muted">'+esc(x.product.unit)+'</p>'+(x.note?'<p class="mt-1 whitespace-pre-line text-xs text-muted">Ihr Wunsch: '+esc(x.note)+'</p>':'')+'<div class="mt-2 flex items-center gap-3 text-sm"><label>Menge <input type="number" min="1" value="'+x.qty+'" data-idx="'+x.idx+'" class="ml-1 w-16 rounded-sm border border-border bg-surface px-2 py-1"></label><span class="ml-auto tabular-nums">'+eur(x.line)+"</span></div></div></li>"}).join("");
 if(focused){var fi=list.querySelector('[data-idx="'+focused+'"]');if(fi){fi.focus();var v=fi.value;fi.value="";fi.value=v}}
 cartEl.querySelector("[data-sub]").textContent=eur(t.subtotal);cartEl.querySelector("[data-ship]").textContent=t.shipping===0?"kostenfrei":eur(t.shipping);cartEl.querySelector("[data-tot]").textContent=eur(t.total);
 var alc=t.items.some(function(x){return x.product.alcohol}),f=cartEl.querySelector("form");
 show(cartEl.querySelector("[data-age]"),alc);f.age18.required=alc;
}
if(cartEl)cartEl.addEventListener("input",function(e){var s=e.target.dataset&&e.target.dataset.idx;if(s){setQty(+s,Number(e.target.value)||0);renderCart()}});
window.addEventListener("storage",function(e){if(e.key===KEY){badge();if(cartEl)renderCart()}});
document.querySelectorAll("[data-shop]").forEach(shop);
document.querySelectorAll("select[data-variant]").forEach(function(s){var w=s.closest(".ph-cta"),b=w.querySelector("[data-add-slug]"),pr=w.querySelector("[data-vprice]");function u(){var o=s.options[s.selectedIndex];b.dataset.addSlug=o.value;pr.textContent=o.dataset.price}s.addEventListener("change",u);u()});
document.querySelectorAll("[data-add-slug]").forEach(function(b){var t=b.textContent,h;b.addEventListener("click",function(){dyn(b.dataset.addSlug);if(!P[b.dataset.addSlug])return;var qn=b.closest(".ph-shop-col"),qs=qn&&qn.querySelector(".ph-det-q span");nt=qn&&qn.querySelector(".ph-wish textarea");add(b.dataset.addSlug,qs?Math.max(1,+qs.textContent||1):1,nt&&nt.value);badge();b.textContent="Im Warenkorb ✓";clearTimeout(h);h=setTimeout(function(){b.textContent=t},1800)})});
if(cartEl)renderCart();
badge();
})();
document.querySelectorAll(".ph-gram").forEach(function(g){var i=g.querySelector("input"),mn=+i.min||3,mx=+i.max||999,st=+i.step||3,v=mn,col=g.closest(".ph-shop-col"),pe=col&&col.querySelector(".ph-det-p"),bt=col&&col.querySelector("[data-add-slug]"),pre=bt?bt.dataset.addSlug.replace(/-\d+g$/,""):"",row=g.closest(".ph-shop-row"),im=row&&row.querySelector("img[data-steps]");function show(){if(im){var q=im.dataset.steps.split(","),u;for(var k=0;k<q.length;k++){u=q[k].split("|")[1];if(v<=+q[k].split("|")[0])break}if(im.getAttribute("src")!=u)im.src=u}if(bt){bt.dataset.addSlug=pre+"-"+v+"g";pe.textContent=(Math.round(v*1000/3)/100).toFixed(2).replace(".",",")+" €"}}function snap(n){return Math.min(mx,Math.max(mn,Math.round((+n||mn)/st)*st))}function set(n){v=snap(n);i.value=v;show()}g.querySelectorAll("[data-d]").forEach(function(b){b.addEventListener("click",function(){set(v+(+b.dataset.d)*st)})});i.addEventListener("keydown",function(e){var m={ArrowUp:st,ArrowDown:-st}[e.key];if(m){e.preventDefault();set(v+m)}});i.addEventListener("change",function(){set(i.value)});i.addEventListener("input",function(){if(+i.value>0){v=snap(i.value);show()}});set(i.value)});
document.querySelectorAll(".ph-toggle").forEach(function(t){var sel=t.nextElementSibling,bs=t.querySelectorAll("button");bs.forEach(function(b){b.addEventListener("click",function(){bs.forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-checked",x===b)});sel.value=b.dataset.v;sel.dispatchEvent(new Event("change"))})})});
document.querySelectorAll(".ph-cta[data-base]").forEach(function(w){var ss=w.querySelectorAll("select[data-part]"),b=w.querySelector("[data-add-slug]"),pr=w.querySelector("[data-vprice]");function u(){var v=[w.dataset.base];ss.forEach(function(s){var o=s.options[s.selectedIndex];v.push(o.value);if(o.dataset.price)pr.textContent=o.dataset.price});b.dataset.addSlug=v.join("-")}ss.forEach(function(s){s.addEventListener("change",u)});u()});
(function(){try{if(localStorage.getItem("dp-consent"))return}catch(e){}var d=document.createElement("div");d.className="ph-cookie";d.setAttribute("role","dialog");d.setAttribute("aria-label","Cookie-Hinweis");d.innerHTML='<p class="ph-cookie-h">Cookies auf DuftPilz</p><p>Wir speichern nur, was der Shop braucht: deinen Warenkorb und diese Auswahl. Keine Tracker, keine Werbung. Details in der <a href="/duftpilz/datenschutz">Datenschutzerklärung</a>.</p><p class="ph-cookie-ki">Hinweis: Teile dieser Website wurden mit Künstlicher Intelligenz erstellt. Die Bilder auf dieser Website sind teilweise KI-generiert bzw. KI-verändert und gelten damit als Deepfakes im Sinne des EU-KI-Acts (Verordnung (EU) 2024/1689).</p><div class="ph-cookie-b"><button type="button" class="ph-cookie-n">Nur notwendige</button><button type="button" class="ph-cookie-a">Akzeptieren</button></div>';d.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){try{localStorage.setItem("dp-consent","1")}catch(e){}d.remove()})});document.body.appendChild(d)})();
