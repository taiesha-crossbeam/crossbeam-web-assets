/* wfpage: built from redesign/site/playbook-26.html */
/* wfplaybook: fill the template from the CMS-bound data block (runs before the TOC and the load-in) */
(function(){
  var D = document.querySelector('[data-pb26="data"]'), root = document.documentElement;
  function done(){ root.classList.add('pb26-ready'); }
  if(!D){ done(); return; }
  var CBMARK = '<svg viewBox="0 35 121 122" aria-hidden="true"><path d="M46.9726 119.039H0V156.609H121.016V119.039H74.0432L60.4608 96.101L46.9726 119.039Z" fill="#F53251"/><path d="M0 35.593V73.1627H46.9726L60.4608 96.101L74.0432 73.1627H121.016V35.593H0Z" fill="#77D9E2"/></svg>';
  var FAB = {"build-a-shareable-joint-opportunity-plan-in-a-few-prompts":{"fab":"suede-brown","team":["partners"]},"get-an-ai-account-brief-with-ecosystem-context-in-minutes":{"fab":"glitter-green","team":["sales","partners","cs"]},"build-a-deck-for-your-partner-qbrs-in-glean":{"fab":"frost-amber","team":["sales","partners"]},"add-an-ecosystem-overview-to-your-gong-ai-account-brief":{"fab":"stone-mauve","team":["sales","partners","revops"]},"find-and-activate-the-right-partner-for-any-deal-using-crossbeam":{"fab":"fluid-navy","team":["sales","partners"]},"score-and-tier-a-target-account-list-using-crossbeam-data":{"fab":"ink-teal","team":["sales","revops"]}}, FABS = ['suede-brown', 'glitter-green', 'frost-amber', 'stone-mauve', 'fluid-navy', 'ink-teal'];
  var TOOLS = [['crossbeam', 'Crossbeam'], ['claude', 'Claude'], ['chat-gpt', 'ChatGPT'], ['glean', 'Glean'], ['gong', 'Gong'], ['salesforce', 'Salesforce'],
    ['hubspot', 'HubSpot'], ['clay', 'Clay'], ['salesloft', 'Salesloft'], ['outreach', 'Outreach'], ['any-ai-tool', 'any AI tool']];
  var MARK = {crossbeam: ['cb', 34], claude: ['https://cdn.jsdelivr.net/gh/taiesha-crossbeam/crossbeam-web-assets@6f59a74/site26/logos/integrations/claude.svg', 34], 'chat-gpt': ['https://cdn.jsdelivr.net/gh/taiesha-crossbeam/crossbeam-web-assets@6f59a74/site26/playbooks/openai-mark.svg', 32],
    gong: ['https://cdn.jsdelivr.net/gh/taiesha-crossbeam/crossbeam-web-assets@6f59a74/site26/logos/integrations/gong.svg', 30], glean: ['https://cdn.jsdelivr.net/gh/taiesha-crossbeam/crossbeam-web-assets@6f59a74/site26/logos/integrations/glean.svg', 30]};
  var TEAM = {'Sales': ['sales', 'Sales'], 'Partnerships': ['partners', 'Partnerships'], 'RevOps': ['revops', 'RevOps'], 'Customer Success': ['cs', 'Customer success'],
    'Marketing': ['marketing', 'Marketing'], 'Channel': ['channel', 'Channel'], 'Tech partner': ['tech', 'Tech partnerships']};
  var TEAML = {sales: 'Sales', partners: 'Partnerships', revops: 'RevOps', cs: 'Customer success'};
  var UC = {'Deal acceleration': ['Deal acceleration', 'https://www.crossbeam.com/use-cases/deal-acceleration'], 'Account Expansion': ['Retention &amp;&nbsp;expansion', 'https://www.crossbeam.com/use-cases/account-expansion'],
    'Account Intelligence': ['Account intelligence', ''], 'Lead Generation': ['Lead generation', 'https://www.crossbeam.com/use-cases/lead-generation'],
    'Enrichment': ['Data enrichment', 'https://www.crossbeam.com/use-cases/enrichment'], 'Ecosystem Building': ['Ecosystem building', 'https://www.crossbeam.com/use-cases/ecosystem-building']};
  function $(s, el){ return (el || document).querySelector(s); }
  function $$(s, el){ return [].slice.call((el || document).querySelectorAll(s)); }
  function slot(k){ return $('[data-pb="' + k + '"]'); }
  function esc(s){ var d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; }
  function nw(h){ return h.replace(/\s+([^\s<>]+)\s*$/, '&nbsp;$1'); }            /* no widows: join the last two words */
  function first(rt){ var p = rt && rt.querySelector('p'); return p ? p.innerHTML.trim() : (rt ? rt.innerHTML.trim() : ''); }
  function tools(el){ return TOOLS.filter(function(t){ return !!$('[data-tool="' + t[0] + '"]', el); }); }
  function serial(a, conj){ return a.length > 1 ? a.slice(0, -1).join(', ') + (a.length > 2 ? ',' : '') + ' ' + conj + ' ' + a[a.length - 1] : (a[0] || ''); }

  var f = $('[data-k="f"]', D), slug = f.getAttribute('data-slug') || '', name = f.getAttribute('data-name') || '', read = (f.getAttribute('data-read') || '').trim();
  /* hero */
  slot('name').innerHTML = nw(esc(name));
  slot('lede').innerHTML = nw(first($('[data-k="desc"]', D)));
  /* about this playbook */
  var tl = tools($('[data-k="tools"]', D)), rows = [];
  if(tl.length) rows.push(['Works with', nw(serial(tl.map(function(t){ return t[1]; }), 'or'))]);
  if(tl.some(function(t){ return t[0] === 'crossbeam'; })) rows.push(['Plan', 'Supernode or&nbsp;Enterprise']);
  if(read) rows.push(['Read time', esc(read) + '&nbsp;min']);
  slot('rows').innerHTML = rows.map(function(r){ return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('');
  /* teams and use cases in the design's fixed order (the index's filter order), not the CMS reference order */
  var TORD = ['Sales', 'Partnerships', 'RevOps', 'Customer Success', 'Marketing', 'Channel', 'Tech partner'];
  var UORD = ['Deal acceleration', 'Account Expansion', 'Account Intelligence', 'Lead Generation', 'Enrichment', 'Ecosystem Building'];
  function ord(list, o){ return list.slice().sort(function(a, b){ var i = o.indexOf(a), j = o.indexOf(b); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); }); }
  var teams = ord($$('[data-k="team"]', D).map(function(t){ return t.getAttribute('data-name'); }), TORD).map(function(n){ return TEAM[n] ? TEAM[n][1] : n; });
  slot('teams').innerHTML = teams.map(function(t){ return '<span>' + esc(t) + '</span>'; }).join('');
  slot('teamgrp').hidden = !teams.length;
  var ucs = ord($$('[data-k="uc"]', D).map(function(u){ return u.getAttribute('data-name'); }), UORD).map(function(n){ return UC[n]; }).filter(Boolean);
  slot('ucs').innerHTML = ucs.map(function(u){ return u[1] ? '<a href="' + u[1] + '">' + u[0] + '</a>' : '<span>' + u[0] + '</span>'; }).join('');
  slot('ucgrp').hidden = !ucs.length;
  /* the article: Main content's own children, as Webflow renders them */
  var body = $('[data-k="body"]', D), art = slot('body');
  if(body) while(body.firstChild) art.appendChild(body.firstChild);
  /* more playbooks: the index's cards */
  var rel = $$('[data-k="rel"]', D).slice(0, 3);
  slot('rel').innerHTML = rel.map(function(r, i){
    var s = r.getAttribute('data-slug'), tt = tools(r), names = tt.filter(function(t){ return t[0] !== 'crossbeam'; }).map(function(t){ return t[1]; });
    var works = names.length ? serial(names, names[names.length - 1] === 'any AI tool' ? 'or' : 'and') : 'Crossbeam';
    var fab = (FAB[s] && FAB[s].fab) || FABS[i % FABS.length], team = (FAB[s] && FAB[s].team) || [];
    var marks = tt.map(function(t){ var m = MARK[t[0]]; if(!m) return '';
      return m[0] === 'cb' ? '<span class="pc__cb" style="height:' + m[1] + 'px">' + CBMARK + '</span>' : '<img src="' + m[0] + '" alt="" style="height:' + m[1] + 'px" loading="lazy">'; }).join('');
    return '<a class="pc" href="https://www.crossbeam.com/playbooks/' + s + '"><span class="pc__tile" style="--tex:url(&quot;https://cdn.jsdelivr.net/gh/taiesha-crossbeam/crossbeam-web-assets@6f59a74/site26/materials/' + fab + '.jpg&quot;)" aria-hidden="true">' + marks + '</span>'
      + '<span class="pc__w">Works with ' + nw(works) + '</span><b class="pc__t">' + nw(esc(r.getAttribute('data-name'))) + '</b><span class="pc__d">' + nw(first($('[data-k="reldesc"]', r))) + '</span>'
      + '<span class="used">' + team.map(function(k){ return '<i>' + TEAML[k] + '</i>'; }).join('') + '</span></a>';
  }).join('');
  slot('more').hidden = !rel.length;
  /* schema: the design's WebPage graph, per item */
  var url = 'https://www.crossbeam.com/playbooks/' + slug, desc = (document.querySelector('meta[name="description"]') || {}).content || '';
  var ld = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'Organization', name: 'Crossbeam', url: 'https://www.crossbeam.com', '@id': 'https://www.crossbeam.com/#organization'},
    {'@type': 'WebSite', '@id': 'https://www.crossbeam.com/#website', name: 'Crossbeam', url: 'https://www.crossbeam.com', publisher: {'@id': 'https://www.crossbeam.com/#organization'}},
    {'@type': 'WebPage', '@id': url + '#webpage', url: url, name: document.title, inLanguage: 'en', description: desc,
      isPartOf: {'@id': 'https://www.crossbeam.com/#website'}, about: {'@id': 'https://www.crossbeam.com/#organization'}, breadcrumb: {'@id': url + '#breadcrumb'}},
    {'@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.crossbeam.com/'},
      {'@type': 'ListItem', position: 2, name: 'Resources', item: 'https://www.crossbeam.com/resources'},
      {'@type': 'ListItem', position: 3, name: 'Playbooks', item: 'https://www.crossbeam.com/resources/playbooks'},
      {'@type': 'ListItem', position: 4, name: name, item: url}]}]};
  var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.textContent = JSON.stringify(ld); document.head.appendChild(sc);
  done();
})();
;
/* in this article: one link per rich text h2 (Webflow gives them no ids), the section in view highlighted */
(function(){
  var toc=document.querySelector('.toc'), hs=[].slice.call(document.querySelectorAll('.rt h2'));
  if(!toc)return; if(!hs.length){toc.parentNode.hidden=true;return;}
  var links=hs.map(function(h,i){
    var t=(h.textContent||'').replace(/[​-‍]/g,'').replace(/\s+/g,' ').trim();
    h.id=h.id||(t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'section-'+(i+1));
    var a=document.createElement('a'); a.href='#'+h.id; a.textContent=t; toc.appendChild(a); return a;
  });
  var cur=-1, raf;
  function update(){
    var y=window.innerHeight*0.3, on=-1;
    hs.forEach(function(h,i){if(h.getBoundingClientRect().top<=y)on=i;});
    if(on!==cur){links.forEach(function(a,i){a.classList.toggle('on',i===on);}); cur=on;}
  }
  window.addEventListener('scroll',function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(update);},{passive:true});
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
