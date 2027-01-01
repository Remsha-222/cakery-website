/* CAKERY — page templates. Each view returns HTML; app.js mounts it and wires behaviour. */
(function () {
  const C = CK.config;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => C.currency + ' ' + Math.round(n).toLocaleString('en-PK');
  const arrow = '<svg class="arr" viewBox="0 0 18 10" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M0 5h17M12.5 .5 17 5l-4.5 4.5"/></svg>';
  const fbReg = []; // fallback cake configs for images
  function fb(cfg) { const i = fbReg.length; fbReg.push(cfg || {}); return i; }
  const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  function im(src, cfg, alt, eager) {
    src = String(src);
    if (src.startsWith('data:')) return `<img src="${src}" alt="${esc(alt || '')}">`;
    const file = (CK.alias || {})[src] || src;
    if ((CK.photos || []).includes(file)) return `<img src="${(CK.imgData && CK.imgData[file]) || 'img/' + esc(file)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
    return `<img class="noimg" src="${BLANK}" alt="${esc(alt || '')}">`;
  }
  const prod = id => CK.products.find(p => p.id === id);
  const cat = id => CK.categories.find(c => c.id === id);
  const stockTxt = { in: 'In stock', low: 'Few left', order: 'Made to order', out: 'Sold out' };
  function priceFor(p, sizeId) { const s = CK.sizes.find(x => x.id === sizeId); return p.unit ? p.price : Math.round(p.price * (s ? s.mult : 1) / 50) * 50; }

  function pcard(p, i) {
    return `<article class="pcard rv">
      <a class="ph" href="#p-${esc(p.id)}" aria-label="${esc(p.name)}" data-cur="view">${p.featured ? '<span class="badge">Signature</span>' : ''}${im(p.photoData || (p.photo || [])[0] || 'none.jpg', p.cfg, p.name, i < 3)}</a>
      <div class="qa"><a class="btn light sm" href="#p-${esc(p.id)}">View details</a><button class="btn sm" data-add="${esc(p.id)}" ${p.stock === 'out' ? 'disabled' : ''}>Order now</button></div>
      <div class="meta"><h3><a href="#p-${esc(p.id)}">${esc(p.name)}</a></h3><span class="pr">${p.unit ? '' : 'from '}${money(priceFor(p, p.unit ? null : 'half'))}</span></div>
      <p>${esc(p.desc)}</p>
      <span class="stock ${esc(p.stock)}">${stockTxt[p.stock] || ''}</span>
    </article>`;
  }

  const V = {};

  V.home = () => {
    const feat = CK.products.filter(p => p.featured);
    const cats6 = ['birthday', 'wedding', 'custom', 'signature', 'chocolate', 'gifts'].map(cat).filter(Boolean);
    return `
<section class="hx" id="hero" aria-label="Cakery">
  <div class="hx-bg" aria-hidden="true"></div>
  <div class="hx-word" aria-hidden="true">${'Cakery'.split('').map(c => `<span>${c}</span>`).join('')}</div>
  <div class="hx-stage"><div class="hx-tilt">${CK.cakeSVG ? CK.cakeSVG() : ''}</div></div>
  <div class="hx-ring" aria-hidden="true"><svg viewBox="0 0 200 200"><defs><path id="hxc" d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0"/></defs><text><textPath href="#hxc">Handcrafted daily ✦ Baked to order ✦ Rawalpindi &amp; Islamabad ✦ </textPath></text></svg></div>
  <canvas class="sparks" id="sparks" aria-hidden="true"></canvas>
  <div class="hx-copy wrap">
    <div class="kicker h-in">Patisserie · Rawalpindi & Islamabad</div>
    <h1 data-split>Made for <em>sweet</em> moments.</h1>
    <p class="lead h-in">Beautifully handcrafted cakes and desserts, created to make every celebration unforgettable. Scroll and watch one come together.</p>
    <div class="ctas h-in"><a class="btn mag" href="#shop">Explore our collection ${arrow}</a><a class="btn ghost mag" href="#design">Create your cake</a></div>
  </div>
  <div class="hx-steps wrap" aria-hidden="true">
    ${[['01', 'The sponge', 'Baked the <em>same morning.</em>', 'Three layers of moist cocoa sponge, stacked with whipped vanilla cream.'],
       ['02', 'The ganache', 'Poured, <em>never rushed.</em>', 'Warm 70% Belgian chocolate, poured over the top and left to drip on its own.'],
       ['03', 'The finish', 'Decorated <em>by hand.</em>', 'Meringue kisses, fresh berries, chocolate shards and a little gold leaf.']].map(s => `<div class="hx-step"><div class="no">${s[0]}<small>/ 03</small></div><div class="kicker">${s[1]}</div><h2 class="hx-h">${s[2]}</h2><p class="lead">${s[3]}</p></div>`).join('')}
    <div class="hx-step hx-done"><div class="kicker">Ready for your moment</div><h2 class="hx-h">Made for <em>you.</em></h2><p class="lead">Every Cakery cake is built like this, one order at a time.</p><div class="ctas"><a class="btn" href="#shop" tabindex="-1">Shop cakes ${arrow}</a><a class="btn ghost" href="#design" tabindex="-1">Design your cake</a></div></div>
  </div>
  <div class="hx-meta"><span class="scrollcue"><i></i>Scroll to bake</span><span class="hx-count"><b id="hxn">00</b> / 03</span><span class="hm2">Handcrafted daily</span></div>
  <div class="hx-bar" aria-hidden="true"><i id="hxbar"></i></div>
</section>

<div class="marq" aria-hidden="true"><div class="tr">${Array(4).fill('<span>Birthday cakes</span><b>✦</b><span>Wedding tiers</span><b>✦</b><span>Gift boxes</span><b>✦</b><span>Chocolate-coated dates</span><b>✦</b><span>Custom designs</span><b>✦</b>').join('')}</div></div>

<section class="band intro">
  <div class="wrap">
    <div class="grid">
      <h2 data-split>Every celebration deserves something <em>extraordinary.</em></h2>
      <div class="txt rv"><p class="lead">Cakery is a small patisserie studio where every cake is baked to order, finished by hand and designed around the people who will share it.</p><a class="link" href="#about">Our story ${arrow}</a></div>
    </div>
    <div class="pics">
      <figure class="p1" style="margin:0"><div class="ph tall clip" data-cur="view">${im('intro-1.jpg', {}, 'Finishing a cake with buttercream')}</div><figcaption class="cap">Finished by hand</figcaption></figure>
      <figure class="p2" style="margin:0"><div class="ph wide clip" data-cur="view">${im('intro-2.jpg', {}, 'Celebration cakes')}</div><figcaption class="cap">Baked fresh for every order</figcaption>
        <div class="stat"><div><b class="cnt" data-to="100" data-suf="%">0%</b>made to order</div><div><b class="cnt" data-to="8">0</b>signature flavours</div><div><b class="cnt" data-to="2">0</b>cities served</div></div></figure>
    </div>
  </div>
</section>

<section class="band sig" id="signature">
  <div class="wrap head"><div><div class="kicker">Signature collection</div><h2 data-split>The cakes we are <em>known</em> for.</h2></div><a class="link" href="#shop">View all cakes ${arrow}</a></div>
  <div class="hscroll"><div class="track">${feat.map(pcard).join('')}</div></div>
  <div class="progress"><i></i></div>
</section>

<section class="story" id="inside">
  <div class="wrap pin">
    <div>
      <div class="kicker">Inside every slice</div>
      <div class="count"><span class="n" id="storyN">01</span><small>/ 03</small></div>
      <div class="steps3">
        <div class="s"><h3>Baked the same <em>morning</em></h3><p>Butter, free-range eggs and real vanilla bean, baked low and slow for a soft, even crumb.</p></div>
        <div class="s"><h3>Layered by <em>hand</em></h3><p>Belgian chocolate ganache, fresh fruit compotes and whipped creams, spread generously between every layer.</p></div>
        <div class="s"><h3>A crown worth the <em>photo</em></h3><p>Glossy drips, fresh berries and gold, finished minutes before the box is closed.</p></div>
      </div>
    </div>
    <div class="stack" data-cur="view">${['story-1.jpg', 'story-2.jpg', 'story-3.jpg'].map((s, i) => `<div class="layer">${im(s, {}, ['Fresh sponge', 'Layers of cream and ganache', 'Finished cake'][i])}</div>`).join('')}</div>
  </div>
</section>

<section class="band craft" id="craft">
  <div class="wrap">
    <div class="kicker">Our craft</div>
    <h2 data-split>From fresh ingredients to the <em>final</em> flourish.</h2>
    <div class="rows">
      ${[['Fresh ingredients', 'Seasonal fruit, real butter and cream, and Belgian chocolate. Nothing from a premix, ever.', 'craft-1.jpg'],
        ['Preparation', 'Sponges are baked in small batches and rested overnight, so they slice cleanly and stay moist.', 'craft-2.jpg'],
        ['Frosting', 'Silky buttercream and ganache, smoothed with a warm palette knife for a flawless finish.', 'craft-3.jpg'],
        ['Decoration', 'Piping, flowers, fresh fruit and lettering, all added by hand to match your idea.', 'craft-4.jpg']]
        .map((r, i) => `<div class="crow"><div class="ph clip" data-cur="view">${im(r[2], {}, r[0])}</div><div class="tx rv"><div class="no">${['i', 'ii', 'iii', 'iv'][i]}</div><h3>${r[0]}</h3><p class="lead">${r[1]}</p></div></div>`).join('')}
    </div>
  </div>
</section>

<section class="band cta-custom" id="custom">
  <div class="wrap">
    <div>
      <div class="kicker">Custom cake experience</div>
      <h2 data-split>Your idea, <em>baked</em> beautifully.</h2>
      <p class="lead rv" style="margin:26px 0 36px">Choose the occasion, flavour and finish, add your message and a reference picture. We reply with a personal design and quote.</p>
      <a class="btn mag rv" href="#design">Design your cake ${arrow}</a>
    </div>
    <div class="collage">
      <div class="ph c1 fl" data-sp="-12">${im('custom-1.jpg', {}, 'Custom birthday cake')}</div>
      <div class="ph c2 fl" data-sp="10">${im('custom-2.jpg', {}, 'Cake decorating')}</div>
      <div class="ph c3 fl" data-sp="-22">${im('custom-3.jpg', {}, 'Floral celebration cake')}</div>
    </div>
  </div>
</section>

<section class="band" id="collections">
  <div class="wrap">
    <div class="kicker">Collections</div>
    <h2 data-split>Something for every <em>occasion.</em></h2>
    <div class="cols">${cats6.map(c => `<a class="colc" href="#c-${esc(c.id)}" data-cur="open">${im('col-' + c.id + '.jpg', {}, c.name)}<span class="go">${arrow}</span><div><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p></div></a>`).join('')}</div>
  </div>
</section>

<section class="band exp">
  <div class="wrap">
    <div class="kicker">The Cakery approach</div>
    <p class="big" id="bigText">We bake slowly, decorate by hand and never send out a cake we would not proudly put on our own table.</p>
    <div class="pillars">
      <div class="rv"><b>Quality</b><p>Real butter, cream and chocolate. Fresh fruit only.</p></div>
      <div class="rv"><b>Creativity</b><p>Every design starts with your story, not a template.</p></div>
      <div class="rv"><b>Craft</b><p>Hand-piped, hand-painted and hand-finished.</p></div>
      <div class="rv"><b>Care</b><p>Boxed safely and delivered on the day you need it.</p></div>
    </div>
  </div>
</section>

<section class="band" id="reviews">
  <div class="wrap">
    <div class="kicker">Kind words</div>
    <h2 data-split>Loved at every <em>table.</em></h2>
    <p style="margin-top:20px"><span class="demo">Demo reviews</span> <span class="muted" style="font-size:14px;margin-left:8px">Real customer reviews will appear here.</span></p>
    <div class="revs">${CK.reviews.map(r => `<figure class="rev rv" style="margin:0"><div class="st" aria-label="${r.stars} stars">${'★'.repeat(r.stars)}</div><q>${esc(r.text)}</q><small>${esc(r.name)} · ${esc(r.city)}</small></figure>`).join('')}</div>
  </div>
</section>

<section class="band" style="padding-top:0" id="instagram">
  <div class="wrap">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap"><div><div class="kicker">Follow the bakes</div><h2 data-split>On <em>Instagram</em></h2></div>${C.instagram ? `<a class="link" href="${esc(C.instagram)}" target="_blank" rel="noopener">Follow us ${arrow}</a>` : '<span class="muted" style="font-size:14px">Instagram link not set yet</span>'}</div>
    <div class="ig">${['ig-1.jpg', 'ig-2.jpg', 'ig-3.jpg', 'ig-4.jpg', 'ig-5.jpg', 'ig-6.jpg'].map((s, i) => `<a href="${esc(C.instagram || '#shop')}" ${C.instagram ? 'target="_blank" rel="noopener"' : ''} class="rv" data-cur="view">${im(s, {}, 'Cakery bake ' + (i + 1))}</a>`).join('')}</div>
  </div>
</section>

<section class="final">
  <div class="bgimg">${im('final.jpg', {}, '')}</div>
  <div class="wrap">
    <div class="kicker">Ready when you are</div>
    <h2 data-split>Let's make something <em>sweet.</em></h2>
    <div style="margin-top:50px;display:flex;gap:14px;justify-content:center;flex-wrap:wrap"><a class="btn mag" href="#shop">Place your order ${arrow}</a><a class="btn ghost mag" href="#design">Design a custom cake</a></div>
  </div>
</section>`;
  };

  const MINI = [
    { n: 'Strawberry cream', c: '#f1c6cc', cfg: { sponge: '#f3dcae', cream: '#f7c9cf', frost: '#fbf0ee', drip: null } },
    { n: 'Belgian chocolate', c: '#4a2a1f', cfg: { sponge: '#4a2a1f', cream: '#6b3d2a', frost: '#3b2219', drip: '#22130e' } },
    { n: 'Pistachio rose', c: '#cfd39a', cfg: { sponge: '#cfd39a', cream: '#f5e3e0', frost: '#efe7d2', drip: null } },
    { n: 'Salted caramel', c: '#d9a66b', cfg: { sponge: '#e2b878', cream: '#f2d3a2', frost: '#f6e6cf', drip: '#b8742a' } },
    { n: 'Red velvet', c: '#9e2430', cfg: { sponge: '#9e2430', cream: '#f5eadd', frost: '#f5eadd', drip: null } }
  ];
  CK.MINI = MINI;

  function phead(title, lead, crumbs) {
    return `<header class="phead"><div class="wrap"><div class="crumbs"><a href="#home">Home</a> / ${crumbs || title.replace(/<[^>]+>/g, '')}</div><h1 data-split>${title}</h1>${lead ? `<p class="lead rv">${lead}</p>` : ''}</div></header>`;
  }

  V.shop = (catId) => {
    const c = catId && cat(catId);
    const title = c ? esc(c.name) : 'The <em>shop</em>';
    return `${phead(title, c ? esc(c.blurb) : 'Signature cakes, celebration desserts and gift boxes, baked fresh to order.', c ? `<a href="#shop">Shop</a> / ${esc(c.name)}` : 'Shop')}
<div class="wrap">
  <div class="toolbar">
    <div class="chips" id="catChips"><button class="chip ${c ? '' : 'on'}" data-c="">All</button>${CK.categories.map(x => `<button class="chip ${c && c.id === x.id ? 'on' : ''}" data-c="${esc(x.id)}">${esc(x.name)}</button>`).join('')}</div>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <label class="fld"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span class="sr">Search</span><input id="q" type="search" placeholder="Search cakes"></label>
      <label class="fld"><span class="sr">Sort</span><select id="sort"><option value="feat">Featured</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option><option value="az">Name A to Z</option></select></label>
    </div>
  </div>
  <p class="muted" style="font-size:13px;margin:18px 0 0">${esc(C.demoNotice)}</p>
  <div class="pgrid" id="pgrid"></div>
</div>`;
  };
  V.shopGrid = (list) => list.length ? list.map(pcard).join('') : `<div class="empty" style="grid-column:1/-1"><h3>No cakes match that search.</h3><p>Try another word, or design a custom cake instead.</p><a class="btn" href="#design">Design your cake</a></div>`;

  V.product = (id) => {
    const p = prod(id); if (!p) return V.notfound();
    const photos = [p.photoData, ...(p.photo || [])].filter(Boolean); if (!photos.length) photos.push('none.jpg');
    const rel = CK.products.filter(x => x.id !== p.id && x.cats.some(c => p.cats.includes(c))).slice(0, 4);
    return `<div class="wrap">
  <div class="pd">
    <div class="gal">
      <div class="thumbs" id="thumbs">${photos.map((s, i) => `<button class="${i ? '' : 'on'}" data-src="${esc(s)}" aria-label="Photo ${i + 1}">${im(s, p.cfg, '')}</button>`).join('')}</div>
      <div class="mainimg" id="mainimg">${im(photos[0], p.cfg, p.name, true)}</div>
    </div>
    <div class="pinfo">
      <div class="crumbs"><a href="#shop">Shop</a> / ${p.cats.map(c => cat(c)).filter(Boolean).map(c => `<a href="#c-${esc(c.id)}">${esc(c.name)}</a>`).join(', ')}</div>
      <h1 data-split>${esc(p.name)}</h1>
      <div class="price" id="price">${money(priceFor(p, 'one'))}</div>
      <span class="stock ${esc(p.stock)}">${stockTxt[p.stock]}</span>${p.unit ? ` <span class="muted" style="font-size:14px">· ${esc(p.unit)}</span>` : ''}
      <p class="lead" style="margin-top:22px">${esc(p.long)}</p>
      ${p.unit ? '' : `<div class="opt"><span class="olabel">Size</span><div class="chips" id="sizes">${CK.sizes.map(s => `<button class="chip ${s.id === 'one' ? 'on' : ''}" data-s="${s.id}">${s.label} <span class="muted" style="font-size:12px;margin-left:6px">serves ${s.serves}</span></button>`).join('')}</div></div>`}
      <div class="opt f"><label for="pfl">Flavour</label><select id="pfl">${CK.flavours.map(f => `<option>${esc(f)}</option>`).join('')}</select></div>
      ${p.unit ? '' : `<div class="opt f"><label for="pmsg">Message on cake (optional)</label><input id="pmsg" maxlength="40" placeholder="e.g. Happy Birthday Ayesha"></div>`}
      <div class="opt"><span class="olabel">Quantity</span><div class="qty"><button id="qm" aria-label="Less">−</button><span id="qv">1</span><button id="qp" aria-label="More">+</button></div></div>
      <div class="buy"><button class="btn" id="addCart" ${p.stock === 'out' ? 'disabled' : ''}>Add to cart ${arrow}</button><button class="btn ghost" id="waNow">Order on WhatsApp</button></div>
      <div class="info">
        <details open><summary>Delivery & pick-up</summary><p>Delivered across ${C.zones.filter(z => z.fee).map(z => esc(z.city)).join(', ')}. Pick-up is free. Please order at least ${C.leadDays} days ahead; wedding and tiered cakes need more time.</p></details>
        <details><summary>Ingredients & allergens</summary><p>Contains wheat, eggs and dairy, and may contain nuts. Tell us about allergies in the order notes.</p></details>
        <details><summary>Storage</summary><p>Keep refrigerated. Bring to room temperature for 30 minutes before serving. Best within two days.</p></details>
      </div>
    </div>
  </div>
  ${rel.length ? `<section style="padding-bottom:110px"><div class="kicker">You may also love</div><h2 style="font-size:clamp(34px,4vw,54px)">Related <em>cakes</em></h2><div class="pgrid" style="padding-bottom:0">${rel.map(pcard).join('')}</div></section>` : ''}
</div>`;
  };

  V.collections = () => `${phead('Our <em>collections</em>', 'Browse by occasion. Every collection can be customised to your colours, size and message.')}
<div class="wrap band" style="padding-top:60px"><div class="cols" style="margin-top:0">${CK.categories.map(c => `<a class="colc rv" href="#c-${esc(c.id)}" data-cur="open">${im('col-' + c.id + '.jpg', c.cfg, c.name)}<span class="go">${arrow}</span><div><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p></div></a>`).join('')}</div></div>`;

  V.design = () => `<div class="wrap"><div class="dz">
  <div class="view"><div class="mood" id="mood">${im('design-strawberries.jpg', {}, 'Inspiration for your cake')}<div class="tag"><b id="moodT">Strawberries & cream</b><span id="moodS">1 kg · Vanilla bean · One tier</span></div></div>
    <p class="note">Inspiration picture. Your baker will design the final cake with you.</p></div>
  <div>
    <div class="kicker">Custom cake designer</div>
    <h1 data-split style="font-size:clamp(44px,5.4vw,80px)">Design your <em>cake.</em></h1>
    <p class="lead" style="margin:18px 0 32px">Shape it, flavour it and decorate it. We will reply with a personal quote; nothing is charged now.</p>
    <div class="dsteps" id="dsteps">${['Cake', 'Flavour', 'Decor', 'Delivery', 'Review'].map((s, i) => `<button data-st="${i}" class="${i ? '' : 'on'}">${s}</button>`).join('')}</div>
    <form id="dzForm" novalidate>
      <div class="dpane on" data-p="0">
        <div class="form">
          <div class="f full"><label for="d_event">Event type</label><select id="d_event" name="event">${['Birthday', 'Wedding', 'Engagement', 'Anniversary', 'Baby shower', 'Graduation', 'Corporate', 'Other'].map(x => `<option>${x}</option>`).join('')}</select></div>
          <div class="full"><span class="olabel">Shape</span><div class="chips" data-k="shape"><button type="button" class="chip on" data-v="round">Round</button><button type="button" class="chip" data-v="square">Square</button></div></div>
          <div class="full"><span class="olabel">Tiers</span><div class="chips" data-k="tiers"><button type="button" class="chip on" data-v="1">One</button><button type="button" class="chip" data-v="2">Two</button><button type="button" class="chip" data-v="3">Three</button></div></div>
          <div class="f"><label for="d_size">Cake size</label><select id="d_size" name="size">${CK.sizes.map(s => `<option value="${s.id}" ${s.id === 'one' ? 'selected' : ''}>${s.label} (serves ${s.serves})</option>`).join('')}<option value="large">Larger, tell us below</option></select></div>
          <div class="f"><label for="d_serv">Number of servings</label><input id="d_serv" name="servings" type="number" min="1" max="500" inputmode="numeric" placeholder="e.g. 12"></div>
        </div>
      </div>
      <div class="dpane" data-p="1">
        <div class="form">
          <div class="f"><label for="d_flav">Sponge flavour</label><select id="d_flav" name="flavour">${CK.flavours.map(f => `<option>${esc(f)}</option>`).join('')}</select></div>
          <div class="f"><label for="d_fill">Filling</label><select id="d_fill" name="filling">${CK.fillings.map(f => `<option>${esc(f)}</option>`).join('')}</select></div>
          <div class="f full"><label for="d_frost">Frosting</label><select id="d_frost" name="frosting">${CK.frostings.map(f => `<option>${esc(f)}</option>`).join('')}</select></div>
          <div class="full"><span class="olabel">Frosting colour</span><div class="swatches" data-k="frost">${['#f2e4d3', '#ead4d0', '#f1c6cc', '#c9d6c0', '#cfe0ea', '#f2dfb4', '#3b2219', '#1f1f1f'].map((c, i) => `<button type="button" class="sw ${i ? '' : 'on'}" data-v="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join('')}</div></div>
          <div class="full"><span class="olabel">Drip</span><div class="chips" data-k="drip"><button type="button" class="chip on" data-v="">None</button><button type="button" class="chip" data-v="#22130e">Dark chocolate</button><button type="button" class="chip" data-v="#b8742a">Caramel</button><button type="button" class="chip" data-v="#8f1d2c">Berry</button><button type="button" class="chip" data-v="#f4efe6">White chocolate</button></div></div>
        </div>
      </div>
      <div class="dpane" data-p="2">
        <div class="form">
          <div class="full"><span class="olabel">Topping</span><div class="chips" data-k="top">${[['strawberries', 'Strawberries'], ['berries', 'Mixed berries'], ['flowers', 'Florals'], ['rosettes', 'Rosettes'], ['macarons', 'Macarons'], ['gold', 'Chocolate & gold'], ['sprinkles', 'Sprinkles'], ['cherries', 'Cherries']].map((t, i) => `<button type="button" class="chip ${i ? '' : 'on'}" data-v="${t[0]}">${t[1]}</button>`).join('')}</div></div>
          <div class="f full"><label for="d_msg">Message on the cake</label><input id="d_msg" name="message" maxlength="30" placeholder="e.g. Happy Birthday Sara"></div>
          <div class="f"><label for="d_theme">Cake theme</label><input id="d_theme" name="theme" placeholder="e.g. Vintage, floral, minimal"></div>
          <div class="f"><label for="d_cols">Preferred colours</label><input id="d_cols" name="colours" placeholder="e.g. Blush pink and gold"></div>
          <div class="f full"><label for="d_desc">Design description</label><textarea id="d_desc" name="description" placeholder="Tell us about the occasion, the person and anything you love."></textarea></div>
          <div class="full"><span class="olabel">Reference image (optional)</span><label class="drop" id="drop"><input type="file" id="d_img" accept="image/*" class="sr"><span>Drop an image here or <u>browse</u>. JPG or PNG up to 8 MB.</span><img id="d_prev" alt="" hidden></label></div>
        </div>
      </div>
      <div class="dpane" data-p="3">
        <div class="form">
          <div class="f"><label for="d_date">Event date</label><input id="d_date" name="date" type="date" required><div class="em">Choose a date at least ${C.leadDays} days from today.</div></div>
          <div class="f"><label for="d_zone">Delivery or pick-up</label><select id="d_zone" name="zone">${C.zones.map(z => `<option value="${esc(z.id)}">${esc(z.city)}</option>`).join('')}</select></div>
          <div class="f"><label for="d_name">Your name</label><input id="d_name" name="name" autocomplete="name" required><div class="em">Please enter your name.</div></div>
          <div class="f"><label for="d_phone">Phone / WhatsApp</label><input id="d_phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required placeholder="03xx xxxxxxx"><div class="em">Please enter a valid phone number.</div></div>
          <div class="f full"><label for="d_email">Email (optional)</label><input id="d_email" name="email" type="email" autocomplete="email"><div class="em">Please check the email address.</div></div>
        </div>
      </div>
      <div class="dpane" data-p="4"><div class="summary" id="dzSum"></div><p class="note">Custom cakes are priced after we review your design. You will receive a quote before anything is confirmed.</p></div>
      <div class="dnav"><button type="button" class="btn ghost" id="dPrev" disabled>Back</button><button type="button" class="btn" id="dNext">Next ${arrow}</button></div>
    </form>
  </div>
</div></div>`;

  V.cart = () => `${phead('Your <em>cart</em>', '', 'Cart')}<div class="wrap"><div id="cartBody"></div></div>`;
  V.cartBody = () => {
    const cart = CK.db.cart();
    if (!cart.length) return `<div class="empty"><h3>Your cart is empty.</h3><p>Find something sweet in the shop, or design your own cake.</p><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px"><a class="btn" href="#shop">Visit the shop</a><a class="btn ghost" href="#design">Design a cake</a></div></div>`;
    const sub = cart.reduce((a, i) => a + i.price * i.qty, 0);
    return `<div class="cartg"><div>${cart.map(i => { const p = prod(i.id) || {}; return `<div class="citem"><a class="ph" href="#p-${esc(i.id)}">${im(p.photoData || (p.photo || [])[0] || 'none.jpg', p.cfg, i.name)}</a><div><h3>${esc(i.name)}</h3><div class="opts">${[i.sizeLabel, i.flavour, i.msg ? '“' + i.msg + '”' : ''].filter(Boolean).map(esc).join(' · ')}</div><div style="display:flex;gap:16px;align-items:center;margin-top:10px;flex-wrap:wrap"><div class="qty"><button data-q="-1" data-k="${esc(i.key)}" aria-label="Less">−</button><span>${i.qty}</span><button data-q="1" data-k="${esc(i.key)}" aria-label="More">+</button></div><button class="rm" data-rm="${esc(i.key)}">Remove</button></div></div><div class="serif" style="font-size:24px">${money(i.price * i.qty)}</div></div>`; }).join('')}</div>
    <aside class="totals"><h3 style="margin-bottom:14px">Order summary</h3><div class="r"><span>Subtotal</span><span>${money(sub)}</span></div><div class="r"><span>Delivery</span><span class="muted">Calculated at checkout</span></div><div class="r t"><span>Total</span><span>${money(sub)}</span></div><a class="btn" style="width:100%;margin-top:20px" href="#checkout">Checkout ${arrow}</a><button class="btn ghost" style="width:100%;margin-top:10px" id="waCart">Order on WhatsApp</button><p class="note">${esc(C.demoNotice)}</p></aside></div>`;
  };

  V.checkout = () => {
    const cart = CK.db.cart();
    if (!cart.length) return `${phead('Checkout', '', 'Checkout')}<div class="wrap">${V.cartBody()}</div>`;
    return `${phead('<em>Checkout</em>', 'Almost there. Tell us where and when.', '<a href="#cart">Cart</a> / Checkout')}
<div class="wrap"><form class="cartg" id="coForm" novalidate>
  <div>
    <h3 style="margin-bottom:20px">Your details</h3>
    <div class="form">
      <div class="f"><label for="c_name">Full name</label><input id="c_name" name="name" autocomplete="name" required><div class="em">Please enter your name.</div></div>
      <div class="f"><label for="c_phone">Phone</label><input id="c_phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="03xx xxxxxxx"><div class="em">Please enter a valid phone number.</div></div>
      <div class="f full"><label for="c_email">Email</label><input id="c_email" name="email" type="email" autocomplete="email" required><div class="em">Please enter a valid email.</div></div>
      <div class="f"><label for="c_zone">City / area</label><select id="c_zone" name="zone">${C.zones.map(z => `<option value="${esc(z.id)}">${esc(z.city)}${z.fee ? ' · ' + money(z.fee) : ' · free'}</option>`).join('')}</select></div>
      <div class="f"><label for="c_date">Delivery date</label><input id="c_date" name="date" type="date" required><div class="em">Choose a date at least ${C.leadDays} days from today.</div></div>
      <div class="f full" id="addrWrap"><label for="c_addr">Delivery address</label><input id="c_addr" name="address" autocomplete="street-address" required><div class="em">Please enter the delivery address.</div></div>
      <div class="f full"><label for="c_notes">Delivery instructions (optional)</label><textarea id="c_notes" name="notes" placeholder="Gate code, landmark, time window, allergies"></textarea></div>
    </div>
    <h3 style="margin:40px 0 18px">Payment preference</h3>
    <div class="radio">${C.payments.map((p, i) => `<label><input type="radio" name="pay" value="${esc(p.id)}" ${i ? '' : 'checked'}><span>${esc(p.label)}<small>${esc(p.note)}</small></span></label>`).join('')}</div>
    <p class="note">No payment is taken on this website. We confirm every order personally before baking.</p>
  </div>
  <aside class="totals" id="coTotals"></aside>
</form></div>`;
  };
  V.coTotals = (zoneId) => {
    const cart = CK.db.cart(); const z = C.zones.find(x => x.id === zoneId) || C.zones[0];
    const sub = cart.reduce((a, i) => a + i.price * i.qty, 0);
    return `<h3 style="margin-bottom:14px">Order summary</h3>${cart.map(i => `<div class="r"><span>${esc(i.name)} × ${i.qty}<br><small class="muted">${esc([i.sizeLabel, i.flavour].filter(Boolean).join(' · '))}</small></span><span>${money(i.price * i.qty)}</span></div>`).join('')}
    <div class="r" style="border-top:1px solid var(--line);margin-top:8px"><span>Subtotal</span><span>${money(sub)}</span></div><div class="r"><span>Delivery · ${esc(z.city)}</span><span>${z.fee ? money(z.fee) : 'Free'}</span></div><div class="r t"><span>Total</span><span>${money(sub + z.fee)}</span></div>
    <button class="btn" style="width:100%;margin-top:20px" type="submit">Place order ${arrow}</button><button class="btn ghost" style="width:100%;margin-top:10px" type="button" id="waCo">Send on WhatsApp instead</button>`;
  };

  const STAT = ['Pending', 'Confirmed', 'In Preparation', 'Ready for Pickup', 'Out for Delivery', 'Completed', 'Cancelled'];
  CK.STAT = STAT;
  V.order = (id) => {
    const o = CK.db.orders().find(x => x.id === id);
    if (!o) return `${phead('Order not found', 'This order is not saved in this browser.', 'Order')}`;
    const idx = STAT.indexOf(o.status); const flow = o.zone === 'pickup' ? [0, 1, 2, 3, 5] : [0, 1, 2, 4, 5];
    return `${phead('Thank you, <em>' + esc(o.customer.name.split(' ')[0]) + '.</em>', 'Your order request has been received. We will call or message you to confirm it.', 'Order ' + esc(o.id))}
<div class="wrap"><div class="cartg"><div>
  <div class="warn">No payment has been taken. Your order is <b>${esc(o.status)}</b> until we confirm it with you.</div>
  <h3 style="margin-top:40px">Order ${esc(o.id)}</h3>
  <div class="track-ui">${o.status === 'Cancelled' ? '<div class="tstep now"><i></i><div><b>Cancelled</b></div></div>' : flow.map(s => `<div class="tstep ${STAT.indexOf(STAT[s]) < idx ? 'done' : STAT[s] === o.status ? 'now' : ''}"><i></i><div><b>${STAT[s]}</b></div></div>`).join('')}</div>
  <button class="btn ghost" id="waOrder">Send this order on WhatsApp</button>
</div><aside class="totals"><h3 style="margin-bottom:14px">Summary</h3>${o.items.map(i => `<div class="r"><span>${esc(i.name)} × ${i.qty}</span><span>${money(i.price * i.qty)}</span></div>`).join('')}<div class="r"><span>Delivery</span><span>${o.fee ? money(o.fee) : 'Free'}</span></div><div class="r t"><span>Total</span><span>${money(o.total)}</span></div><p class="note">${esc(o.date)} · ${esc(o.zoneName)} · ${esc((C.payments.find(p => p.id === o.payment) || {}).label || '')}</p></aside></div></div>`;
  };

  V.about = () => `${phead('Our <em>story</em>', 'A small studio with a simple promise: bake every cake as if it were for our own family.', 'Our story')}
<section class="band intro" style="padding-top:80px"><div class="wrap">
  <div class="grid"><h2 data-split>Baked slowly. <em>Finished by hand.</em></h2><div class="txt rv"><p class="lead">Cakery began in a home kitchen, baking birthday cakes for friends. Word travelled, orders grew, and the kitchen became a studio. The promise never changed.</p></div></div>
  <div class="pics"><figure class="p1" style="margin:0"><div class="ph tall clip">${im('about-1.jpg', { top: 'rosettes' }, 'Piping buttercream')}</div></figure><figure class="p2" style="margin:0"><div class="ph wide clip">${im('about-2.jpg', { top: 'strawberries' }, 'Fresh strawberries and cream')}</div><p class="lead rv" style="margin-top:28px">We bake in small batches, use real butter, cream and Belgian chocolate, and decorate every cake ourselves. No premixes, no shortcuts.</p></figure></div>
</div></section>
<section class="band exp"><div class="wrap"><div class="kicker" style="color:var(--gold)">What we believe</div><div class="pillars" style="margin-top:20px">
  <div class="rv"><b>Ingredients first</b><p>Seasonal fruit, real dairy and the best chocolate we can find.</p></div>
  <div class="rv"><b>Made to order</b><p>Nothing sits on a shelf. Your cake is baked for your date.</p></div>
  <div class="rv"><b>Designed with you</b><p>We listen first, sketch second and bake third.</p></div>
  <div class="rv"><b>Delivered with care</b><p>Sturdy boxes, careful drivers and a call before we arrive.</p></div>
</div></div></section>
<section class="band" style="text-align:center"><div class="wrap"><h2 data-split>Come taste the <em>difference.</em></h2><div style="margin-top:34px"><a class="btn" href="#shop">Explore the collection ${arrow}</a></div></div></section>`;

  V.contact = () => `${phead('Say <em>hello</em>', 'Questions, events or a cake idea you can’t stop thinking about. We reply within a day.', 'Contact')}
<div class="wrap"><div class="cgrid">
  <div>
    <h3>Visit & reach us</h3>
    <div class="summary" style="margin-top:20px"><dl>
      <dt>Area</dt><dd>${esc(C.address)}</dd>
      <dt>WhatsApp</dt><dd>${C.whatsapp ? `<a href="https://wa.me/${esc(C.whatsapp)}" target="_blank" rel="noopener">+${esc(C.whatsapp)}</a>` : '<span class="muted">Not set yet</span>'}</dd>
      <dt>Phone</dt><dd>${C.phone ? esc(C.phone) : '<span class="muted">Not set yet</span>'}</dd>
      <dt>Email</dt><dd>${C.email ? esc(C.email) : '<span class="muted">Not set yet</span>'}</dd>
      <dt>Instagram</dt><dd>${C.instagram ? `<a href="${esc(C.instagram)}" target="_blank" rel="noopener">Follow us</a>` : '<span class="muted">Not set yet</span>'}</dd>
      ${C.hours.map(h => `<dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd>`).join('')}
    </dl></div>
    <div class="map" aria-label="Service area: Rawalpindi and Islamabad">
      <svg viewBox="0 0 400 250"><rect width="400" height="250" fill="#f1e8dc"/><path d="M0 170 C80 150 140 190 220 160 S340 120 400 140" stroke="#d9c6ad" stroke-width="14" fill="none"/><path d="M40 0 L120 250 M260 0 L300 250 M0 90 L400 70" stroke="#e6d7c3" stroke-width="3"/><circle cx="130" cy="150" r="58" fill="rgba(198,164,119,.25)" stroke="#c6a477"/><circle cx="270" cy="85" r="64" fill="rgba(234,212,208,.55)" stroke="#b5525f"/><text x="130" y="154" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="20" fill="#422b24">Rawalpindi</text><text x="270" y="89" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="20" fill="#422b24">Islamabad</text></svg>
    </div>
    <p class="note">Service area sketch. Add a map embed when the studio address is confirmed.</p>
  </div>
  <form id="ctForm" novalidate>
    <h3 style="margin-bottom:20px">Send a message</h3>
    <div class="form">
      <div class="f"><label for="ct_name">Name</label><input id="ct_name" required autocomplete="name"><div class="em">Please enter your name.</div></div>
      <div class="f"><label for="ct_phone">Phone</label><input id="ct_phone" type="tel" required inputmode="tel"><div class="em">Please enter a valid phone number.</div></div>
      <div class="f full"><label for="ct_email">Email (optional)</label><input id="ct_email" type="email"><div class="em">Please check the email address.</div></div>
      <div class="f full"><label for="ct_topic">Topic</label><select id="ct_topic"><option>General question</option><option>Wedding or event</option><option>Corporate order</option><option>Feedback</option></select></div>
      <div class="f full"><label for="ct_msg">Message</label><textarea id="ct_msg" required></textarea><div class="em">Please write a short message.</div></div>
    </div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px"><button class="btn" type="submit">Send message ${arrow}</button></div>
  </form>
</div></div>`;

  V.faq = () => {
    const groups = {}; CK.faq.forEach(f => (groups[f[0]] = groups[f[0]] || []).push(f));
    return `${phead('Questions, <em>answered</em>', 'Everything about ordering, sizes, delivery and care.', 'FAQ')}
<div class="wrap"><div class="prose faq" style="padding-top:30px">${Object.keys(groups).map(g => `<div class="faqcat">${esc(g)}</div>${groups[g].map(f => `<details><summary>${esc(f[1])}</summary><p>${esc(f[2])}</p></details>`).join('')}`).join('')}
<p style="margin-top:46px">Still wondering? <a class="link" href="#contact">Contact us ${arrow}</a></p></div></div>`;
  };

  V.journal = () => `${phead('The <em>journal</em>', 'Baking stories, cake inspiration and celebration guides.', 'Journal')}
<div class="wrap"><div class="jgrid">${CK.journal.map(j => `<a class="jcard rv" href="#j-${esc(j.id)}"><div class="ph">${im(j.img, { top: ['flowers', 'berries', 'macarons'][CK.journal.indexOf(j) % 3] }, j.title)}</div><span class="stock order">${esc(j.tag)} · ${j.mins} min read</span><h3>${esc(j.title)}</h3><p class="muted">${esc(j.body[0].slice(0, 120))}…</p></a>`).join('')}</div></div>`;
  V.post = (id) => {
    const j = CK.journal.find(x => x.id === id); if (!j) return V.notfound();
    return `${phead(esc(j.title), '', `<a href="#journal">Journal</a> / ${esc(j.tag)}`)}<div class="wrap"><article class="prose"><div class="ph wide clip" style="margin-bottom:40px">${im(j.img, { top: 'flowers' }, j.title)}</div>${j.body.map(p => `<p>${esc(p)}</p>`).join('')}<p style="margin-top:40px"><a class="link" href="#journal">All stories ${arrow}</a></p></article></div>`;
  };

  const POL = {
    privacy: ['Privacy policy', [['What we collect', 'When you order or contact us we collect your name, phone number, email, delivery address and order details, plus any reference images you upload.'], ['How we use it', 'Only to prepare, confirm and deliver your order, and to reply to your messages. We do not sell or share your details with advertisers.'], ['Newsletter', 'If you subscribe, we send occasional news and seasonal menus. You can unsubscribe at any time.'], ['Your rights', 'You can ask us to see, correct or delete your information by contacting us.']]],
    terms: ['Terms & conditions', [['Orders', 'An order is confirmed only after we contact you and, where required, receive an advance payment.'], ['Designs', 'Reference images guide our design. Handmade cakes vary slightly from pictures and previews.'], ['Pricing', 'Prices on the website are indicative. Custom cakes are quoted individually.'], ['Liability', 'Once a cake is handed over, please keep it refrigerated and handle it with care.']]],
    'delivery-policy': ['Delivery policy', [['Areas', 'We deliver across ' + C.zones.filter(z => z.fee).map(z => z.city).join(', ') + '. Fees are shown at checkout and may change for remote areas.'], ['Timing', 'Please order at least ' + C.leadDays + ' days ahead. We agree a delivery window with you when we confirm the order.'], ['Receiving your cake', 'Someone should be available to receive the cake. Keep it upright and refrigerate it on arrival.']]],
    refunds: ['Cancellation & refund policy', [['Changes', 'Changes to design, date or address are free up to 48 hours before delivery.'], ['Cancellations', 'Cancellations more than 72 hours before delivery receive a full refund of any advance. Within 72 hours, the advance covers ingredients already prepared.'], ['Quality', 'If something is not right, tell us on the day with a photo and we will make it right.']]]
  };
  V.policy = (k) => { const p = POL[k]; return `${phead(p[0], 'Template policy text. Please review it with the business owner before launch.', p[0])}<div class="wrap"><div class="prose">${p[1].map(s => `<h2>${esc(s[0])}</h2><p>${esc(s[1])}</p>`).join('')}</div></div>`; };

  V.notfound = () => `${phead('Page not <em>found</em>', 'The page you are looking for has moved or never existed.', '404')}<div class="wrap" style="padding:60px 0 120px"><a class="btn" href="#home">Back home</a></div>`;

  V.admin = () => `<div class="wrap adm">
  <div class="kicker">Studio admin</div><h1 style="font-size:clamp(44px,5vw,72px)">Dashboard</h1>
  <div class="warn" style="margin-top:20px">Demo admin. Changes are saved in this browser only and this page has no login. Before launch, connect the database and a secure staff login, and remove this page from the public site.</div>
  <div class="atabs" id="atabs">${['Overview', 'Orders', 'Custom requests', 'Enquiries', 'Products', 'Categories', 'Settings'].map((t, i) => `<button class="chip ${i ? '' : 'on'}" data-a="${i}">${t}</button>`).join('')}</div>
  <div id="apane"></div>
</div>`;

  Object.assign(CK, { V, esc, money, priceFor, prod, cat, im, fbReg, arrow, stockTxt });
})();
