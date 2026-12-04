/* wfpage: built from redesign/site/about.html */
/* the Claude artifact preview refuses third-party iframes (its stage copy sets data-noembed on <html>), so there the job board
     shows as a snapshot (kulasnap.mjs, Nov 10) with one link per role over each card, straight to that posting; the rest of the
     snapshot links to the board. On crossbeam.com the live embed stays */
  (function(){
    var snap=function(){
    var r = document.getElementById('open-roles'); if(!r) return;
    r.classList.add('roles--snap');
    r.innerHTML = "<div class=\"ks ks--w\"><a href=\"https://careers.kula.ai/crossbeam\" target=\"_blank\" rel=\"noopener\"><img src=\"https://cdn.jsdelivr.net/gh/taiesha-crossbeam/crossbeam-web-assets@8844af1/site26/about/careers/kula-wide.jpg\" alt=\"Open roles at Crossbeam: snapshot of the Kula job board\" loading=\"lazy\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/35664-business-development-manager\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Business Development Manager\" style=\"left:6.13%;top:25.29%;width:42.90%;height:16.04%\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/35668-enterprise-account-executive\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Enterprise Account Executive\" style=\"left:50.97%;top:25.29%;width:42.90%;height:16.04%\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/40112-software-engineer-intern-crossbeam-ventures-m-f-x\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Software Engineer Intern - Crossbeam Ventures (M/F/X)\" style=\"left:6.13%;top:42.81%;width:42.90%;height:16.16%\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/51381-customer-education-specialist\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Customer Education Specialist\" style=\"left:50.97%;top:42.81%;width:42.90%;height:16.16%\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/53997-technical-implementation-manager\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Technical Implementation Manager\" style=\"left:6.13%;top:60.46%;width:42.90%;height:16.16%\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/60105-senior-site-reliability-engineer-platform-reliability-m-f-x\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Senior Site Reliability Engineer, Platform &amp; Reliability (M/F/X)\" style=\"left:50.97%;top:60.46%;width:42.90%;height:16.16%\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/66895-data-analyst-revenue-operations-intern-m-f-x\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Data Analyst, Revenue Operations Intern (M/F/X)\" style=\"left:6.13%;top:78.10%;width:42.90%;height:14.50%\"><\/a><\/div><div class=\"ks ks--p\"><a href=\"https://careers.kula.ai/crossbeam\" target=\"_blank\" rel=\"noopener\"><img src=\"https://cdn.jsdelivr.net/gh/taiesha-crossbeam/crossbeam-web-assets@8844af1/site26/about/careers/kula-phone.jpg\" alt=\"Open roles at Crossbeam: snapshot of the Kula job board\" loading=\"lazy\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/35664-business-development-manager\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Business Development Manager\" style=\"left:5.45%;top:14.53%;width:89.09%;height:11.31%\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/35668-enterprise-account-executive\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Enterprise Account Executive\" style=\"left:5.45%;top:26.89%;width:89.09%;height:10.23%\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/40112-software-engineer-intern-crossbeam-ventures-m-f-x\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Software Engineer Intern - Crossbeam Ventures (M/F/X)\" style=\"left:5.45%;top:38.16%;width:89.09%;height:11.40%\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/51381-customer-education-specialist\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Customer Education Specialist\" style=\"left:5.45%;top:50.61%;width:89.09%;height:11.31%\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/53997-technical-implementation-manager\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Technical Implementation Manager\" style=\"left:5.45%;top:62.97%;width:89.09%;height:10.23%\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/60105-senior-site-reliability-engineer-platform-reliability-m-f-x\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Senior Site Reliability Engineer, Platform &amp; Reliability (M/F/X)\" style=\"left:5.45%;top:74.24%;width:89.09%;height:11.40%\"><\/a><a class=\"ks__j\" href=\"https://careers.kula.ai/crossbeam/66895-data-analyst-revenue-operations-intern-m-f-x\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apply: Data Analyst, Revenue Operations Intern (M/F/X)\" style=\"left:5.45%;top:86.68%;width:89.09%;height:11.40%\"><\/a><\/div>";
  };if(document.documentElement.hasAttribute('data-noembed')){snap();return;}document.addEventListener('securitypolicyviolation',function(e){if(/kula\.ai/.test(e.blockedURI||''))snap();});if(window.__kulaBlocked)snap();})();
;
/* values: one panel open at a time */
(function(){
  var ps = [].slice.call(document.querySelectorAll('.vp__i')); if(!ps.length) return;
  function open(p){ ps.forEach(function(x){ var on = x === p; x.classList.toggle('on', on); x.setAttribute('aria-expanded', on ? 'true' : 'false'); }); }
  ps.forEach(function(p){
    p.addEventListener('mouseenter', function(){ open(p); });
    p.addEventListener('focus', function(){ open(p); });
    p.addEventListener('click', function(){ open(p); });
  });
})();
;
/* soft parallax: the hero fabric (its image is a ::before layer, so it moves by transform) */
(function(){
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var el = document.querySelector('.ahero'); if(!el) return;
  var tick = false;
  function run(){
    var vh = innerHeight, r = el.getBoundingClientRect(); tick = false;
    if(r.bottom < 0 || r.top > vh) return;
    var c = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
    el.style.setProperty('--py', (-c * r.height * .08).toFixed(1) + 'px');
  }
  addEventListener('scroll', function(){ if(!tick){ tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run);
  run();
})();
;
/* meet the team: play a film in the dialog; closing it stops playback. Each card is a plain YouTube link underneath, so where
   embeds are blocked (the Claude artifact preview refuses YouTube iframes; its stage copy sets data-noembed on <html>) a click opens YouTube */
(function(){
  var d = document.getElementById('vdlg'); if(!d || !d.showModal || document.documentElement.hasAttribute('data-noembed')) return;
  var f = d.querySelector('.vdlg__f'), who = d.querySelector('.vdlg__who'), yt = d.querySelector('.vdlg__yt');
  [].forEach.call(document.querySelectorAll('.vid'), function(b){
    b.addEventListener('click', function(e){
      e.preventDefault();
      var id = b.getAttribute('data-yt');
      f.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1" title="' + b.getAttribute('data-name') + ' on working at Crossbeam" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      who.textContent = b.getAttribute('data-name'); yt.href = 'https://youtu.be/' + id;
      d.showModal();
    });
  });
  d.addEventListener('close', function(){ f.innerHTML = ''; });
  d.addEventListener('click', function(e){ if(e.target === d) d.close(); });
  d.querySelector('.vdlg__x').addEventListener('click', function(){ d.close(); });
})();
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
  [].forEach.call(document.querySelectorAll('.tex, .pcta, .pil__shot, .rl__l, .ipanel, .join'), function(el){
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
  // h1 and h2 rise word by word from behind a mask (classes namespaced rv-*: product-updates has its own .wr rows), exactly as Home's headlines do (.rise: 70ms a word, .9s); Home's own .rise is left alone
  var st = document.createElement('style');
  st.textContent = '.rv-rise .rv-w{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .1em .14em;margin:0 -.1em -.14em}'
    + '.rv-rise .rv-w>span{display:inline-block;-webkit-transform:translateY(105%);transform:translateY(105%);-webkit-transition:-webkit-transform .9s cubic-bezier(.16,.8,.2,1);transition:transform .9s cubic-bezier(.16,.8,.2,1);transition-delay:calc(var(--i) * 70ms + var(--rvd,0s))}'
    + '.rv-rise.in .rv-w>span{-webkit-transform:none;transform:none}';
  document.head.appendChild(st);
  var first = document.querySelector('main > section, main > header');
  function app(el){ return el.closest('.ap, .st, .cur, svg, .rise, .vh, .sr-only'); }   // .vh: visually hidden headings for screen readers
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
        w.className = 'rv-w'; w.style.setProperty('--i', i++); x.textContent = p; w.appendChild(x); frag.appendChild(w);
      });
      t.parentNode.replaceChild(frag, t);
    });
    h.classList.add('rv-rise');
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
    vis.forEach(function(el, i){ el.style.setProperty('--rvd', Math.min(i * .08, .4).toFixed(2) + 's'); el.classList.add(el.classList.contains('rv-rise') ? 'in' : 'rv-in'); io.unobserve(el); });
  }, {rootMargin: '0px 0px -8% 0px', threshold: .12});
  items.concat(later).forEach(function(el){ io.observe(el); });
})();
