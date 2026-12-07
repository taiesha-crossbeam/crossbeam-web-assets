/* wfpage: built from redesign/site/legal-26.html */
/* wflegal: build the document from the CMS-bound data block (runs before the contents and the load-in) */
(function(){
  var D = document.querySelector('[data-lg26="data"]'), root = document.documentElement;
  function done(){ root.classList.add('lg26-ready'); }
  if(!D){ done(); return; }
  var GROUPS = [{"id":"terms","title":"agreements and terms","cat":"Agreements and Terms","slugs":["billing-and-payment-terms","crossbeam-bigquery-terms-and-privacy-notice","developer-terms","crossbeam-event-sponsorship-terms","features-descriptions","modern-slavery-statement","crossbeam-terms-for-events","terms","crossbeam-user-group-terms"]},{"id":"policies","title":"policies","cat":"Policies","slugs":["acceptable-use","crossbeam-event-code-of-conduct","security-policy","sla","support-policy","responsible-disclosure"]},{"id":"privacy","title":"privacy","cat":"Privacy","slugs":["crossbeam-privacy-policy","subprocessors","dpa","privacy-statement-for-applicants","crossbeam-cookie-notice"]}], UNLISTED = ['23-06-07', '2022-11-29', 'terms-of-service-2021-02-02', 'sfdc-access-tokens-root-cause-and-remediation'];
  function $(s, el){ return (el || document).querySelector(s); }
  function slot(k){ return $('[data-lg="' + k + '"]'); }
  function esc(s){ var d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; }
  /* no-break space before the last word, from three words up (two-word titles stay as they are, like tidy()) */
  function nw(h){ return h.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length < 3 ? h : h.replace(/\s+([^\s<>]+)\s*$/, '&nbsp;$1'); }
  var f = $('[data-k="f"]', D), g = function(k){ return (f.getAttribute('data-' + k) || '').trim(); };
  var slug = g('slug'), name = g('name');

  /* header */
  slot('name').innerHTML = nw(esc(name));
  var intro = $('[data-k="intro"]', D), lede = slot('intro'), ih = [];
  if(intro) [].forEach.call(intro.querySelectorAll('p'), function(p){
    [].forEach.call(p.querySelectorAll('a'), function(a){ if(/^\/|crossbeam\.com/.test(a.getAttribute('href') || '')){ a.removeAttribute('target'); } else { a.target = '_blank'; a.rel = 'noopener'; } a.removeAttribute('id'); });
    p.removeAttribute('id'); if((p.textContent || '').replace(/[\s\u200b-\u200d]/g, '')) ih.push(p.innerHTML.trim());
  });
  if(ih.length) lede.innerHTML = nw(ih.join(' ')); else lede.parentNode.removeChild(lede);
  var dt = g('date'), date = slot('date');
  if(dt){
    var d = new Date(dt);
    if(/^\d{4}-\d{2}-\d{2}T/.test(dt) && !isNaN(d)) dt = d.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC'});
    date.innerHTML = 'Last modified ' + nw(esc(dt));
  } else date.parentNode.removeChild(date);

  /* the document: buildlegal.build_doc, in the browser */
  var src = $('[data-k="body"]', D), art = slot('doc');
  var raw = src ? src.innerHTML : '';
  var KEEP = {}, ATTRS = {a: ['href'], ol: ['start'], td: ['colspan', 'rowspan'], th: ['colspan', 'rowspan']}, badge = null;
  'p h1 h2 h3 h4 h5 h6 ol ul li strong b em i u a br table thead tbody tr th td sup sub blockquote'.split(' ').forEach(function(t){ KEEP[t] = 1; });
  function tag(n){ return n && n.nodeType === 1 ? n.tagName.toLowerCase() : ''; }
  function is(n, t){ return tag(n) === t; }
  function plain(n){ return (n.textContent || '').replace(/\u200d/g, '').replace(/\s+/g, ' ').trim(); }
  function blank(n){ return n.nodeType === 3 && !n.nodeValue.replace(/\u200d/g, '').trim(); }
  function els(n, t){ return [].filter.call(n.childNodes, function(c){ return c.nodeType === 1 && (!t || is(c, t)); }); }
  function clean(n){
    [].slice.call(n.childNodes).forEach(function(c){
      if(c.nodeType === 3) return;
      if(c.nodeType !== 1){ n.removeChild(c); return; }
      var t = tag(c);
      if(t === 'style' || t === 'script' || t === 'noscript'){ n.removeChild(c); return; }
      if(t === 'figure' && /termscout/i.test(c.innerHTML)){   /* the certified-contract banner moves to the contents column */
        var a = c.querySelector('a[href]'), im = c.querySelector('img');
        if(a && im) badge = {href: a.getAttribute('href'), src: im.getAttribute('src')};
        n.removeChild(c); return;
      }
      clean(c);
      if(!KEEP[t]){ while(c.firstChild) n.insertBefore(c.firstChild, c); n.removeChild(c); return; }
      var keep = ATTRS[t] || [];
      [].slice.call(c.attributes).forEach(function(a){ if(keep.indexOf(a.name) < 0) c.removeAttribute(a.name); });
      if(t === 'a'){ var h = c.getAttribute('href') || ''; if(/^https?:/.test(h) && !/crossbeam\.com/.test(h)){ c.target = '_blank'; c.rel = 'noopener'; } }
      if(t === 'p' && !plain(c) && !els(c).some(function(k){ return !is(k, 'br'); })) n.removeChild(c);
    });
  }
  if(src){ while(src.firstChild) art.appendChild(src.firstChild); }
  clean(art);
  /* one numbered list split in two (Developer Terms): put the loose paragraph and sub-clauses back under the last section */
  var top = [].slice.call(art.childNodes);
  for(var i = 0; i < top.length; i++){
    var a = top[i]; if(!is(a, 'ol')) continue;
    var j = i + 1, between = [];
    while(j < top.length && (blank(top[j]) || (is(top[j], 'p') && between.length < 3))){ if(top[j].nodeType === 1) between.push(top[j]); j++; }
    var b = top[j];
    if(is(b, 'ol') && !b.getAttribute('start')){
      var lis = els(a, 'li'), last = lis[lis.length - 1], sub = last ? els(last, 'ol').pop() : null, lead = [];
      for(var k = 0; k < b.childNodes.length; k++){
        var x = b.childNodes[k]; if(x.nodeType !== 1) continue;
        if(is(x, 'li') && ![].slice.call(x.childNodes, 0, 3).some(function(y){ return is(y, 'strong') || is(y, 'b'); })) lead.push(x); else break;
      }
      if(sub && lead.length){
        var cont = document.createElement('ol'); cont.setAttribute('start', els(sub, 'li').length + 1);
        lead.forEach(function(x){ cont.appendChild(x); });
        between.forEach(function(x){ last.appendChild(x); }); last.appendChild(cont);
        b.setAttribute('start', lis.length + 1);
        top = [].slice.call(art.childNodes); i = top.indexOf(a);
      }
    }
  }
  /* all-caps bold paragraphs are section headings (Privacy Policy, DPA annexes) */
  var caps = els(art, 'p').filter(function(c){
    var el = [].filter.call(c.childNodes, function(k){ return !blank(k) && !is(k, 'br'); }), t = plain(c);
    return el.length === 1 && (is(el[0], 'strong') || is(el[0], 'b')) && t.length <= 90
      && ((/[A-Z]/.test(t) && t === t.toUpperCase()) || /^(\d+\.|Annex\b)/.test(t));
  });
  var annex = caps.some(function(c){ return /^ANNEX/.test(plain(c)); });
  function retag(n, t){ var e = document.createElement(t); [].forEach.call(n.attributes, function(a){ e.setAttribute(a.name, a.value); }); while(n.firstChild) e.appendChild(n.firstChild); n.parentNode.replaceChild(e, n); return e; }
  caps.forEach(function(c){
    var s = els(c).filter(function(k){ return is(k, 'strong') || is(k, 'b'); })[0], e = document.createElement(!annex || /^ANNEX/.test(plain(c)) ? 'h2' : 'h3');
    while(s.firstChild) e.appendChild(s.firstChild); art.replaceChild(e, c);
  });
  /* heading levels: whatever the doc used maps onto h2, h3, h4 in order */
  var hs = [].slice.call(art.querySelectorAll('h1,h2,h3,h4,h5,h6')), lv = [];
  hs.forEach(function(h){ var l = +h.tagName[1]; if(lv.indexOf(l) < 0) lv.push(l); }); lv.sort();
  hs.forEach(function(h){ var t = 'h' + Math.min(2 + lv.indexOf(+h.tagName[1]), 4); if(tag(h) !== t) retag(h, t); });
  [].forEach.call(art.querySelectorAll('ol'), function(o){
    var s = o.getAttribute('start'); [].slice.call(o.attributes).forEach(function(a){ o.removeAttribute(a.name); });
    if(/^\d+$/.test(s || '')) o.setAttribute('style', 'counter-reset:item ' + (+s - 1));
  });
  /* contents: the h2s and the numbered top-level sections, in document order */
  var CAPS = ['I', 'II', 'III', 'IV', 'EU', 'UK', 'US', 'SCCS', 'SCCs', 'CCPA', 'GDPR', 'TLS', 'AES', 'SFDC', 'SLA', 'DPA'];
  function label(t){
    if(/[a-z]/.test(t) || t.split(/\s+/).length < 2) return t;
    var w = t.split(/\s+/).map(function(x){ return CAPS.indexOf(x) >= 0 ? x : x.toLowerCase(); }), done1 = false;
    w = w.map(function(x){ if(done1 || CAPS.indexOf(x) >= 0 || !/[a-z]/.test(x)) return x; done1 = true; return x.replace(/[a-z]/, function(m){ return m.toUpperCase(); }); });
    return w.join(' ');
  }
  var used = {}, toc = [];
  function anchor(t){
    var a = t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 's', b = a, n = 2;
    while(used[a]){ a = b + '-' + n; n++; } used[a] = 1; return a;
  }
  var h2s = els(art, 'h2').map(plain);
  var headsOnly = h2s.length >= 3 && h2s.filter(function(t){ return /^\d/.test(t); }).length * 2 > h2s.length;
  els(art).forEach(function(c){
    if(is(c, 'h2')){ var t = plain(c); c.id = anchor(t); toc.push([c.id, label(t.replace(/\.+$/, '').trim())]); }
    else if(is(c, 'ol') && !headsOnly){
      var m = /item (\d+)/.exec(c.getAttribute('style') || ''), k = m ? +m[1] : 0;
      els(c, 'li').forEach(function(li){
        k++;
        var first = [].filter.call(li.childNodes, function(x){ return !blank(x); })[0];
        if(!(is(first, 'strong') || is(first, 'b'))) return;
        var run = [], ks = [].slice.call(li.childNodes), k0 = ks.indexOf(first);
        for(var q = k0; q < ks.length; q++){
          if(is(ks[q], 'strong') || is(ks[q], 'b')) run.push(plain(ks[q])); else if(!blank(ks[q])) break;
        }
        var t = run.join(' ').replace(/[.: ]+$/, '').trim();
        if(t && t.length < 90){ li.id = anchor('s' + k + ' ' + t); toc.push([li.id, k + '. ' + label(t)]); }
      });
    }
  });
  var tx = raw.replace(/<[^>]+>/g, ' ');
  if((tx.match(/Section \d+\.[a-z]\b/g) || []).length > (tx.match(/Section \d+\.\d/g) || []).length) art.classList.add('doc--alpha');
  [].forEach.call(art.querySelectorAll('table'), function(t){ var w = document.createElement('div'); w.className = 'tbl'; t.parentNode.insertBefore(w, t); w.appendChild(t); });
  /* no-break space before the last word of each block, as tidy() does at build time */
  [].forEach.call(art.querySelectorAll('p,h2,h3,h4,li,td,th'), function(e){
    var n = e.lastChild; while(n && n.nodeType === 3 && !n.nodeValue.trim()) n = n.previousSibling;
    if(n && n.nodeType === 3) n.nodeValue = n.nodeValue.replace(/\s+(\S+)\s*$/, '\u00a0$1');
  });
  /* contents labels as tidy() spaces them: "1.&nbsp;Overview", "SLA and&nbsp;Support" (no-break before the last word from three words) */
  function tocLabel(t){
    var m = /^(\d+\.) (.*)$/.exec(t), num = m ? m[1] + '&nbsp;' : '', rest = m ? m[2] : t;
    return num + (rest.split(/\s+/).length >= 3 ? nw(esc(rest)) : esc(rest));
  }
  var lg = slot('lg'), nav = slot('toc');
  if(toc.length < 3){ nav.parentNode.removeChild(nav); lg.classList.add('lg--solo'); }
  else {
    $('ol', nav).innerHTML = toc.map(function(e){ return '<li><a href="#' + e[0] + '">' + tocLabel(e[1]) + '</a></li>'; }).join('');
    var bd = $('.badge', nav);
    if(badge){ bd.href = badge.href; $('img', bd).src = badge.src; } else bd.parentNode.removeChild(bd);
  }

  /* more in this group: the hub's groups; docs added later fall back to their CMS category */
  var docs = {}, order = [];
  [].forEach.call(D.querySelectorAll('[data-k="doc"]'), function(e){ var s = e.getAttribute('data-slug'); if(s && !docs[s]){ docs[s] = {name: e.getAttribute('data-name') || '', cat: e.getAttribute('data-cat') || ''}; order.push(s); } });
  function listed(s){ for(var i = 0; i < GROUPS.length; i++) if(GROUPS[i].slugs.indexOf(s) >= 0) return GROUPS[i]; return null; }
  var grp = listed(slug);
  if(!grp && UNLISTED.indexOf(slug) < 0) grp = GROUPS.filter(function(G){ return G.cat === g('cat'); })[0] || null;
  var more = slot('more');
  if(grp){
    var sibs = grp.slugs.slice();
    order.slice().sort(function(a, b){ return docs[a].name.localeCompare(docs[b].name); }).forEach(function(s){
      if(sibs.indexOf(s) < 0 && !listed(s) && UNLISTED.indexOf(s) < 0 && docs[s].cat === grp.cat) sibs.push(s);
    });
    sibs = sibs.filter(function(s){ return s !== slug && docs[s]; });
    if(sibs.length){
      $('h2', more).innerHTML = nw('More in ' + esc(grp.title));
      $('.rows', more).innerHTML = sibs.map(function(s){ return '<li><a class="row" href="/legal/' + s + '"><b>' + nw(esc(docs[s].name)) + '</b><i aria-hidden="true">&#8594;</i></a></li>'; }).join('');
    } else grp = null;
  }
  if(!grp) more.parentNode.removeChild(more);

  /* schema, per item */
  var url = 'https://www.crossbeam.com/legal/' + slug, md = $('meta[name="description"]');
  var ld = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'Organization', name: 'Crossbeam', url: 'https://www.crossbeam.com', '@id': 'https://www.crossbeam.com/#organization'},
    {'@type': 'WebSite', '@id': 'https://www.crossbeam.com/#website', name: 'Crossbeam', url: 'https://www.crossbeam.com', publisher: {'@id': 'https://www.crossbeam.com/#organization'}},
    {'@type': 'WebPage', name: document.title, inLanguage: 'en', isPartOf: {'@id': 'https://www.crossbeam.com/#website'}, about: {'@id': 'https://www.crossbeam.com/#organization'},
      '@id': url + '#webpage', url: url, breadcrumb: {'@id': url + '#breadcrumb'}},
    {'@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.crossbeam.com/'},
      {'@type': 'ListItem', position: 2, name: 'Legal', item: 'https://www.crossbeam.com/legal'},
      {'@type': 'ListItem', position: 3, name: name, item: url}]}]};
  if(md && md.content) ld['@graph'][2].description = md.content;
  var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.textContent = JSON.stringify(ld); document.head.appendChild(sc);
  done();
})();
;
/* open at the top unless a section was linked */
(function(){
  try{ if('scrollRestoration' in history) history.scrollRestoration = 'manual'; }catch(e){}
  function top(){ if(!location.hash){ document.documentElement.style.scrollBehavior = 'auto'; window.scrollTo(0, 0); document.documentElement.style.scrollBehavior = ''; } }
  top(); window.addEventListener('load', top); window.addEventListener('pageshow', top);
})();
;
/* contents: highlight the section in view; closed by default on phones and tablets */
(function(){
  var toc = document.querySelector('.toc'); if(!toc) return;
  var det = toc.querySelector('details');
  if(window.matchMedia && matchMedia('(max-width: 991px)').matches) det.removeAttribute('open');
  var links = [].slice.call(toc.querySelectorAll('a')), els = links.map(function(a){ return document.getElementById(a.getAttribute('href').slice(1)); });
  var cur = -1, tick = false;
  function on(){
    tick = false; var k = 0;
    els.forEach(function(e, i){ if(e && e.getBoundingClientRect().top <= 140) k = i; });
    if(k === cur) return; cur = k;
    links.forEach(function(a, i){ a.classList.toggle('on', i === k); });
    var a = links[k], box = toc.getBoundingClientRect(), r = a.getBoundingClientRect();
    if(getComputedStyle(toc).position !== 'static' && (r.top < box.top + 40 || r.bottom > box.bottom - 40)) toc.scrollTop += r.top - box.top - box.height / 3;
  }
  window.addEventListener('scroll', function(){ if(!tick){ tick = true; requestAnimationFrame(on); } }, {passive: true});
  links.forEach(function(a){ a.addEventListener('click', function(){ if(getComputedStyle(toc).position === 'static') det.removeAttribute('open'); }); });
  on();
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
  // h1 and h2 rise word by word from behind a mask (classes namespaced rv-*: product-updates has its own .wr rows), exactly as Home's headlines do (.rise: 70ms a word, .9s); Home's own .rise is left alone
  var st = document.createElement('style');
  st.textContent = '.rv-rise .rv-w{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .1em .14em;margin:0 -.1em -.14em}'
    + '.rv-rise .rv-w>span{display:inline-block;-webkit-transform:translateY(105%);transform:translateY(105%);-webkit-transition:-webkit-transform .9s cubic-bezier(.16,.8,.2,1);transition:transform .9s cubic-bezier(.16,.8,.2,1);transition-delay:calc(var(--i) * 70ms + var(--rvd,0s))}'
    + '.rv-rise.in .rv-w>span{-webkit-transform:none;transform:none}';
  document.head.appendChild(st);
  var first = document.querySelector('main > section, main > header');
  function app(el){ return el.closest('.ap, .st, .cur, svg, .rise, .vh, .sr-only, .doc'); }   // .vh: visually hidden headings for screen readers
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
