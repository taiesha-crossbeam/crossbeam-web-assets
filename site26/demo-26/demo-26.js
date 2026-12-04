/* wfpage: built from redesign/site/demo-26.html */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* logo wall: ported from crossbeam.com's #logo-cycler */
  (function(){
    var B = 'https://cdn.jsdelivr.net/gh/taiesha-crossbeam/crossbeam-web-assets@e5f11ec/site26/logos/customers/';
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
      setTimeout(function(){ setSlot(span, next); span.classList.remove('is-swapping'); }, 500);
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

  /* FAQ: one open at a time; the list reserves the tallest single-open height */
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


  /* form: the real HubSpot form; Chili Piper's router opens the scheduler when it submits */
  var hsBox = document.getElementById('hsDemoForm');
  var LABELS = {firstname: 'First name', lastname: 'Last name', email: 'Work email', company: 'Company name', jobtitle: 'Job title',
    anything_you_d_like_to_share_with_us_about_why_you_re_reaching_out: 'Is there anything specific you’d like us to focus on? <small>Optional</small>'};
  function load(src, cb){ var s = document.createElement('script'); s.src = src; s.charset = 'utf-8'; s.onload = cb; document.head.appendChild(s); }
  function dress(f){
    f = f && f.jquery ? f[0] : f; if(!f || !f.querySelector) f = hsBox.querySelector('form'); if(!f) return;
    Object.keys(LABELS).forEach(function(n){
      var inp = f.querySelector('[name="' + n + '"]'); if(!inp) return;
      var lab = f.querySelector('label[for="' + inp.id + '"] span'); if(lab) lab.innerHTML = LABELS[n];
      if(n === 'email') inp.placeholder = 'name@company.com';
    });
    /* the button keeps HubSpot's own "Submit", which the legal line above it refers to */
  }
  load('https://js.hsforms.net/forms/embed/v2.js', function(){
    window.hbspt.forms.create({portalId: '4716094', formId: 'b018ec3c-0f37-4d26-91a0-d56c5f6115e6', sfdcCampaignId: '7014W000001FsdkQAC', target: '#hsDemoForm', css: '', onFormReady: dress});
    load('https://crossbeam.chilipiper.com/concierge-js/cjs/concierge.js', function(){
      window.ChiliPiper.deploy('crossbeam', 'cb_demo_form_router', {formType: 'Hubspot', formIds: ['b018ec3c-0f37-4d26-91a0-d56c5f6115e6']});
    });
  });
  /* FAQ CTA: back up to the form, then put the cursor in the first empty field */
  document.getElementById('toForm').addEventListener('click', function(e){
    e.preventDefault();
    document.getElementById('book').scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'start'});
    var first = [].filter.call(hsBox.querySelectorAll('input.hs-input:not([type=hidden]):not([type=checkbox])'), function(inp){ return !inp.value.trim(); })[0];
    if(first) setTimeout(function(){ first.focus({preventScroll: true}); }, reduce ? 0 : 600);
  });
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
