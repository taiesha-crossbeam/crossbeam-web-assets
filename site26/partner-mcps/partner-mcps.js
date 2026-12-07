/* wfpage: built from redesign/site/partner-mcps.html */
(function(){  /* FAQ: one open at a time; the list reserves the tallest single-open height */
  var list = document.getElementById('faqList');
  var items = Array.prototype.slice.call(list.querySelectorAll('.faq__item'));
  function setOpen(item){
    items.forEach(function(it){
      var on = it === item;
      it.classList.toggle('is-open', on);
      it.querySelector('.faq__q').setAttribute('aria-expanded', on);
    });
  }
  function reserve(){
    var clone = list.cloneNode(true);
    clone.removeAttribute('id');
    clone.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;min-height:0;width:' + list.offsetWidth + 'px';
    Array.prototype.forEach.call(clone.querySelectorAll('[id]'), function(n){ n.removeAttribute('id'); });
    Array.prototype.forEach.call(clone.querySelectorAll('.faq__a'), function(a){ a.style.transition = 'none'; });
    list.parentNode.appendChild(clone);
    var cItems = clone.querySelectorAll('.faq__item'), max = 0;
    Array.prototype.forEach.call(cItems, function(ci){
      Array.prototype.forEach.call(cItems, function(o){ o.classList.toggle('is-open', o === ci); });
      max = Math.max(max, clone.offsetHeight);
    });
    clone.remove();
    list.style.minHeight = max + 'px';
  }
  items.forEach(function(it){
    it.querySelector('.faq__q').addEventListener('click', function(){ setOpen(it.classList.contains('is-open') ? null : it); });
  });
  reserve();
  window.addEventListener('resize', reserve);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(reserve);

})();
;
(function(){
  /* sort views: the Customers featured-story switcher (sliding tab, pane fade, fabric crossfade, arrow keys); the chosen pane's panel replays */
  [].forEach.call(document.querySelectorAll('.fx'), function(fx){
    var tabs = [].slice.call(fx.querySelectorAll('.fx__tab')), panes = [].slice.call(fx.querySelectorAll('.fx__pane')), bgs = [].slice.call(fx.querySelectorAll('.fx__bg')), pill = fx.querySelector('.fx__pill');
    var place = function(t, instant){
      if(instant) pill.style.transition = 'none';
      pill.style.width = t.offsetWidth + 'px'; pill.style.transform = 'translateX(' + t.offsetLeft + 'px)';
      if(instant){ void pill.offsetWidth; pill.style.transition = ''; }
    };
    var go = function(k, focus){
      tabs.forEach(function(t, i){ var on = i === k; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; });
      panes.forEach(function(p, i){ var on = i === k; p.classList.toggle('is-on', on); if(on) p.removeAttribute('aria-hidden'); else p.setAttribute('aria-hidden', 'true');
        var fg = p.querySelector('.anim'); if(on && fg && fg.__play) fg.__play(); });
      bgs.forEach(function(b, i){ b.classList.toggle('is-on', i === k); });
      place(tabs[k], false); if(focus) tabs[k].focus();
    };
    tabs.forEach(function(t, i){
      t.addEventListener('click', function(){ go(i, false); });
      t.addEventListener('keydown', function(e){
        if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ e.preventDefault(); go((i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length, true); }
      });
    });
    var cur = function(){ place(fx.querySelector('.fx__tab.is-on'), true); };
    cur(); window.addEventListener('resize', cur); window.addEventListener('load', cur);
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(cur);
  });
})();
;
(function(){[].forEach.call(document.querySelectorAll('.pp__copy'),function(b){var l=b.querySelector('span');b.addEventListener('click',function(){
var t=b.getAttribute('data-copy');function ok(){l.textContent='Copied';setTimeout(function(){l.textContent='Copy prompt';},1600);}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){});}else{var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok();}catch(e){}document.body.removeChild(a);}});});
var q=document.getElementById('dirQ'),g=document.getElementById('dirG'),n=document.getElementById('dirN'),e=document.getElementById('dirE');if(!q||!g)return;
var ts=g.querySelectorAll('.dir__t'),all=ts.length;function norm(s){return(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'');}
q.addEventListener('input',function(){var v=norm(q.value),k=0;[].forEach.call(ts,function(t){var hit=!v||norm(t.getAttribute('data-n')).indexOf(v)>-1;t.hidden=!hit;if(hit)k++;});
n.textContent=v?(k+(k===1?' tool':' tools')+' of '+all):(all+' tools');e.hidden=k>0;});})();
;
(function(){var v=document.querySelector('.whero__bg');if(!v)return;var m=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
function set(){if(m&&m.matches){v.pause();v.removeAttribute('autoplay');}else{var p=v.play();if(p&&p.catch)p.catch(function(){});}}set();if(m&&m.addEventListener)m.addEventListener('change',set);})();
;
/* soft parallax: texture backgrounds */
(function(){
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var items = [], tick = false;
  function size(it){
    var w = it.el.clientWidth, h = it.el.clientHeight; if(!w || !h) return;
    var e = h * .08, H = h + 2 * e, bw, bh;
    if(w / H > it.r){ bw = w; bh = w / it.r; } else { bh = H; bw = H * it.r; }
    it.e = Math.min(e, (bh - h) / 2); it.bx = (w - bw) / 2; it.by = (h - bh) / 2;
    it.el.style.backgroundSize = bw.toFixed(1) + 'px ' + bh.toFixed(1) + 'px';
  }
  function run(){
    var vh = innerHeight;
    items.forEach(function(it){
      if(it.e === undefined) return;
      var r = it.el.getBoundingClientRect(); if(r.bottom < 0 || r.top > vh) return;
      var c = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
      it.el.style.backgroundPosition = it.bx.toFixed(1) + 'px ' + (it.by - c * it.e).toFixed(1) + 'px';
    });
    tick = false;
  }
  [].forEach.call(document.querySelectorAll('.tex, .pcta, .pil__shot, .rl__l, .ipanel'), function(el){
    var m = /url\(["']?([^"')]+)["']?\)/.exec(getComputedStyle(el).backgroundImage); if(!m) return;
    var it = { el: el }, im = new Image();
    im.onload = function(){ it.r = im.naturalWidth / im.naturalHeight; items.push(it); size(it); run(); };
    im.src = m[1];
  });
  addEventListener('scroll', function(){ if(!tick){ tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', function(){ items.forEach(size); run(); });
})();
;
/* load-in: hero on load, everything else on scroll */
(function(){
  var root = document.documentElement; if(!root.classList.contains('rv-on')) return;
  var HERO = '.whero__copy > *';
  var SCROLL = '.sec > h2, .sec > .lede, .elg__hd, .ch__copy, .ch > .tex, .rl__copy, .rl__f, .tool, .rc, .pq__copy, .pq__img, .faqwrap > h2, .faq__item, .wkint, .elg__c, .ipanel > .lede, .pcta > *, .fx, .tsw > h2, .tsi, .tmw > h2, .tm, .dmo, .elgl__hd, .elgl__c';
  function ok(el){ return !el.closest('.ap, .st, .cur'); }
  function done(el){ el.addEventListener('transitionend', function f(e){ if(e.target !== el || e.propertyName !== 'opacity') return; el.removeEventListener('transitionend', f); el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--rvd'); }); }
  var hero = [].filter.call(document.querySelectorAll(HERO), ok);
  hero.forEach(function(el, i){ el.classList.add('rv'); el.style.setProperty('--rvd', (.1 + i * .09).toFixed(2) + 's'); done(el); });
  var items = [].filter.call(document.querySelectorAll(SCROLL), function(el){ return ok(el) && hero.indexOf(el) < 0; });
  items.forEach(function(el){ el.classList.add('rv'); done(el); });
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ hero.forEach(function(el){ el.classList.add('rv-in'); }); }); });
  var io = new IntersectionObserver(function(es){
    var vis = es.filter(function(e){ return e.isIntersecting; }).map(function(e){ return e.target; });
    vis.sort(function(a, b){ var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return (ra.top - rb.top) || (ra.left - rb.left); });
    vis.forEach(function(el, i){ el.style.setProperty('--rvd', Math.min(i * .08, .4).toFixed(2) + 's'); el.classList.add('rv-in'); io.unobserve(el); });
  }, {rootMargin: '0px 0px -8% 0px', threshold: .12});
  items.forEach(function(el){ io.observe(el); });
})();
;
/* cta + footer rollout: how far the panel has risen over the pinned band, 0 to 1 */
(function(){
  var foot = document.querySelector('.foot--dl'), wrap = foot && foot.querySelector(':scope > .frame'); if(!wrap || !document.documentElement.classList.contains('rv-on')) return;
  var tick = false, last = -1;
  function run(){
    tick = false;
    var vh = innerHeight, r = wrap.getBoundingClientRect(), ci = foot.querySelector('.pcta__in'), c = ci && ci.getBoundingClientRect();
    var z = Math.max(c ? c.top : vh * .45, vh - r.height + 1), a = Math.min(vh, (c ? c.bottom : vh * .6) + vh * .12);
    if(a - z < 120) a = z + 120;
    var p = Math.max(0, Math.min(1, (a - r.top) / (a - z)));
    if(Math.abs(p - last) > .004){ last = p; foot.style.setProperty('--fb', p.toFixed(3)); }
  }
  addEventListener('scroll', function(){ if(!tick){ tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run); run();
})();
;
/* pk */(function(){[].forEach.call(document.querySelectorAll('.pk__cs'),function(g){
var cs=g.querySelectorAll('.pk__c'),pill=g.querySelector('.pk__pill');g.style.setProperty('--n',cs.length);
function place(){var on=g.querySelector('.pk__c.is-on');if(!on||!on.offsetWidth)return;pill.style.width=on.offsetWidth+'px';pill.style.height=on.offsetHeight+'px';
pill.style.transform='translate('+on.offsetLeft+'px,'+on.offsetTop+'px)';g.classList.add('pk--ready');}
[].forEach.call(cs,function(c){function go(){if(c.classList.contains('is-on'))return;[].forEach.call(cs,function(x){var on=x===c;x.classList.toggle('is-on',on);x.setAttribute('aria-pressed',on?'true':'false');
var a=document.getElementById(x.getAttribute('aria-controls'));if(a)a.classList.toggle('is-on',on);});place();}
c.addEventListener('click',go);c.addEventListener('mouseenter',function(){if(window.matchMedia('(hover:hover)').matches)go();});});
place();window.addEventListener('resize',place);
if('ResizeObserver' in window)new ResizeObserver(place).observe(g);});})();
