/* wfpage: built from redesign/site/solutions-lead-generation.html */
/* story reels: one timeline per chapter */
(function(){
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(document.querySelectorAll('.rl'), function(rl){
    var st = rl.querySelector('.st'), steps = [].slice.call(rl.querySelectorAll('.rl__s')), total = +rl.getAttribute('data-total');
    var at = steps.map(function(s){ return +s.getAttribute('data-at'); });
    var evs = [], cur = st.querySelector('.cur'), path = [], timers = [], t0 = 0, playing = false, visible = false, paused = false, from = 0;
    [].forEach.call(st.querySelectorAll('[data-seq]'), function(el){
      el.getAttribute('data-seq').split(',').forEach(function(x){ var i = x.indexOf(':'); evs.push({el: el, ms: +x.slice(0, i), fx: x.slice(i + 1)}); });
      var lb = el.querySelector('.lbl'); if(lb) lb.dataset.l = lb.textContent;
    });
    if(cur) cur.getAttribute('data-path').split(',').forEach(function(x){ var i = x.indexOf(':'); var s = x.slice(i + 1), h = s.charAt(0) === '~'; path.push({ms: +x.slice(0, i), sel: h ? s.slice(1) : s, hover: h}); });   /* ~selector = hover, no click */
    /* keep the step list from changing height */
    var list = rl.querySelector('.rl__steps');
    function reserve(){ list.style.minHeight = ''; var max = 0, on = steps.findIndex(function(s){ return s.classList.contains('is-on'); });
      steps.forEach(function(s, k){ steps.forEach(function(x, j){ x.classList.toggle('is-on', j === k); }); max = Math.max(max, list.offsetHeight); });
      steps.forEach(function(x, j){ x.classList.toggle('is-on', j === on); }); list.style.minHeight = max + 'px'; }
    reserve(); addEventListener('resize', reserve); if(document.fonts && document.fonts.ready) document.fonts.ready.then(reserve);
    function apply(e){
      if(e.fx === 'press'){ e.el.classList.add('press'); timers.push(setTimeout(function(){ done(e.el); }, 200)); }
      else if(e.fx === 'scroll') panTo(e.el);
      else e.el.classList.add(e.fx);
    }
    /* 'scroll': slide the element up so its [data-scroll-to] child sits at the top, like scrolling a panel */
    function panTo(el){ var t = el.querySelector(el.getAttribute('data-scroll-to')); el.classList.add('scroll'); if(t) el.style.transform = 'translateY(' + (-t.offsetTop) + 'px)'; }
    function done(el){ el.classList.remove('press'); el.classList.add('done'); var lb = el.querySelector('.lbl'); if(lb && el.getAttribute('data-done-text')) lb.textContent = el.getAttribute('data-done-text'); }
    function moveCur(p, snap){
      var tg = st.querySelector(p.sel); if(!tg || !cur) return;
      var sr = st.getBoundingClientRect(), r = tg.getBoundingClientRect(), k = st.offsetWidth / (sr.width || 1);
      var x = r.left - sr.left + Math.min(r.width * .5, 36), y = r.top - sr.top + r.height * .55;
      if(p.hover){ x = Math.min(r.right - sr.left + 8, sr.width - 26); y = r.top - sr.top + Math.min(r.height * .5, 12); }   /* hovers point from beside the target, never over its text */
      cur.classList.add('on'); cur.style.transform = 'translate(' + (x * k).toFixed(1) + 'px,' + (y * k).toFixed(1) + 'px)';
      cur.classList.remove('click');
      if(!snap && !p.hover){ timers.push(setTimeout(function(){ cur.classList.add('click'); }, 760)); }
    }
    function stepAt(ms){ var k = 0; at.forEach(function(a, i){ if(ms >= a) k = i; }); return k; }
    function setStep(k, ms){
      var end = k + 1 < at.length ? at[k + 1] : total;
      steps.forEach(function(s, j){ s.classList.remove('is-on'); s.setAttribute('aria-selected', j === k ? 'true' : 'false'); s.classList.add('bar-hold'); s.style.setProperty('--p', 0); });
      steps[k].style.setProperty('--p', Math.min(1, Math.max(0, (ms - at[k]) / ((end - at[k]) || 1))));
      steps[k].classList.add('is-on'); rl.style.setProperty('--d', Math.max(.3, (end - ms) / 1000) + 's'); void rl.offsetWidth;
      steps.forEach(function(s){ s.classList.remove('bar-hold'); }); steps[k].style.setProperty('--p', 1);
    }
    /* hovering the step text holds the text and freezes the step's bar; the animation keeps playing, and leaving catches the text up to it */
    function freeze(ms){ var k = stepAt(ms), end = k + 1 < at.length ? at[k + 1] : total; setStep(k, ms);
      steps[k].classList.add('bar-hold'); steps[k].style.setProperty('--p', Math.min(1, Math.max(0, (ms - at[k]) / ((end - at[k]) || 1)))); }
    function stop(){ timers.forEach(clearTimeout); timers = []; playing = false; }
    function play(ms){
      stop(); from = ms;
      st.classList.add('snap');
      evs.forEach(function(e){ e.el.classList.remove(e.fx, 'press', 'done'); if(e.fx === 'scroll') e.el.style.transform = ''; var lb = e.el.querySelector('.lbl'); if(lb && lb.dataset.l) lb.textContent = lb.dataset.l; });
      if(cur){ cur.classList.remove('on', 'click'); cur.style.transform = ''; }
      evs.forEach(function(e){ if(e.ms < ms){ if(e.fx === 'press') done(e.el); else if(e.fx === 'scroll') panTo(e.el); else e.el.classList.add(e.fx); } });
      var last = null; path.forEach(function(p){ if(p.ms - 760 <= ms) last = p; });
      void st.offsetWidth; if(last) moveCur(last, true); void st.offsetWidth;
      st.classList.remove('snap'); st.classList.remove('st--fade');
      if(!paused) setStep(stepAt(ms), ms);
      if(reduce) return;
      playing = true; t0 = performance.now() - ms;
      evs.forEach(function(e){ if(e.ms >= ms) timers.push(setTimeout(function(){ apply(e); }, e.ms - ms)); });
      path.forEach(function(p){ var t = p.ms - 760; if(t >= ms) timers.push(setTimeout(function(){ moveCur(p); }, t - ms)); });
      at.forEach(function(a, k){ if(a > ms) timers.push(setTimeout(function(){ if(!paused) setStep(k, a); }, a - ms)); });
      timers.push(setTimeout(function(){ if(!visible) return; st.classList.add('st--fade'); timers.push(setTimeout(function(){ play(0); }, 500)); }, total - ms));
    }
    steps.forEach(function(s, k){
      function go(){ if(reduce){ var end = k + 1 < at.length ? at[k + 1] - 1 : total; play(end); setStep(k, end); } else { play(at[k]); if(paused) freeze(at[k]); } }
      s.addEventListener('click', go);
      s.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); go(); } });
    });
    list.addEventListener('pointerenter', function(e){ if(e.pointerType !== 'mouse' || reduce) return; paused = true; if(playing) freeze(performance.now() - t0); });
    list.addEventListener('pointerleave', function(e){ if(e.pointerType !== 'mouse' || reduce || !paused) return; paused = false; if(playing){ var ms = performance.now() - t0; setStep(stepAt(ms), ms); } });
    rl.__seek = function(ms){ play(ms); stop(); };
    if(reduce){ play(at.length > 1 ? at[1] - 1 : total); setStep(0, 0); }
    /* start only once the frame is well in view and its load-in has settled; stop once it has scrolled away */
    var fr = rl.querySelector('.rl__f') || rl, wait = 0;
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){ es.forEach(function(e){
      var seen = e.isIntersecting && (e.intersectionRatio >= .6 || e.intersectionRect.height >= innerHeight * .55);
      if(seen && !visible && !wait && !reduce){ wait = setTimeout(function(){ wait = 0; visible = true; play(0); if(paused) freeze(0); }, 450); }
      if(!seen && wait){ clearTimeout(wait); wait = 0; }
      if(visible && (!e.isIntersecting || e.intersectionRatio < .15)){ visible = false; stop(); }
    }); }, {threshold:[0, .15, .3, .45, .6, .75, 1]}).observe(fr);
  });
})();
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
  [].forEach.call(document.querySelectorAll('.tex, .pcta, .pil__shot, .rl__l'), function(el){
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
  var SCROLL = '.sec > h2, .sec > .lede, .elg__hd, .ch__copy, .ch > .tex, .rl__copy, .rl__f, .tool, .rc, .pq__copy, .pq__img, .faqwrap > h2, .faq__item, .wkint, .elg__c, .ipanel > .lede, .pcta > *, .fx, .tsw > h2, .tsi, .tmw > h2, .tm, .dmo, .elgl__hd, .elgl__c, .ev, .ip, .oh';
  // every section title and lede too (Oct 29: pages built later wrap their headings in their own header and card classes, so the list
  // above missed most of them); skipped inside the hero and inside anything already rising, so nothing animates twice
  var TITLES = 'main h2, main h3, main .lede';
  // h1 and h2 rise word by word from behind a mask, exactly as Home's headlines do (.rise: 70ms a word, .9s); Home's own .rise is left alone
  var st = document.createElement('style');
  st.textContent = '.wr .wd{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .1em .14em;margin:0 -.1em -.14em}'
    + '.wr .wd>span{display:inline-block;-webkit-transform:translateY(105%);transform:translateY(105%);-webkit-transition:-webkit-transform .9s cubic-bezier(.16,.8,.2,1);transition:transform .9s cubic-bezier(.16,.8,.2,1);transition-delay:calc(var(--i) * 70ms + var(--rvd,0s))}'
    + '.wr.in .wd>span{-webkit-transform:none;transform:none}';
  document.head.appendChild(st);
  var first = document.querySelector('main > section, main > header');
  function app(el){ return el.closest('.ap, .st, .cur, svg, .rise'); }
  function ok(el){ return !app(el) && !(first && first.contains(el)); }
  function split(h){
    var tw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, null), nodes = [], i = 0;
    while(tw.nextNode()) nodes.push(tw.currentNode);
    nodes.forEach(function(t){
      var frag = document.createDocumentFragment();
      t.nodeValue.split(/([ \t\n\r]+)/).forEach(function(p){   // no-break spaces stay inside a word, so no-widow joins hold
        if(!p) return;
        if(/^[ \t\n\r]+$/.test(p)){ frag.appendChild(document.createTextNode(' ')); return; }
        var w = document.createElement('span'), x = document.createElement('span');
        w.className = 'wd'; w.style.setProperty('--i', i++); x.textContent = p; w.appendChild(x); frag.appendChild(w);
      });
      t.parentNode.replaceChild(frag, t);
    });
    h.classList.add('wr');
  }
  // clean up only after the reveal: the hide below can still fire a transitionend, which used to strip .rv before the element was ever shown
  function done(el){ el.addEventListener('transitionend', function f(e){ if(e.target !== el || e.propertyName !== 'opacity' || !el.classList.contains('rv-in')) return; el.removeEventListener('transitionend', f); el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--rvd'); }); }
  // hide instantly: the page may already be painted when this runs, and a transition here faded everything out (Oct 29 fix)
  function hide(list){ list.forEach(function(el){ el.style.transition = 'none'; el.classList.add('rv'); done(el); }); void document.body.offsetWidth; list.forEach(function(el){ el.style.transition = ''; }); }
  // CTA bands keep the soft fade, not the word rise (Taiesha, Oct 29)
  var risers = [].filter.call(document.querySelectorAll('main h1, main h2'), function(el){ return !app(el) && !el.closest('.pcta, .dmo'); });
  risers.forEach(split);
  var heroRise = risers.filter(function(el){ return first && first.contains(el); });
  var hero = [].filter.call(document.querySelectorAll(HERO), function(el){ return !app(el) && risers.indexOf(el) < 0; });
  hero.forEach(function(el, i){ el.style.setProperty('--rvd', (.35 + i * .09).toFixed(2) + 's'); });
  var items = [].filter.call(document.querySelectorAll(SCROLL + ', ' + TITLES), function(el){ return ok(el) && hero.indexOf(el) < 0; });
  items = items.filter(function(el){ return !items.some(function(o){ return o !== el && o.contains(el); }); });
  items = items.filter(function(el){ return risers.indexOf(el) < 0; });
  hide(hero.concat(items));
  var later = risers.filter(function(el){ return heroRise.indexOf(el) < 0; });
  requestAnimationFrame(function(){ requestAnimationFrame(function(){
    heroRise.forEach(function(el){ el.style.setProperty('--rvd', '.1s'); el.classList.add('in'); });
    hero.forEach(function(el){ el.classList.add('rv-in'); });
  }); });
  var io = new IntersectionObserver(function(es){
    var vis = es.filter(function(e){ return e.isIntersecting; }).map(function(e){ return e.target; });
    vis.sort(function(a, b){ var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return (ra.top - rb.top) || (ra.left - rb.left); });
    vis.forEach(function(el, i){ el.style.setProperty('--rvd', Math.min(i * .08, .4).toFixed(2) + 's'); el.classList.add(el.classList.contains('wr') ? 'in' : 'rv-in'); io.unobserve(el); });
  }, {rootMargin: '0px 0px -8% 0px', threshold: .12});
  items.concat(later).forEach(function(el){ io.observe(el); });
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
