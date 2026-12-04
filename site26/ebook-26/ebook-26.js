/* wfpage: built from redesign/site/ebook-26.html */
/* wfebook: fill the template from the CMS-bound data block (runs before the load-in) */
(function(){
  var D = document.querySelector('[data-eb26="data"]'), root = document.documentElement;
  function done(){ root.classList.add('eb26-ready'); }
  if(!D){ done(); return; }
  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  function $(s, el){ return (el || document).querySelector(s); }
  function $$(s, el){ return [].slice.call((el || document).querySelectorAll(s)); }
  function slot(k){ return $('[data-eb="' + k + '"]'); }
  function esc(s){ var d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; }
  function nw(h){ return h.replace(/\s+([^\s<>]+)\s*$/, '&nbsp;$1'); }
  function empty(rt){ return !rt || !(rt.textContent || '').replace(/[\s​-‍ ]/g, ''); }
  function month(s){ var d = new Date(s); return isNaN(d) ? '' : MONTHS[d.getUTCMonth()] + '&nbsp;' + d.getUTCFullYear(); }
  var f = $('[data-k="f"]', D), g = function(k){ return (f.getAttribute('data-' + k) || '').trim(); };
  var slug = g('slug'), name = g('name'), form = g('form'), camp = g('campaign'), url = g('url');
  var kind = /playbook/i.test(name) ? 'playbook' : /guide/i.test(name) ? 'guide' : 'ebook';

  /* hero */
  slot('name').innerHTML = nw(esc(name));
  var ex = $('[data-k="ex"]', D), p = ex && $$('p', ex).filter(function(x){ return !empty(x); })[0];
  slot('lede').innerHTML = p ? nw(p.innerHTML.trim()) : '';
  /* form card: the item's own HubSpot form, or a link out when it has none */
  if(form){
    var s = document.createElement('script'); s.src = 'https://js.hsforms.net/forms/embed/v2.js'; s.charset = 'utf-8';
    s.onload = function(){
      var o = {portalId: '4716094', formId: form, region: 'na1', target: '#hsEbForm', css: '', onFormReady: function(fm){
        fm = fm && fm.jquery ? fm[0] : (fm && fm.querySelector ? fm : $('#hsEbForm form')); if(!fm) return;
        var L = {firstname: 'First name', lastname: 'Last name', email: 'Work email', company: 'Company name', jobtitle: 'Job title'};
        Object.keys(L).forEach(function(n){ var i = fm.querySelector('[name="' + n + '"]'); if(!i) return;
          var l = fm.querySelector('label[for="' + i.id + '"] span'); if(l) l.textContent = L[n]; if(n === 'email') i.placeholder = 'name@company.com'; });
      }};
      if(camp) o.sfdcCampaignId = camp;
      window.hbspt.forms.create(o);
    };
    document.head.appendChild(s);
  } else {
    slot('formstep').hidden = true; slot('read').hidden = false;
    var rl = slot('readlink'); if(url) rl.href = url; else rl.hidden = true;
  }
  /* overview: the statement (a blockquote in Overview), the cover, the heading and body */
  var ov = $('[data-k="ov"]', D), bq = ov && $('blockquote', ov);
  if(bq && !empty(bq)){ slot('stmt').innerHTML = nw(bq.innerHTML.trim()); bq.parentNode.removeChild(bq); } else slot('stmt').hidden = true;
  slot('ovh').innerHTML = nw(esc(g('ovh') || 'About this ' + kind));
  var body = !empty(ov) ? ov : ex, dst = slot('ov');
  if(body) $$(':scope > *', body).forEach(function(n){ if(!empty(n) || n.querySelector('img')) dst.appendChild(n); });
  var cv = $('[data-k="cover"]', D), img = slot('cover');
  if(cv && cv.getAttribute('src') && !/placeholder/.test(cv.getAttribute('src'))){ img.src = cv.getAttribute('src'); img.alt = name; } else img.parentNode.hidden = true;
  /* what's inside */
  var ins = $('[data-k="in"]', D), items = ins ? $$('li', ins) : [];
  if(items.length){
    var lp = $$('p', ins).filter(function(x){ return !empty(x); })[0];
    if(lp) slot('inlede').innerHTML = nw(lp.innerHTML.trim()); else slot('inlede').hidden = true;
    slot('chs').innerHTML = items.map(function(li, i){ return '<li class="ch"><span class="ch__n">' + (i < 9 ? '0' : '') + (i + 1) + '</span><b>' + nw(li.innerHTML.trim()) + '</b></li>'; }).join('');
    slot('inbtn').innerHTML = form ? 'Download the&nbsp;' + kind : 'Read the&nbsp;' + kind;
    if(!form && url) slot('inbtn').href = url;
  } else slot('ins').hidden = true;
  /* more ebooks: the newest current ebooks (crossbeam.com/ebook pages), this one left out */
  function t(m){ var d = new Date(m.getAttribute('data-date') || ''); return isNaN(d) ? 0 : d.getTime(); }
  var more = $$('[data-k="more"]', D).sort(function(a, b){ return t(b) - t(a); }).filter(function(m){ return m.getAttribute('data-slug') !== slug && /crossbeam\.com\/ebook\//.test(m.getAttribute('data-url') || ''); }).slice(0, 3);
  slot('more').innerHTML = more.map(function(m){
    var im = m.parentNode.querySelector('[data-k="morecover"]'), src = im && im.getAttribute('src');
    return '<a class="eb" href="' + m.getAttribute('data-url') + '"><span class="cover">' + (src ? '<img src="' + src + '" alt="" loading="lazy">' : '') + '</span>'
      + '<span class="eb__tx"><span class="date">' + month(m.getAttribute('data-date')) + '</span><b>' + nw(esc(m.getAttribute('data-name'))) + '</b></span></a>';
  }).join('');
  slot('moresec').hidden = !more.length;
  /* schema: WebPage + breadcrumb, per item */
  var u = 'https://www.crossbeam.com/ebooks/' + slug, desc = (document.querySelector('meta[name="description"]') || {}).content || '';
  var ld = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'Organization', name: 'Crossbeam', url: 'https://www.crossbeam.com', '@id': 'https://www.crossbeam.com/#organization'},
    {'@type': 'WebSite', '@id': 'https://www.crossbeam.com/#website', name: 'Crossbeam', url: 'https://www.crossbeam.com', publisher: {'@id': 'https://www.crossbeam.com/#organization'}},
    {'@type': 'WebPage', '@id': u + '#webpage', url: u, name: document.title, inLanguage: 'en', description: desc,
      isPartOf: {'@id': 'https://www.crossbeam.com/#website'}, about: {'@id': 'https://www.crossbeam.com/#organization'}, breadcrumb: {'@id': u + '#breadcrumb'}},
    {'@type': 'BreadcrumbList', '@id': u + '#breadcrumb', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.crossbeam.com/'},
      {'@type': 'ListItem', position: 2, name: 'Resources', item: 'https://www.crossbeam.com/resources'},
      {'@type': 'ListItem', position: 3, name: 'Ebooks', item: 'https://www.crossbeam.com/resources/ebooks'},
      {'@type': 'ListItem', position: 4, name: name, item: u}]}]};
  var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.textContent = JSON.stringify(ld); document.head.appendChild(sc);
  /* Download links scroll back to the form */
  $$('a[href="#get"]').forEach(function(l){ l.addEventListener('click', function(ev){ if(!form) return; ev.preventDefault();
    $('#get').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center'}); }); });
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
