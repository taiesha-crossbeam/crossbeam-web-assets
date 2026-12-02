/* wfhome: built from redesign/site/home.html */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;



  /* proof: 30,000+ counts up once when it scrolls into view (width reserved so nothing shifts) */
  [].forEach.call(document.querySelectorAll('.count'), function(el){
    var to=+el.getAttribute('data-to'), suf=el.getAttribute('data-suffix')||'';
    if(reduce || !('IntersectionObserver' in window)) return;
    el.style.display='inline-block'; el.style.fontVariantNumeric='tabular-nums'; el.style.minWidth=el.getBoundingClientRect().width+'px';
    el.textContent='0'+suf;
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(!e.isIntersecting) return; io.disconnect();
      var t0=performance.now(), dur=1800;
      (function step(t){ var p=Math.min(1,(t-t0)/dur), v=Math.round(to*(1-Math.pow(1-p,3)));
        el.textContent=v.toLocaleString('en-US')+suf; if(p<1) requestAnimationFrame(step); })(t0);
    }); },{threshold:0.5});
    io.observe(el);
  });

  /* Claude card: click "Draft note to Matt" to see the note; resets when the moment leaves the stage */
  function setDraft(card, on){
    card.classList.toggle('is-drafting', on);
    var b = card.querySelector('.cl__draft-btn'); if(b) b.setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.cl__draft-btn, .cl__undo');
    if(!b) return;
    var card = b.closest('.cl'); if(!card) return;
    setDraft(card, b.classList.contains('cl__draft-btn'));
  });
  [].forEach.call(document.querySelectorAll('#stage .pv'), function(pv){
    new MutationObserver(function(){ if(!pv.classList.contains('on')){ var c = pv.querySelector('.cl.is-drafting'); if(c) setDraft(c, false); } }).observe(pv, {attributes:true, attributeFilter:['class']});
  });

  /* nav: dark over the hero, MCP, CTA and footer; light (site-nav--light + colour logo) over everything else */
  (function(){
    var nav = document.querySelector('.site-nav'); if(!nav) return;
    var logo = nav.querySelector('.logo img');
    var DARK = '.xh-hero, .panel--dark, .xh-cta, .foot';
    var ticking = false;
    function check(){
      ticking = false;
      if(nav.classList.contains('nav-open')) return;
      var y = nav.getBoundingClientRect().bottom + 1, x = innerWidth / 2;
      var el = document.elementFromPoint(x, Math.min(y, innerHeight - 1));
      var light = !(el && el.closest(DARK));
      nav.classList.toggle('site-nav--light', light);
      if(logo){ var want = light ? 'https://cdn.jsdelivr.net/gh/taiesha-crossbeam/crossbeam-web-assets@95f3914/site26/nav/logo-color.svg' : 'https://cdn.jsdelivr.net/gh/taiesha-crossbeam/crossbeam-web-assets@95f3914/site26/nav/logo-white.svg'; if(logo.getAttribute('src') !== want) logo.setAttribute('src', want); }
    }
    function req(){ if(!ticking){ ticking = true; requestAnimationFrame(check); } }
    addEventListener('scroll', req, {passive:true}); addEventListener('resize', req); addEventListener('load', check); check();
  })();
  /* rise: split headings into masked words */
  var rises=[].slice.call(document.querySelectorAll('.rise'));
  rises.forEach(function(h){
    var words=h.innerHTML.replace(/&nbsp;/g,' ').split(' ');
    var soft=words.length-(+h.getAttribute('data-soft')||0);
    var out=words.map(function(w,i){ return '<span class="wd'+(i>=soft?' soft':'')+'" style="--i:'+i+'"><span>'+w+'</span></span>'; }), keep=out.length-(+h.getAttribute('data-keep')||0);
    h.innerHTML=out.slice(0,keep).join(' ')+(keep<out.length?(keep?' ':'')+'<span class="keep">'+out.slice(keep).join(' ')+'</span>':'');
  });
  function show(el){ el.classList.add('in'); }
  if(reduce || !('IntersectionObserver' in window)){ rises.forEach(show); }
  else{
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ show(e.target); io.unobserve(e.target); } }); },{rootMargin:'0px 0px -10% 0px'});
    rises.forEach(function(h){ io.observe(h); });
    setTimeout(function(){ rises.forEach(function(h){ var r=h.getBoundingClientRect(); if(r.top<innerHeight) show(h); }); },60);
  }

  /* note: words fill in as the note passes the middle of the screen */
  var body=document.getElementById('noteBody');
  function wrapWords(node){
    [].slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType===3){
        var frag=document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function(t){
          if(!t) return;
          if(/^\s+$/.test(t)){ frag.appendChild(document.createTextNode(t)); return; }
          var s=document.createElement('span'); s.className='rw'; s.textContent=t; frag.appendChild(s);
        });
        n.parentNode.replaceChild(frag,n);
      } else if(n.nodeType===1){ wrapWords(n); }
    });
  }
  wrapWords(body);
  var rws=[].slice.call(body.querySelectorAll('.rw'));

  /* week: clone each stage card into its day for small screens */
  var pvs=[].slice.call(document.querySelectorAll('#stage .pv'));
  var days=[].slice.call(document.querySelectorAll('#days .day'));
  days.forEach(function(d,i){ var dv=d.querySelector('.dv'); if(dv&&pvs[i]) dv.innerHTML=pvs[i].innerHTML; dv&&dv.setAttribute('aria-hidden','true'); });
  var cur=-2;

  function frame(){
    var vh=innerHeight, mid=vh*0.55;
    rws.forEach(function(w){ var r=w.getBoundingClientRect(); w.classList.toggle('lit', r.top < mid+vh*0.12); });
    var best=0, bestD=1e9;
    days.forEach(function(d,i){ var r=d.getBoundingClientRect(), c=r.top+r.height/2, dist=Math.abs(c-vh/2); if(dist<bestD){bestD=dist;best=i;} });
    var wk=document.getElementById('days').getBoundingClientRect(); if(innerWidth>991 && (wk.top>vh*0.6 || wk.bottom<vh*0.3)) best=-1;
    if(best!==cur){ cur=best; days.forEach(function(d,i){ d.classList.toggle('on',i===cur); }); pvs.forEach(function(p,i){ p.classList.toggle('on',i===cur); }); [].forEach.call(document.querySelectorAll('.texs .tex'),function(t,i){ t.classList.toggle('on',i===(cur<0?0:cur)); });  clearTimeout(window.__wfxT); pvs.forEach(function(p){ p.classList.remove('run'); }); var pv=pvs[cur]; if(pv&&pv.querySelector('.wfx')) window.__wfxT=setTimeout(function(){ if(pv.classList.contains('on')) pv.classList.add('run'); },1000); }
  }
  var ticking=false;
  window.addEventListener('scroll',function(){ if(!ticking){ ticking=true; requestAnimationFrame(function(){ frame(); ticking=false; }); } },{passive:true});
  window.addEventListener('resize',frame);
  frame();


  /* logo wall: ported from crossbeam.com's #logo-cycler */
  (function(){
    var B = 'https://cdn.jsdelivr.net/gh/taiesha-crossbeam/crossbeam-web-assets@95f3914/site26/logos/customers/';
    var pool = [
      {f:'servicenow.svg',a:'ServiceNow'},{f:'mastercard.svg',a:'Mastercard'},{f:'crowdstrike.svg',a:'CrowdStrike'},{f:'shopify.svg',a:'Shopify'},
      {f:'stripe.svg',a:'Stripe',big:1},{f:'adobe.svg',a:'Adobe',bigger:1},{f:'hubspot.svg',a:'HubSpot'},{f:'gong.svg',a:'Gong'},
      {f:'shi.svg',a:'SHI'},{f:'cdw.svg',a:'CDW'},{f:'harvey.png',a:'Harvey'},{f:'glean.svg',a:'Glean'},{f:'pwc.svg',a:'PwC'},
      {f:'capgemini.svg',a:'Capgemini'},{f:'cisco.svg',a:'Cisco'},{f:'thales.svg',a:'Thales'},{f:'capitalone.svg',a:'Capital One'},
      {f:'tmobile.svg',a:'T-Mobile'},{f:'linkedin.svg',a:'LinkedIn'},{f:'square.svg',a:'Square'},{f:'okta.svg',a:'Okta'},
      {f:'reddit.svg',a:'Reddit'},{f:'google.svg',a:'Google'},{f:'openai.svg',a:'OpenAI'},{f:'anthropic.svg',a:'Anthropic'},
      {f:'cursor.svg',a:'Cursor'},{f:'databricks.svg',a:'Databricks'},{f:'snowflake.svg',a:'Snowflake'}
    ];
    var wrap = document.getElementById('logoCycler'); if(!wrap) return;
    var rows = [].slice.call(wrap.querySelectorAll('.logos__row'));
    var slots = [].slice.call(wrap.querySelectorAll('.brand'));
    for(var i = pool.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    var visible = pool.slice(0, slots.length), bench = pool.slice(slots.length);
    function setSlot(span, item){
      var img = span.querySelector('img'); img.src = B + item.f; img.alt = item.a;
      span.classList.toggle('brand-lg', !!item.big); span.classList.toggle('brand-bigger', !!item.bigger);
    }
    visible.forEach(function(item, i){ setSlot(slots[i], item); });
    bench.forEach(function(it){ var im = new Image(); im.src = B + it.f; });
    var running = false, driver = null, lastIdx = -1;
    function swap(idx){
      var next = null;
      for(var i = 0; i < bench.length; i++){
        var dup = visible.some(function(v){ return v.f === bench[i].f; });
        if(!dup){ next = bench.splice(i, 1)[0]; break; }
      }
      if(!next) return;
      bench.push(visible[idx]); visible[idx] = next;
      var span = slots[idx]; span.classList.add('is-swapping');
      setTimeout(function(){ setSlot(span, next); span.classList.add('is-pre'); span.classList.remove('is-swapping'); void span.offsetWidth; span.classList.remove('is-pre'); }, 560);
    }
    function tick(){
      if(!running) return;
      var idx; do { idx = Math.floor(Math.random() * slots.length); } while(idx === lastIdx && slots.length > 1);
      lastIdx = idx; swap(idx);
      driver = setTimeout(tick, 1100 + Math.random() * 700);
    }
    function start(){ if(running || reduce) return; running = true; driver = setTimeout(tick, 2500 + Math.random() * 1500); }
    function stop(){ running = false; if(driver){ clearTimeout(driver); driver = null; } }
    var mq = window.matchMedia('(max-width:768px)'), io = null, mode = null;
    function grid(){
      if(mode === 'grid') return; mode = 'grid';
      wrap.classList.remove('is-marquee');
      rows.forEach(function(r){ r.classList.remove('is-marquee'); [].slice.call(r.querySelectorAll('.brand.is-clone')).forEach(function(c){ c.remove(); }); });
      if('IntersectionObserver' in window){
        io = new IntersectionObserver(function(es){ es.forEach(function(e){ e.isIntersecting ? start() : stop(); }); }, { threshold: .2 });
        io.observe(wrap);
      } else start();
    }
    function marquee(){
      if(mode === 'marquee') return; mode = 'marquee';
      stop(); if(io){ io.disconnect(); io = null; }
      wrap.classList.add('is-marquee');
      rows.forEach(function(r){
        r.classList.add('is-marquee');
        [].slice.call(r.querySelectorAll('.brand')).forEach(function(b){ var c = b.cloneNode(true); c.classList.add('is-clone'); c.setAttribute('aria-hidden', 'true'); c.querySelector('img').alt = ''; r.appendChild(c); });
      });
    }
    function apply(){ mq.matches ? marquee() : grid(); }
    apply();
    if(mq.addEventListener) mq.addEventListener('change', apply); else if(mq.addListener) mq.addListener(apply);
  })();

  /* MCP tabs: sliding pill + pane fade, arrow keys */
  (function(){
    var tabs = [].slice.call(document.querySelectorAll('#mxTabs [role=tab]')), ind = document.getElementById('mxInd');
    if(!tabs.length) return;
    function place(t){ ind.style.width = t.offsetWidth + 'px'; ind.style.transform = 'translateX(' + t.offsetLeft + 'px)'; }
    function select(t, focus){
      tabs.forEach(function(b){
        var on = b === t, pane = document.getElementById(b.getAttribute('aria-controls'));
        b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
        pane.classList.toggle('is-on', on); pane.setAttribute('aria-hidden', !on);
      });
      place(t); if(focus) t.focus();
    }
    tabs.forEach(function(t, i){
      t.addEventListener('click', function(){ select(t); });
      t.addEventListener('keydown', function(e){
        var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if(n){ e.preventDefault(); select(tabs[(i + n + tabs.length) % tabs.length], true); }
      });
    });
    function cur(){ var t = document.querySelector('#mxTabs [aria-selected=true]'); if(t) place(t); }
    cur(); window.addEventListener('resize', cur);
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(cur);
  })();

  /* parallax for the hero and CTA materials */
  (function(){
    if(reduce) return;
    var els = [].slice.call(document.querySelectorAll('.para')), tick = false;
    function run(){
      var vh = innerHeight;
      els.forEach(function(el){
        var r = el.getBoundingClientRect();
        if(r.bottom < 0 || r.top > vh) return;
        var c = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
        el.style.setProperty('--py', (c * -12).toFixed(2) + '%');
      });
      tick = false;
    }
    addEventListener('scroll', function(){ if(!tick){ tick = true; requestAnimationFrame(run); } }, { passive: true });
    addEventListener('resize', run); run();
  })();

  /* week cards: hover row and cell pulse fire exactly when the cursor finishes moving */
  document.addEventListener('transitionend',function(e){
    var c=e.target; if(!c.classList||!c.classList.contains('rx-cursor')||e.propertyName!=='transform') return;
    var pv=c.closest('.pv'); if(pv&&pv.classList.contains('on')) c.closest('.rx').classList.add('arrived');
  });
  new MutationObserver(function(ms){ ms.forEach(function(m){ var pv=m.target; if(!pv.classList||!pv.classList.contains('pv')) return; var r=pv.querySelector('.rx'); if(!r) return; clearTimeout(r.__t); if(!pv.classList.contains('on')){ r.classList.remove('arrived'); } else { var cc=r.querySelector('.rx-cursor'), cd=cc?parseFloat(getComputedStyle(cc).getPropertyValue('--cd'))||.35:.35; r.__t=setTimeout(function(){ if(pv.classList.contains('on')) r.classList.add('arrived'); }, reduce?0:Math.round(cd*1000+950)); } }); })
    .observe(document.getElementById('stage'),{subtree:true,attributes:true,attributeFilter:['class']});

  /* week cards: the cursor tip is aimed at the middle of its target (row, cell, highlight, card or tile) */
  function aim(){
    [].forEach.call(document.querySelectorAll('#stage .rx'), function(r){
      var c = r.querySelector('.rx-cursor'), m = r.querySelector('.rx-main');
      var t = r.querySelector('.rx-prow.is-hover, .rx-cell.is-hot, .rx-hl.is-hot, .rx-pcard.is-hot .rx-btn, .rx-imp.is-hot, .dn-tg .rx-tog');
      if(!c || !m || !t) return;
      var pv = r.closest('.pv'), hid = pv && getComputedStyle(pv).visibility === 'hidden';
      var mr = m.getBoundingClientRect(), tr = t.getBoundingClientRect();
      if(!mr.width || !tr.width) return;
      var sx = (r.getBoundingClientRect().width / r.offsetWidth) || 1;
      /* clicks land on their button; hovers park just right of the target's text so nothing is covered */
      var x = tr.left + tr.width * 0.55, y = tr.top + tr.height * 0.5;
      if(!t.matches('.rx-btn, .rx-tog')){
        var a = t.matches('.rx-prow') ? t.querySelector('.rx-pn b') : t.matches('.rx-imp') ? t.querySelector('strong') : t.querySelector('b');
        if(a){ var rg = document.createRange(); rg.selectNodeContents(a); var ar = rg.getBoundingClientRect(); if(ar.width){ x = ar.right + 10 * sx; y = ar.top + ar.height * 0.5 - 4 * sx; } }
      }
      c.style.setProperty('--cx', ((x - mr.left) / sx) + 'px');
      c.style.setProperty('--cy', ((y - mr.top) / sx) + 'px');
    });
  }
  aim(); addEventListener('resize', aim); if(document.fonts && document.fonts.ready) document.fonts.ready.then(aim); setTimeout(aim, 600);
})();
;
/* Mobile burger + accordion dropdowns */
  (function(){
    var nav = document.querySelector('.site-nav');
    var btn = nav && nav.querySelector('.nav-burger');
    if (!nav || !btn) return;
    // Guard against double-binding if this script is ever loaded twice (e.g. pasted in both
    // Project Settings and a page embed). Without this, two click handlers fire per tap:
    // one opens the menu, the other immediately closes it, so it never appears to open.
    if (nav.dataset.navInit) return;
    nav.dataset.navInit = '1';
    var mq = window.matchMedia('(max-width:768px)');
    // Suppress the slide transition during resize / first paint so crossing the mobile
    // breakpoint doesn't animate the CTA & panel in from their desktop layout.
    var animTO;
    function suppressAnim(){
      nav.classList.add('nav-no-anim');
      clearTimeout(animTO);
      animTO = setTimeout(function(){ nav.classList.remove('nav-no-anim'); }, 150);
    }
    suppressAnim();
    window.addEventListener('resize', suppressAnim);
    var closeTO;
    function clearDropdowns(){ nav.querySelectorAll('.nav-item.dd-open').forEach(function(i){ i.classList.remove('dd-open'); }); }
    function setOpen(open){
      clearTimeout(closeTO);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
      if(open){
        nav.classList.remove('nav-closing');
        nav.classList.add('nav-open');
      } else if(nav.classList.contains('nav-open')){
        // Keep .nav-open through the slide-out so the inner mobile layout (stacked links/CTA)
        // doesn't snap back to the desktop layout mid-animation, that snap was the "close flash".
        // .nav-closing slides the panel out; remove both classes once the .34s slide finishes.
        nav.classList.add('nav-closing');
        closeTO = setTimeout(function(){ nav.classList.remove('nav-open','nav-closing'); clearDropdowns(); }, 360);
      }
    }
    function closeMenu(){ setOpen(false); }
    // Panel is always laid out off-screen (see nav CSS), so opening is just a transform slide:
    // no display toggle, no first-open reflow dance needed.
    btn.addEventListener('click', function(){
      setOpen(!nav.classList.contains('nav-open'));
    });
    nav.querySelectorAll('.nav-item').forEach(function(item){
      var link = item.querySelector('.nav-link');
      var dd = item.querySelector('.dropdown');
      if(link && dd){
        link.addEventListener('click', function(e){
          if(!(mq.matches && nav.classList.contains('nav-open'))) return;
          e.preventDefault();
          e.stopPropagation();
          var willOpen = !item.classList.contains('dd-open');
          nav.querySelectorAll('.nav-item.dd-open').forEach(function(i){ i.classList.remove('dd-open'); });
          if(willOpen) item.classList.add('dd-open');
        });
      }
    });
    nav.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        var item = a.closest('.nav-item');
        var isParentToggle = item && a.classList.contains('nav-link') && item.querySelector('.dropdown');
        if(isParentToggle && mq.matches) return;
        if (nav.classList.contains('nav-open')) closeMenu();
      });
    });
  })();

  /* Desktop dropdown tab-switching (Platform / Resources) */
  document.querySelectorAll('.site-nav .dropdown[data-tab-group]').forEach(function(dd){
    var tabs = dd.querySelectorAll('.tab');
    var panels = dd.querySelectorAll('.panel');
    function activate(tab){
      var target = tab.dataset.tab;
      tabs.forEach(function(t){ t.classList.toggle('active', t === tab); });
      panels.forEach(function(p){ p.classList.toggle('active', p.dataset.panel === target); });
    }
    tabs.forEach(function(tab){
      tab.addEventListener('mouseenter', function(){ activate(tab); });
      tab.addEventListener('click', function(e){ e.preventDefault(); activate(tab); });
    });
  });

  /* Solidify nav background on scroll + pin mega-menu panels flush to the bar */
  (function(){
    var navs = document.querySelectorAll('.site-nav');
    if(!navs.length) return;
    // Pin each mega-menu panel to the real bottom edge of ITS OWN bar. Per-nav, not
    // global: the dark and light nav components can render at different heights, and
    // a single page-level --nav-h would leave one variant's panels detached. Setting
    // it inline on the dropdown also overrides any stale scoped 64px from an old HEAD.
    // 1px overlap kills any sub-pixel hairline so it reads as flush.
    var syncNavH = function(){
      navs.forEach(function(nav){
        var h = (Math.round(nav.getBoundingClientRect().height) - 1) + 'px';
        nav.querySelectorAll('.dropdown').forEach(function(dd){ dd.style.setProperty('--nav-h', h); });
      });
    };
    syncNavH();
    window.addEventListener('resize', syncNavH, {passive:true});
    if(window.ResizeObserver){ var ro = new ResizeObserver(syncNavH); navs.forEach(function(n){ ro.observe(n); }); }
    var update = function(){
      navs.forEach(function(nav){
        if(window.scrollY > 8) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
      });
      syncNavH();
    };
    window.addEventListener('scroll', update, {passive:true});
    update();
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
  [].forEach.call(document.querySelectorAll('.tex, .pcta, .pil__shot'), function(el){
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
  var SCROLL = '.sec > h2, .sec > .lede, .elg__hd, .ch__copy, .ch > .tex, .rl__copy, .rl__f, .tool, .rc, .pq__copy, .pq__img, .faqwrap > h2, .faq__item, .wkint, .elg__c, .ipanel > .lede, .pcta > *, .tsw > h2, .tsi, .tmw > h2, .tm, .dmo, .elgl__hd, .elgl__c, .ev, .ip, .oh';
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
/* customer quotes: file tabs (gliding open tab, pane fade, background crossfade, arrow keys), as on /what-is-elg */
(function(){
  var fx=document.querySelector('.fx'); if(!fx)return;
  var tabs=[].slice.call(fx.querySelectorAll('.fx__tab')), panes=[].slice.call(fx.querySelectorAll('.fx__pane')), bgs=[].slice.call(fx.querySelectorAll('.fx__bg')), pill=fx.querySelector('.fx__pill');
  function place(t,instant){ if(instant){pill.style.transition='none';} pill.style.width=t.offsetWidth+'px'; pill.style.transform='translateX('+t.offsetLeft+'px)'; if(instant){pill.offsetWidth;pill.style.transition='';} }
  function go(k,focus){
    tabs.forEach(function(t,i){var on=i===k;t.classList.toggle('is-on',on);t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;});
    panes.forEach(function(p,i){var on=i===k;p.classList.toggle('is-on',on);if(on){p.removeAttribute('aria-hidden');}else{p.setAttribute('aria-hidden','true');}});
    bgs.forEach(function(b,i){b.classList.toggle('is-on',i===k);}); place(tabs[k],false); if(focus){tabs[k].focus();}
  }
  tabs.forEach(function(t,i){ t.addEventListener('click',function(){go(i,false);});
    t.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go((i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length,true);} }); });
  place(tabs[0],true);
  window.addEventListener('resize',function(){place(fx.querySelector('.fx__tab.is-on'),true);});
  window.addEventListener('load',function(){place(fx.querySelector('.fx__tab.is-on'),true);});
  if(document.fonts&&document.fonts.ready){document.fonts.ready.then(function(){place(fx.querySelector('.fx__tab.is-on'),true);});}
})();
;
/* story reels (Nov 2): per-card timing for the stage (the small-screen copies show end states) */
(function(){
  var st=document.getElementById('stage'); if(!st) return;
  /* step 2: fill order for the matrix cells */
  [].forEach.call(st.querySelectorAll('.rx-mx .rx-cell'),function(c,i){ c.style.setProperty('--ci',i); });
  /* step 4: row height for the re-sort */
  function rh(){ [].forEach.call(st.querySelectorAll('.dn-rows'),function(r){ var f=r.querySelector('.dn-row'); if(f&&f.offsetHeight) r.style.setProperty('--rh',f.offsetHeight+'px'); }); }
  rh(); addEventListener('resize',rh); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(rh);
  /* step 5: the question types word by word, then each tool call, then the answer streams */
  var cl=st.querySelector('.cl'); if(!cl) return;
  function words(el,t0,per){ var n=0; [].slice.call(el.childNodes).forEach(function(node){
      if(node.nodeType===3){ var f=document.createDocumentFragment(); node.textContent.split(/(\s+)/).forEach(function(w){ if(!w) return; if(/^\s+$/.test(w)){ f.appendChild(document.createTextNode(w)); return; } var sp=document.createElement('span'); sp.className='tw'; sp.textContent=w; sp.style.setProperty('--d',(t0+n*per).toFixed(2)+'s'); n++; f.appendChild(sp); }); el.replaceChild(f,node); }
      else if(node.nodeType===1){ node.classList.add('tw'); node.style.setProperty('--d',(t0+n*per).toFixed(2)+'s'); n++; } });
    return t0+n*per; }
  var t=words(cl.querySelector(':scope > .cl__me'),.35,.06)+.35;
  [].forEach.call(cl.querySelectorAll(':scope > .cl__tools > span'),function(sp){ sp.style.setProperty('--d',t.toFixed(2)+'s'); t+=.5; });
  t=words(cl.querySelector(':scope > .cl__a'),t+.1,.025)+.2;
  var acts=cl.querySelector(':scope > .cl__acts'); if(acts) acts.style.setProperty('--d',t.toFixed(2)+'s');
})();
;
/* home motion (homemotion.py): weight, beams, material, scroll */
(function(){
  var root = document.documentElement; if(!root.classList.contains('mo') || !('IntersectionObserver' in window)){ root.classList.remove('mo'); return; }
  function $(s, c){ return [].slice.call((c || document).querySelectorAll(s)); }
  function clamp(v){ return v < 0 ? 0 : v > 1 ? 1 : v; }
  var hero = document.querySelector('.xh-hero'), main = document.querySelector('main'), foot = document.querySelector('.foot');
  var noteBody = document.getElementById('noteBody'), daysEl = document.getElementById('days'), texs = document.querySelector('.texs');

  /* panels that open like a window */
  $('#week .stage, .fx, #mcp, .day .dv').forEach(function(el){ el.classList.add('uv'); });
  $('.xh-cta').forEach(function(el){ el.classList.add('sv'); });

  /* proof: column and child order drive the stagger; figures get a mask */
  $('.hp__row').forEach(function(row){ [].forEach.call(row.children, function(cell, c){ cell.style.setProperty('--c', c); [].forEach.call(cell.children, function(ch, k){ ch.style.setProperty('--k', k); }); }); });
  $('.hp__big, .hp__n').forEach(function(b){ b.innerHTML = '<span class="nm"><span>' + b.innerHTML + '</span></span>'; });

  /* logo wall: slots arrive left to right */
  $('#logoCycler .logos__row').forEach(function(r, ri){ $('.brand', r).forEach(function(b, i){ b.style.setProperty('--ld', (ri * .12 + i * .06).toFixed(2) + 's'); }); });

  /* integrations: three lines each way, Crossbeam first, then the tools clockwise around it */
  var tiles = document.querySelector('.tiles');
  if(tiles){
    [1, 2, 3].forEach(function(n){ ['h', 'v'].forEach(function(d){ var l = document.createElement('i'); l.className = 'tl tl--' + d; l.style.setProperty('--n', n); l.setAttribute('aria-hidden', 'true'); tiles.appendChild(l); }); });
    var ring = [0, 1, 2, 3, 5, 7, 11, 10, 9, 8, 6, 4], outer = $('.tile:not(.tile--cb)', tiles), cb = tiles.querySelector('.tile--cb');
    if(cb) cb.style.setProperty('--td', '.7s');
    outer.forEach(function(t, i){ var k = ring.indexOf(i); t.style.setProperty('--td', (1 + (k < 0 ? i : k) * .055).toFixed(2) + 's'); });
  }

  /* story index */
  var rail = null, ticks = [], dayEls = daysEl ? $('.day', daysEl) : [];
  if(daysEl && dayEls.length){
    rail = document.createElement('div'); rail.className = 'wk-rail'; rail.setAttribute('aria-hidden', 'true');
    rail.innerHTML = '<div>' + dayEls.map(function(){ return '<i></i>'; }).join('') + '</div>';
    daysEl.insertBefore(rail, daysEl.firstChild); ticks = $('i', rail);
  }

  /* one observer: add .is-in once, then drop the window clip when it has opened */
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){
    if(!e.isIntersecting) return; var el = e.target; io.unobserve(el); el.classList.add('is-in');
    if(el.classList.contains('uv')) setTimeout(function(){ el.classList.add('uv-done'); }, 1900);
  }); }, { rootMargin: '0px 0px -10% 0px', threshold: .1 });
  $('.uv, .sv, .hp__clip, .mcp__pts, .xh-trust, .tiles, .mx, #logoCycler').forEach(function(el){ io.observe(el); });

  /* living grain only while its panel is on screen */
  var gio = new IntersectionObserver(function(es){ es.forEach(function(e){ e.target.classList.toggle('gr-on', e.isIntersecting); }); });
  $('.xh-hero.mat, .xh-cta.mat').forEach(function(el){ gio.observe(el); });

  /* the footer reveal needs a footer that fits the screen */
  function fit(){
    var on = !!(foot && main) && innerWidth >= 768 && foot.offsetHeight < innerHeight * .9;
    root.classList.toggle('mo-foot', on); if(!on && foot) foot.style.removeProperty('--fp');
    if(rail) rail.style.top = Math.round(innerHeight / 2) + 'px';
  }
  if(foot) foot.addEventListener('focusin', function(){ if(root.classList.contains('mo-foot') && main.getBoundingClientRect().bottom > innerHeight - foot.offsetHeight + 16) window.scrollTo(0, document.documentElement.scrollHeight); });

  /* scroll-tied values */
  var rws = noteBody ? $('.rw', noteBody) : [], lastO = [], lastHp = -1, lastOn = -2, lastWp = -1, lastFp = -1, tick = false;
  function frame(){
    tick = false; var vh = innerHeight, y = window.pageYOffset || 0;
    if(hero){ var hp = clamp(y / (hero.offsetHeight || 1)); if(hp !== lastHp){ lastHp = hp; hero.style.setProperty('--hp', hp.toFixed(4)); } }
    if(rws.length){
      var r = noteBody.getBoundingClientRect();
      if(r.bottom > -vh && r.top < vh * 2){
        var lit = clamp((vh * .8 - r.top) / (r.height + vh * .3)) * (rws.length + 8);
        for(var i = 0; i < rws.length; i++){ var o = (.16 + .84 * clamp((lit - i) / 8)).toFixed(2); if(o !== lastO[i]){ lastO[i] = o; rws[i].style.setProperty('--o', o); } }
      }
    }
    if(daysEl && rail){
      var wk = daysEl.getBoundingClientRect(), wp = clamp((vh * .5 - wk.top) / (wk.height || 1));
      if(texs && Math.abs(wp - lastWp) > .0005){ lastWp = wp; texs.style.setProperty('--wp', wp.toFixed(4)); }
      var on = -1; for(var d = 0; d < dayEls.length; d++){ if(dayEls[d].classList.contains('on')){ on = d; break; } }
      if(on !== lastOn){ lastOn = on; rail.classList.toggle('is-on', on >= 0); ticks.forEach(function(t, k){ t.classList.toggle('on', k === on); t.classList.toggle('past', on >= 0 && k < on); }); }
    }
    if(root.classList.contains('mo-foot')){ var fp = clamp((vh - main.getBoundingClientRect().bottom + 12) / ((foot.offsetHeight - 12) || 1)); if(Math.abs(fp - lastFp) > .001){ lastFp = fp; foot.style.setProperty('--fp', fp.toFixed(3)); } }
  }
  function req(){ if(!tick){ tick = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', function(){ fit(); req(); });
  addEventListener('load', function(){ fit(); req(); });
  fit(); frame(); setTimeout(req, 120);   /* the story's own script marks the open step a frame later */

  /* the fabric leans a few pixels away from the pointer, with weight */
  if(window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches){
    var mats = $('.xh-hero.para, .xh-cta.para'), tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    function lean(){
      cx += (tx - cx) * .06; cy += (ty - cy) * .06;
      mats.forEach(function(el){ el.style.setProperty('--mx', cx.toFixed(2) + 'px'); el.style.setProperty('--my', cy.toFixed(2) + 'px'); });
      raf = (Math.abs(tx - cx) > .05 || Math.abs(ty - cy) > .05) ? requestAnimationFrame(lean) : 0;
    }
    addEventListener('pointermove', function(e){ tx = (e.clientX / innerWidth - .5) * -16; ty = (e.clientY / innerHeight - .5) * -10; if(!raf) raf = requestAnimationFrame(lean); }, { passive: true });
  }
})();
;
/* footer: how far the panel has risen over the pinned CTA, 0 to 1 */
(function(){
  var foot = document.querySelector('.foot--dl'), wrap = foot && foot.querySelector(':scope > .frame'); if(!wrap || !document.documentElement.classList.contains('mo')) return;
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
