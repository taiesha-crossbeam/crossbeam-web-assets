/* wfpage: built from redesign/site/event-rsvp-26.html */
/* wfrsvp: fill the template from the CMS-bound data block (runs before the load-in) */
(function(){
  var D = document.querySelector('[data-rs26="data"]'), root = document.documentElement;
  function done(){ root.classList.add('rs26-ready'); }
  if(!D){ done(); return; }
  var TZ = 'America/Chicago';   /* the Webflow site's time zone, which CMS dates are entered in */
  function $(s, el){ return (el || document).querySelector(s); }
  function slot(k){ return $('[data-rs="' + k + '"]'); }
  function esc(s){ var d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; }
  function nw(h){ return h.replace(/\s+([^\s<>]+)\s*$/, '&nbsp;$1'); }
  var f = $('[data-k="f"]', D), g = function(k){ return (f.getAttribute('data-' + k) || '').trim(); };
  var name = g('name'), status = /past/i.test(g('status')) ? 'past' : 'upcoming', form = g('form');
  /* a CMS date may arrive as an ISO timestamp or already formatted; show it as a weekday date in the site time zone */
  function day(s){
    if(!s) return '';
    var iso = /\d{4}-\d{2}-\d{2}T/.test(s), d = new Date(s); if(isNaN(d)) return esc(s);
    var o = {weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'}; if(iso) o.timeZone = TZ;
    return d.toLocaleDateString('en-US', o);
  }
  function ymd(s){
    var d = new Date(s); if(!s || isNaN(d)) return '';
    if(!/\d{4}-\d{2}-\d{2}T/.test(s)) return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    return d.toISOString();
  }
  var hero = slot('hero'); hero.setAttribute('data-status', status);
  var bg = $('[data-k="bg"]', D), bgsrc = bg && bg.getAttribute('src');
  if(bgsrc) slot('bg').src = bgsrc; else slot('bg').hidden = true;
  var host = g('host'); if(host) slot('host').innerHTML = nw(esc(host)); else slot('host').hidden = true;
  slot('name').innerHTML = nw(esc(name));
  var sum = $('[data-k="sum"]', D), dst = slot('sum');
  if(sum) [].slice.call(sum.children).forEach(function(n){ if((n.textContent || '').replace(/[\s​-‍ ]/g, '')) dst.appendChild(n); });
  [].forEach.call(dst.querySelectorAll('p'), function(p){ p.innerHTML = nw(p.innerHTML.trim()); });
  /* Date, Time, Where */
  var addr = g('address').split(/\n|<br\s*\/?>/i).map(function(l){ return esc(l.trim()); }).filter(Boolean).join('<br>');
  var rows = [];
  if(g('start')) rows.push(['Date', nw(day(g('start')))]);
  if(g('time')) rows.push(['Time', nw(esc(g('time')))]);
  if(g('venue') || addr) rows.push(['Where', esc(g('venue')) + (addr ? '<span>' + addr + '</span>' : '')
    + (g('dir') ? '<a href="' + esc(g('dir')) + '" target="_blank" rel="noopener">Get directions<i aria-hidden="true">&#8599;</i></a>' : '')]);
  slot('facts').innerHTML = rows.map(function(r){ return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('');
  /* thank-you buttons */
  if(g('cal')) slot('cal').href = g('cal'); else slot('cal').hidden = true;
  if(g('dir')) slot('dir').href = g('dir'); else slot('dir').hidden = true;
  /* the RSVP form: upcoming events only */
  if(status === 'upcoming' && form){
    var s = document.createElement('script'); s.src = 'https://js.hsforms.net/forms/embed/v2.js'; s.charset = 'utf-8';
    s.onload = function(){
      window.hbspt.forms.create({portalId: '4716094', formId: form, region: 'na1', target: '#hsRsvpForm', css: '',
        onFormReady: function(fm){
          fm = fm && fm.jquery ? fm[0] : (fm && fm.querySelector ? fm : $('#hsRsvpForm form')); if(!fm) return;
          var L = {firstname: 'First name', lastname: 'Last name', email: 'Email', company: 'Company name', jobtitle: 'Job title'};
          Object.keys(L).forEach(function(n){ var i = fm.querySelector('[name="' + n + '"]'); if(!i) return;
            var l = fm.querySelector('label[for="' + i.id + '"] span'); if(l) l.textContent = L[n]; });
        },
        onFormSubmitted: function(){
          var a = $('#stepForm'), b = $('#stepDone');
          a.classList.remove('is-on'); a.setAttribute('aria-hidden', 'true');
          b.classList.add('is-on'); b.setAttribute('aria-hidden', 'false');
        }});
    };
    document.head.appendChild(s);
  }
  /* Event schema, per item */
  var url = 'https://www.crossbeam.com/event-rsvp/' + g('slug'), ev = {'@context': 'https://schema.org', '@type': 'Event', name: name,
    description: (sum ? '' : '') + [].map.call(dst.querySelectorAll('p'), function(p){ return p.textContent.replace(/ /g, ' ').trim(); }).join(' '),
    url: url, eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', eventStatus: 'https://schema.org/EventScheduled',
    location: {'@type': 'Place', name: g('venue'), address: g('address').replace(/\s*\n\s*/g, ', ')},
    organizer: {'@type': 'Organization', name: 'Crossbeam', url: 'https://www.crossbeam.com'}};
  if(ymd(g('start'))) ev.startDate = ymd(g('start'));
  if(ymd(g('end'))) ev.endDate = ymd(g('end'));
  if(bgsrc) ev.image = bgsrc;
  var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.textContent = JSON.stringify(ev); document.head.appendChild(sc);
  done();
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
