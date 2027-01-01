/* CAKERY — router, motion system and page behaviour. */
(function () {
  const { V, esc, money, priceFor, prod, fbReg, db } = CK;
  const C = CK.config;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasG = !!(window.gsap && window.ScrollTrigger);
  if (hasG) gsap.registerPlugin(ScrollTrigger);
  const app = $('#app');
  let views3d = [];
  let lenis = null;

  /* ---------- custom cursor + magnetic buttons (fine pointers only) ---------- */
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce && hasG;
  const cur = $('#cur');
  if (fine) {
    const xd = gsap.quickTo('#cur .d', 'x', { duration: .12 }), yd = gsap.quickTo('#cur .d', 'y', { duration: .12 });
    const xr = gsap.quickTo('#cur .r', 'x', { duration: .55, ease: 'power3' }), yr = gsap.quickTo('#cur .r', 'y', { duration: .55, ease: 'power3' });
    addEventListener('pointermove', e => { xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY); }, { passive: true });
    document.addEventListener('pointerover', e => {
      const v = e.target.closest('[data-cur]'), l = e.target.closest('a,button,.chip,input,select,textarea,label');
      cur.classList.toggle('big', !!v); cur.classList.toggle('link', !v && !!l);
      $('#cur .r span').textContent = v ? v.dataset.cur : '';
    });
    document.addEventListener('pointerover', e => {
      const m = e.target.closest('.mag'); if (!m || m._mag) return; m._mag = 1;
      const xm = gsap.quickTo(m, 'x', { duration: .6, ease: 'elastic.out(1,.4)' }), ym = gsap.quickTo(m, 'y', { duration: .6, ease: 'elastic.out(1,.4)' });
      m.addEventListener('pointermove', ev => { const r = m.getBoundingClientRect(); xm((ev.clientX - r.left - r.width / 2) * .3); ym((ev.clientY - r.top - r.height / 2) * .4); });
      m.addEventListener('pointerleave', () => { xm(0); ym(0); });
    });
  } else if (cur) cur.remove();

  /* ---------- toast / modal ---------- */
  let tt;
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 3200); }
  function modal(html) { const m = $('#modal'); $('.box', m).innerHTML = html + '<div style="display:flex;justify-content:flex-end;margin-top:20px;gap:10px" class="mact"><button class="btn ghost sm" data-close>Close</button></div>'; m.classList.add('on'); }
  document.addEventListener('click', e => { if (e.target.matches('[data-close]') || e.target.id === 'modal') $('#modal').classList.remove('on'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { $('#modal').classList.remove('on'); closeMenu(); } });

  /* ---------- WhatsApp ---------- */
  function wa(text) {
    if (C.whatsapp) {
      const url = 'https://wa.me/' + C.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(text);
      modal(`<h3>Send on WhatsApp</h3><p class="muted" style="margin-top:10px">Your message is ready. Tap below to open WhatsApp.</p><pre>${esc(text)}</pre><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">Open WhatsApp</a>`);
    } else {
      modal(`<h3>WhatsApp message</h3><p class="muted" style="margin-top:10px">The bakery’s WhatsApp number has not been set yet (add it in Admin → Settings). Here is the message you can send:</p><pre id="waText">${esc(text)}</pre><button class="btn sm" id="copyWa">Copy message</button>`);
      $('#copyWa').onclick = () => navigator.clipboard?.writeText(text).then(() => toast('Message copied'), () => toast('Select the text to copy it'));
    }
  }
  function cartText(cart, extra) {
    return `Hello ${C.brand}! I would like to order:\n` + cart.map(i => `• ${i.name} × ${i.qty}${i.sizeLabel ? ' (' + i.sizeLabel + ')' : ''}${i.flavour ? ', ' + i.flavour : ''}${i.msg ? ', message: "' + i.msg + '"' : ''} = ${money(i.price * i.qty)}`).join('\n') + (extra ? '\n' + extra : '');
  }

  /* ---------- cart ---------- */
  function addToCart(p, opts) {
    opts = opts || {};
    const size = p.unit ? null : CK.sizes.find(s => s.id === (opts.size || 'one'));
    const item = { id: p.id, name: p.name, size: size && size.id, sizeLabel: size ? size.label : (p.unit || ''), flavour: opts.flavour || '', msg: opts.msg || '', qty: opts.qty || 1, price: priceFor(p, size && size.id) };
    item.key = [item.id, item.size, item.flavour, item.msg].join('|');
    const cart = db.cart(); const ex = cart.find(i => i.key === item.key);
    if (ex) ex.qty += item.qty; else cart.push(item);
    db.setCart(cart); toast(`${p.name} added to your cart`);
    if (hasG && !reduce) gsap.fromTo('#cartBtn', { scale: 1 }, { scale: 1.18, duration: .25, yoyo: true, repeat: 1, ease: 'power2.out' });
  }
  function badge() { const n = db.cart().reduce((a, i) => a + i.qty, 0); const b = $('#cartN'); b.textContent = n || ''; b.dataset.n = n; }
  document.addEventListener('cart', badge);
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'); if (!a) return;
    e.preventDefault(); const p = prod(a.dataset.add); if (p) addToCart(p, { size: 'one', flavour: CK.flavours[0] });
  });

  /* ---------- header / menu ---------- */
  const hdr = $('.hdr'); let lastY = 0;
  function onScroll(y) {
    hdr.classList.toggle('solid', y > 40);
    hdr.classList.toggle('hide', y > 400 && y > lastY && !$('#menu').classList.contains('open'));
    lastY = y;
  }
  function closeMenu() { $('#menu').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); }
  $('#burger').onclick = () => { const m = $('#menu'); m.classList.add('open'); $('#burger').setAttribute('aria-expanded', 'true'); if (hasG && !reduce) gsap.from('#menu a', { y: 40, opacity: 0, stagger: .05, duration: .7, delay: .2, ease: 'power3.out' }); };
  $('#menuX').onclick = closeMenu;
  $$('#menu a').forEach(a => a.addEventListener('click', closeMenu));

  /* ---------- smooth scroll ---------- */
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ({ scroll }) => { onScroll(scroll); hasG && ScrollTrigger.update(); });
    if (hasG) { gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const r = t => { lenis.raf(t); requestAnimationFrame(r); }; requestAnimationFrame(r); }
  } else addEventListener('scroll', () => onScroll(scrollY), { passive: true });

  /* ---------- text split ---------- */
  function split(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const walk = (node, italic) => {
      const out = [];
      node.childNodes.forEach(n => {
        if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach(w => { if (!w) return; out.push(/^\s+$/.test(w) ? ' ' : `<span class="line" style="display:inline-block"><span>${italic ? '<em>' + esc(w) + '</em>' : esc(w)}</span></span>`); });
        else if (n.nodeName === 'EM') out.push(walk(n, true));
        else if (n.nodeName === 'BR') out.push('<br>');
        else out.push(n.outerHTML);
      });
      return out.join('');
    };
    el.innerHTML = walk(el, false);
  }

  /* ---------- motion per mount ---------- */
  function motion() {
    $$('[data-split]', app).forEach(split);
    if (!hasG || reduce) return;
    $$('[data-split]', app).forEach(h => {
      if (h.closest('.hx')) return;
      gsap.from($$('.line>span', h), { yPercent: 120, rotate: 5, transformOrigin: '0 100%', duration: 1.4, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: h, start: 'top 88%' } });
    });
    ScrollTrigger.batch($$('.rv', app), { start: 'top 92%', once: true, onEnter: b => gsap.from(b, { y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: .09, clearProps: 'transform,opacity' }) });
    // image frames: curtain-style mask reveal, then gentle parallax inside the frame
    $$('.ph.clip', app).forEach(ph => {
      const img = $('img', ph);
      gsap.fromTo(ph, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: ph, start: 'top 85%' } });
      if (img) {
        gsap.fromTo(img, { scale: 1.35 }, { scale: 1.08, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: ph, start: 'top 85%' } });
        gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: ph, start: 'top bottom', end: 'bottom top', scrub: true } });
      }
    });
    // product cards + collection tiles rise in with a soft 3D tilt
    ScrollTrigger.batch($$('.pgrid .pcard, .cols .colc', app), { start: 'top 92%', once: true, onEnter: b => gsap.from(b, { y: 90, rotateX: -12, opacity: 0, transformPerspective: 900, transformOrigin: '50% 100%', duration: 1.4, ease: 'expo.out', stagger: .1, clearProps: 'transform,opacity' }) });
    // page header entrance
    const ph = $('.phead', app);
    if (ph) gsap.from($$('.phead h1 .line>span', app), { yPercent: 120, duration: 1.4, ease: 'expo.out', stagger: .06, delay: .15 });
    // hover tilt on cards
    if (fine) $$('.pcard .ph, .colc', app).forEach(el => {
      const rx = gsap.quickTo(el, 'rotationX', { duration: .8, ease: 'power3' }), ry = gsap.quickTo(el, 'rotationY', { duration: .8, ease: 'power3' });
      gsap.set(el, { transformPerspective: 1000 });
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 8); rx(-((e.clientY - r.top) / r.height - .5) * 8); });
      el.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
  }

  /* gold dust floating in the hero */
  function sparks(cv) {
    const x = cv.getContext('2d'); if (!x) { cv.remove(); return { destroy() {} }; } cv.addEventListener('contextlost', () => { dead = true; cv.style.display = 'none'; }); let w, h, raf, dead = false; const dpr = Math.min(devicePixelRatio || 1, 2);
    const P = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), r: .5 + Math.random() * 1.6, s: .02 + Math.random() * .05, a: Math.random() * 6.28, o: .2 + Math.random() * .5 }));
    const size = () => { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const ro = new ResizeObserver(size); ro.observe(cv); size();
    const tick = () => {
      if (dead) return; raf = requestAnimationFrame(tick); x.clearRect(0, 0, w, h);
      for (const p of P) { p.y -= p.s / 100; p.a += .01; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); } const px = (p.x + Math.sin(p.a) * .01) * w, py = p.y * h; x.beginPath(); x.arc(px, py, p.r, 0, 6.283); x.fillStyle = `rgba(230,203,160,${p.o * (.6 + .4 * Math.sin(p.a * 2))})`; x.fill(); }
    };
    if (!reduce) tick();
    return { destroy() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); } };
  }

  /* ---------- HOME ---------- */
  function home() {
    const desk = innerWidth > 860;
    views3d.push(sparks($('#sparks')));
    if (hasG && !reduce) {
      // OPENING: right after the loader the whole cake builds itself in ~5s, so the first screen is a finished, glowing cake
      const D = s => $$(s, app);
      gsap.set(D('.cb-s1,.cb-c1,.cb-s2,.cb-c2,.cb-s3,.cb-gan,.cb-drip,.cb-dec,.cb-pour'), { opacity: 0 });
      gsap.set('.cb-pour', { scaleY: 0, transformOrigin: '50% 0%' });
      gsap.set('.cb-gan', { scale: .2, transformOrigin: '50% 47%' });
      gsap.set('.cb-drip', { scaleY: 0, transformOrigin: '50% 0%' });
      gsap.set(D('.cb-c1,.cb-c2'), { transformOrigin: '50% 100%' });
      gsap.set('.cb-shine', { x: -200 });
      const B = .9;
      const intro = gsap.timeline({ delay: window.__ckLoaded ? .2 : 2.1 });
      intro.from('.hx-bg', { opacity: 0, scale: 1.2, duration: 2.6, ease: 'power2.out' })
        .from('.hx-stage', { scale: .9, duration: 5.5, ease: 'power2.out' }, 0)
        .from('.cb-board,.cb-glow', { y: 80, opacity: 0, duration: 1.4, ease: 'expo.out' }, .1)
        .fromTo('.cb-ghost path,.cb-ghost ellipse', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', stagger: .15 }, .2)
        .from('.hx-word span', { yPercent: 110, opacity: 0, rotateX: -70, transformPerspective: 800, duration: 2, ease: 'expo.out', stagger: .07 }, .3)
        .from('#hero h1 .line>span', { yPercent: 120, rotate: 6, transformOrigin: '0 100%', duration: 1.6, ease: 'expo.out', stagger: .09 }, .6)
        .from('.hx-copy .h-in', { y: 40, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: .1 }, 1)
        .from('.hx-ring', { scale: 0, rotate: -180, opacity: 0, duration: 1.8, ease: 'expo.out' }, 1)
        .from('.hx-meta', { opacity: 0, duration: 1.2 }, 1.4)
        // sponge, cream, sponge, cream, sponge
        .fromTo('.cb-s1', { y: -620, opacity: 1 }, { y: 0, opacity: 1, duration: .7, ease: 'bounce.out' }, B)
        .fromTo('.cb-c1', { scaleY: 0, opacity: 1 }, { scaleY: 1, opacity: 1, duration: .25, ease: 'back.out(2.5)' }, B + .55)
        .fromTo('.cb-s2', { y: -620, opacity: 1 }, { y: 0, opacity: 1, duration: .6, ease: 'bounce.out' }, B + .7)
        .fromTo('.cb-c2', { scaleY: 0, opacity: 1 }, { scaleY: 1, opacity: 1, duration: .25, ease: 'back.out(2.5)' }, B + 1.2)
        .fromTo('.cb-s3', { y: -620, opacity: 1 }, { y: 0, opacity: 1, duration: .6, ease: 'bounce.out' }, B + 1.35)
        // chocolate pour, ganache spreads, drips run down
        .to('.cb-pour', { opacity: 1, duration: .01 }, B + 1.95)
        .to('.cb-pour', { scaleY: 1, duration: .3, ease: 'power2.in' }, B + 1.95)
        .to('.cb-gan', { opacity: 1, duration: .01 }, B + 2.2)
        .to('.cb-gan', { scale: 1, duration: .45, ease: 'power2.out' }, B + 2.2)
        .to('.cb-drip', { opacity: 1, duration: .01 }, B + 2.45)
        .to('.cb-drip', { scaleY: 1, duration: .7, ease: 'power1.out', stagger: { each: .012, from: 'center' } }, B + 2.45)
        .to('.cb-pour', { scaleY: 0, transformOrigin: '50% 100%', duration: .25, ease: 'power2.in' }, B + 2.7)
        .to('.cb-ghost', { opacity: 0, duration: .4 }, B + 2.6)
        // decoration rains onto the top
        .fromTo('.cb-dec', { y: -520, rotate: () => gsap.utils.random(-120, 120), opacity: 1 }, { y: 0, rotate: 0, opacity: 1, duration: .6, ease: 'bounce.out', stagger: .05 }, B + 3.05)
        // finishing light sweep + a soft "ta-da" pulse of the spotlight
        .to('.cb-shine', { x: 700, duration: .9, ease: 'power2.inOut' }, B + 4.05)
        .fromTo('.hx-stage', { scale: 1 }, { scale: 1.035, duration: .45, yoyo: true, repeat: 1, ease: 'sine.inOut' }, B + 4.05)
        .set('.cb-pour', { transformOrigin: '50% 0%' });
      window.__ckLoaded = true;

      // SCROLL STORY: the finished cake rewinds, then rebuilds step by step with the story text
      const hxn = $('#hxn'), bar = $('#hxbar'), hxSteps = D('.hx-step');
      const IR = { immediateRender: false };
      const st = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#hero', start: 'top top', end: desk ? '+=440%' : '+=380%', pin: true, scrub: 1, anticipatePin: 1,
        onUpdate: s => { if (intro.progress() < 1) intro.progress(1); const p = s.progress, k = p < .1 ? 0 : p < .42 ? 1 : p < .64 ? 2 : 3; hxn.textContent = '0' + k; gsap.set(bar, { scaleX: p }); hxSteps.forEach((el, i) => el.classList.toggle('live', p > .9 && i === 3)); } } });
      const drop = (sel, at) => st.fromTo(sel, { y: -620, opacity: 1 }, { y: 0, opacity: 1, ease: 'bounce.out', duration: .55, ...IR }, at);
      const cream = (sel, at) => st.fromTo(sel, { scaleY: 0, opacity: 1 }, { scaleY: 1, opacity: 1, ease: 'back.out(2)', duration: .3, ...IR }, at);
      const stepIn = (i, at) => st.fromTo(hxSteps[i], { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, ease: 'power3.out', duration: .35, ...IR }, at);
      const stepOut = (i, at) => st.fromTo(hxSteps[i], { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -60, ease: 'power2.in', duration: .3, ...IR }, at);
      st.fromTo('.hx-copy', { y: 0, autoAlpha: 1 }, { y: -120, autoAlpha: 0, ease: 'power2.in', duration: .25, ...IR }, 0)
        .fromTo('.hx-word', { opacity: 1 }, { opacity: .35, duration: .4, ...IR }, 0)
        // rewind: decoration lifts off, chocolate draws back, layers rise away
        .fromTo('.cb-dec', { y: 0, opacity: 1 }, { y: -520, opacity: 0, ease: 'power2.in', duration: .3, stagger: { each: .01, from: 'random' }, ...IR }, 0)
        .fromTo('.cb-drip', { scaleY: 1 }, { scaleY: 0, ease: 'power2.in', duration: .25, ...IR }, .15)
        .fromTo('.cb-gan', { scale: 1, opacity: 1 }, { scale: .2, opacity: 0, ease: 'power2.in', duration: .2, ...IR }, .3)
        .fromTo('.cb-s3', { y: 0, opacity: 1 }, { y: -620, opacity: 1, ease: 'power2.in', duration: .2, ...IR }, .4)
        .fromTo('.cb-c2', { scaleY: 1 }, { scaleY: 0, duration: .08, ...IR }, .5)
        .fromTo('.cb-s2', { y: 0, opacity: 1 }, { y: -620, opacity: 1, ease: 'power2.in', duration: .2, ...IR }, .52)
        .fromTo('.cb-c1', { scaleY: 1 }, { scaleY: 0, duration: .08, ...IR }, .62)
        .fromTo('.cb-ghost', { opacity: 0 }, { opacity: .35, duration: .3, ...IR }, .4);
      stepIn(0, .7);
      cream('.cb-c1', .85); drop('.cb-s2', 1.1); cream('.cb-c2', 1.6); drop('.cb-s3', 1.85);
      stepOut(0, 2.4); stepIn(1, 2.75);
      st.fromTo('.cb-pour', { scaleY: 0, opacity: 1, transformOrigin: '50% 0%' }, { scaleY: 1, opacity: 1, ease: 'power2.in', duration: .35, ...IR }, 2.7)
        .fromTo('.cb-gan', { scale: .2, opacity: 1 }, { scale: 1, opacity: 1, ease: 'power2.out', duration: .5, ...IR }, 3)
        .fromTo('.cb-drip', { scaleY: 0, opacity: 1 }, { scaleY: 1, opacity: 1, ease: 'power1.out', duration: .6, stagger: { each: .02, from: 'center' }, ...IR }, 3.3)
        .fromTo('.cb-pour', { scaleY: 1, transformOrigin: '50% 100%' }, { scaleY: 0, ease: 'power2.in', duration: .3, ...IR }, 3.55)
        .fromTo('.cb-ghost', { opacity: .35 }, { opacity: 0, duration: .3, ...IR }, 3.6);
      stepOut(1, 3.95); stepIn(2, 4.3);
      st.fromTo('.cb-dec', { y: -520, rotate: () => gsap.utils.random(-90, 90), opacity: 1 }, { y: 0, rotate: 0, opacity: 1, ease: 'bounce.out', duration: .5, stagger: .07, ...IR }, 4.35);
      st.fromTo('.cb-shine', { x: -200 }, { x: 700, ease: 'power2.inOut', duration: .6, ...IR }, 5.55)
        .to('.hx-stage', { scale: 1.04, ease: 'power2.inOut', duration: .6 }, 5.55);
      stepOut(2, 5.65); stepIn(3, 6);
      st.to({}, { duration: .6 });

      // mouse: cake tilts in 3D, outline word and ring drift the other way
      if (fine) {
        const rx = gsap.quickTo('.hx-tilt', 'y', { duration: 1.2, ease: 'power3' }), ry = gsap.quickTo('.hx-tilt', 'x', { duration: 1.2, ease: 'power3' });
        const wx = gsap.quickTo('.hx-word', 'x', { duration: 1.6, ease: 'power3' }), gx = gsap.quickTo('.hx-ring', 'x', { duration: 1.4, ease: 'power3' }), gy = gsap.quickTo('.hx-ring', 'y', { duration: 1.4, ease: 'power3' });
        $('#hero').addEventListener('pointermove', e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; ry(x * 18); rx(y * 12); wx(x * -60); gx(x * 30); gy(y * 30); });
      }

      // marquee that speeds up and reverses with scroll velocity
      const tr = $('.marq .tr'); let xPos = 0, dir = -1;
      const half = () => tr.scrollWidth / 2;
      const mq = () => { xPos += dir * (0.6 + Math.abs(vel) * 0.004); if (xPos < -half()) xPos += half(); if (xPos > 0) xPos -= half(); gsap.set(tr, { x: xPos }); vel *= .92; };
      let vel = 0; gsap.ticker.add(mq); views3d.push({ destroy: () => gsap.ticker.remove(mq) });
      ScrollTrigger.create({ trigger: '.marq', start: 'top bottom', end: 'bottom top', onUpdate: s => { vel = s.getVelocity(); dir = s.direction > 0 ? -1 : 1; } });

      // counters
      $$('.cnt').forEach(c => { const o = { v: 0 }; gsap.to(o, { v: +c.dataset.to, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 90%' }, onUpdate: () => c.textContent = Math.round(o.v) + (c.dataset.suf || '') }); });

      // signature: horizontal storytelling (desktop), native swipe on mobile
      const track = $('.sig .track');
      if (desk) {
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        const hz = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.sig', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: s => gsap.set('.sig .progress i', { scaleX: s.progress }) } });
        $$('.pcard', track).forEach((c, i) => gsap.fromTo($('img', c), { xPercent: -8, scale: 1.15 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: hz, start: 'left right', end: 'right left', scrub: true } }));
        gsap.from($$('.pcard', track), { y: 120, opacity: 0, stagger: .1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.sig', start: 'top 70%' } });
      }

      // layered story: each picture wipes up over the last, numbers roll
      const layers = $$('.story .layer'), steps = $$('.steps3 .s'), n = $('#storyN');
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.story', start: 'top top', end: '+=220%', pin: true, scrub: 1, onUpdate: s => { const k = Math.min(2, Math.floor(s.progress * 2.999)); if (k !== tl._k) { tl._k = k; stepTo(k); } } } });
      tl._k = 0;
      layers.forEach((l, i) => { gsap.set($('img', l), { scale: 1.25 }); tl.to($('img', l), { scale: 1, ease: 'none', duration: 1 }, i); if (i) tl.fromTo(l, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 1 }, i - .5); });
      function stepTo(k) {
        steps.forEach((s, i) => gsap.to(s, { autoAlpha: i === k ? 1 : 0, y: i === k ? 0 : (i < k ? -30 : 30), duration: .8, ease: 'expo.out', overwrite: true }));
        gsap.fromTo(n, { yPercent: 100 }, { yPercent: 0, duration: .8, ease: 'expo.out' }); n.textContent = '0' + (k + 1);
      }

      // floating collage
      $$('.fl').forEach(f => gsap.fromTo(f, { yPercent: -(+f.dataset.sp) }, { yPercent: +f.dataset.sp, ease: 'none', scrollTrigger: { trigger: '.cta-custom', start: 'top bottom', end: 'bottom top', scrub: true } }));
      gsap.from('.collage .ph', { clipPath: 'inset(100% 0 0 0)', stagger: .15, duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.collage', start: 'top 75%' } });

      // statement words light up
      const big = $('#bigText');
      big.innerHTML = big.textContent.split(' ').map(w => `<span class="w">${esc(w)}</span>`).join(' ');
      gsap.to($$('.w', big), { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: big, start: 'top 78%', end: 'bottom 45%', scrub: true } });

      // final: image zooms out of a small window to full bleed
      gsap.fromTo('.final .bgimg', { clipPath: 'inset(18% 26% 18% 26% round 400px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.final', start: 'top 90%', end: 'top 10%', scrub: true } });
      gsap.fromTo('.final .bgimg img', { scale: 1.4 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true } });
      $$('.colc').forEach((c, i) => gsap.fromTo($('img', c), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } }));
    } else { const b = $('#bigText'); if (b) b.style.opacity = 1; }
    if (!desk) { const h = $('.sig .hscroll'); h.style.cssText = 'overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding-bottom:10px;scrollbar-width:none'; $$('.pcard', h).forEach(c => c.style.scrollSnapAlign = 'center'); }
  }

  /* ---------- SHOP ---------- */
  function shop(catId) {
    let cat = catId || '';
    const draw = () => {
      const q = $('#q').value.trim().toLowerCase(), s = $('#sort').value;
      let list = CK.products.filter(p => (!cat || p.cats.includes(cat)) && (!q || (p.name + ' ' + p.desc + ' ' + p.cats.join(' ')).toLowerCase().includes(q)));
      if (s === 'lo') list.sort((a, b) => a.price - b.price); if (s === 'hi') list.sort((a, b) => b.price - a.price); if (s === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
      if (s === 'feat') list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      $('#pgrid').innerHTML = V.shopGrid(list);
      if (hasG && !reduce) gsap.from('#pgrid .pcard', { y: 40, opacity: 0, stagger: .05, duration: .8, ease: 'power3.out', clearProps: 'all' });
    };
    $('#catChips').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; cat = b.dataset.c; $$('#catChips .chip').forEach(x => x.classList.toggle('on', x === b)); draw(); };
    $('#q').oninput = draw; $('#sort').onchange = draw; draw();
  }

  /* ---------- PRODUCT ---------- */
  function product(id) {
    const p = prod(id); if (!p) return;
    let size = 'one', qty = 1;
    const price = () => $('#price').textContent = money(priceFor(p, size) * qty);
    $('#sizes') && ($('#sizes').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; size = b.dataset.s; $$('#sizes .chip').forEach(x => x.classList.toggle('on', x === b)); price(); });
    $('#qm').onclick = () => { qty = Math.max(1, qty - 1); $('#qv').textContent = qty; price(); };
    $('#qp').onclick = () => { qty = Math.min(20, qty + 1); $('#qv').textContent = qty; price(); };
    $('#thumbs').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('#thumbs button').forEach(x => x.classList.toggle('on', x === b));
      $('#mainimg').innerHTML = CK.im(b.dataset.src, p.cfg, p.name, true);
      if (hasG && !reduce) gsap.fromTo('#mainimg', { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 1.1, ease: 'expo.inOut' });
    };
    const opts = () => ({ size: p.unit ? null : size, flavour: $('#pfl').value, msg: ($('#pmsg')?.value || '').trim(), qty });
    $('#addCart').onclick = () => addToCart(p, opts());
    $('#waNow').onclick = () => { const o = opts(); const s = CK.sizes.find(x => x.id === o.size); wa(cartText([{ name: p.name, qty, sizeLabel: s ? s.label : p.unit, flavour: o.flavour, msg: o.msg, price: priceFor(p, o.size) }])); };
  }

  /* ---------- CART ---------- */
  function cart() {
    const draw = () => { $('#cartBody').innerHTML = V.cartBody(); badge(); };
    draw();
    $('#cartBody').onclick = e => {
      const q = e.target.closest('[data-q]'), r = e.target.closest('[data-rm]');
      if (!q && !r) { if (e.target.id === 'waCart') wa(cartText(db.cart())); return; }
      let c = db.cart();
      if (q) { const it = c.find(i => i.key === q.dataset.k); it.qty = Math.max(1, Math.min(20, it.qty + +q.dataset.q)); }
      if (r) c = c.filter(i => i.key !== r.dataset.rm);
      db.setCart(c); draw();
    };
  }

  /* ---------- validation ---------- */
  function minDate() { const d = new Date(); d.setDate(d.getDate() + (+C.leadDays || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function check(el, ok) { el.closest('.f').classList.toggle('err', !ok); return ok; }
  const rules = {
    name: v => v.trim().length >= 2,
    phone: v => /^\+?[\d\s-]{10,15}$/.test(v.trim()),
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    emailOpt: v => !v.trim() || rules.email(v),
    date: v => !!v && v >= minDate(),
    req: v => v.trim().length > 1
  };

  /* ---------- CHECKOUT ---------- */
  function checkout() {
    const f = $('#coForm'); if (!f) return cart();
    $('#c_date').min = minDate();
    const zone = () => $('#c_zone').value;
    const tot = () => { $('#coTotals').innerHTML = V.coTotals(zone()); $('#addrWrap').style.display = zone() === 'pickup' ? 'none' : ''; $('#waCo').onclick = () => wa(cartText(db.cart(), `Name: ${$('#c_name').value}\nPhone: ${$('#c_phone').value}\nArea: ${$('#c_zone').selectedOptions[0].text}\nDate: ${$('#c_date').value}\nAddress: ${$('#c_addr').value}`)); };
    $('#c_zone').onchange = tot; tot();
    f.addEventListener('submit', e => {
      e.preventDefault();
      const ok = [check($('#c_name'), rules.name($('#c_name').value)), check($('#c_phone'), rules.phone($('#c_phone').value)), check($('#c_email'), rules.email($('#c_email').value)), check($('#c_date'), rules.date($('#c_date').value)), zone() === 'pickup' || check($('#c_addr'), rules.req($('#c_addr').value))].every(Boolean);
      if (!ok) { toast('Please check the highlighted fields'); const bad = $('.f.err input,.f.err select', f); bad && bad.focus(); return; }
      const c = db.cart(); const z = C.zones.find(x => x.id === zone());
      const sub = c.reduce((a, i) => a + i.price * i.qty, 0);
      const o = { id: db.uid('CK'), created: new Date().toLocaleString(), items: c, customer: { name: $('#c_name').value.trim(), phone: $('#c_phone').value.trim(), email: $('#c_email').value.trim(), address: $('#c_addr').value.trim(), notes: $('#c_notes').value.trim() }, zone: z.id, zoneName: z.city, fee: z.fee, subtotal: sub, total: sub + z.fee, date: $('#c_date').value, payment: (f.querySelector('[name=pay]:checked') || {}).value, status: 'Pending' };
      const btn = f.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = 'Placing order…';
      setTimeout(() => { db.addOrder(o); db.setCart([]); go('order-' + o.id); }, 700);
    });
    $$('input,select,textarea', f).forEach(i => i.addEventListener('input', () => i.closest('.f')?.classList.remove('err')));
  }
  function order(id) { const o = db.orders().find(x => x.id === id); if (!o) return; $('#waOrder').onclick = () => wa(cartText(o.items, `Order ${o.id}\nName: ${o.customer.name}\nPhone: ${o.customer.phone}\nArea: ${o.zoneName}\nDate: ${o.date}\nTotal: ${money(o.total)}`)); }

  /* ---------- DESIGNER ---------- */
  const MOOD = { strawberries: 'Strawberries & cream', berries: 'Fresh berries', flowers: 'Florals', rosettes: 'Buttercream rosettes', macarons: 'Macarons', gold: 'Chocolate & gold', sprinkles: 'Sprinkles & fun', cherries: 'Cherries' };
  function design() {
    const st = { shape: 'round', tiers: 1, frost: '#f2e4d3', drip: '', top: 'strawberries' };
    const tierTxt = { 1: 'One tier', 2: 'Two tiers', 3: 'Three tiers' };
    let lastTop = st.top;
    const upd = () => {
      $('#moodT').textContent = MOOD[st.top] + (st.drip ? ' with a drip' : '');
      $('#moodS').textContent = [$('#d_size').selectedOptions[0].text.split(' (')[0], $('#d_flav').value, tierTxt[st.tiers], $('#d_msg').value.trim() ? '“' + $('#d_msg').value.trim() + '”' : ''].filter(Boolean).join(' · ');
      if (st.top !== lastTop) {
        lastTop = st.top; const m = $('#mood'); const old = $('img', m);
        const tmp = document.createElement('div'); tmp.innerHTML = CK.im('design-' + st.top + '.jpg', {}, 'Inspiration for your cake'); const ni = tmp.firstChild;
        m.insertBefore(ni, old.nextSibling);
        if (hasG && !reduce) gsap.fromTo(ni, { clipPath: 'inset(100% 0 0 0)', scale: 1.2 }, { clipPath: 'inset(0% 0 0 0)', scale: 1, duration: 1.2, ease: 'expo.inOut', onComplete: () => old.remove() }); else old.remove();
      }
    };
    $$('[data-k]').forEach(g => $$('button', g).forEach(b => b.classList.toggle('on', String(st[g.dataset.k]) === b.dataset.v)));
    $$('[data-k]').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st[g.dataset.k] = b.dataset.v; $$('button', g).forEach(x => x.classList.toggle('on', x === b)); if (g.dataset.k === 'tiers' && +b.dataset.v > 1 && !['two', 'three'].includes($('#d_size').value)) $('#d_size').value = 'large'; upd(); }));
    ['#d_flav', '#d_fill', '#d_msg', '#d_size'].forEach(s => $(s).addEventListener('input', upd));
    $('#d_date').min = minDate();
    upd();
    // image upload
    let ref = null;
    const loadImg = file => {
      if (!file || !file.type.startsWith('image/')) return toast('Please choose an image file');
      if (file.size > 8e6) return toast('That image is over 8 MB');
      const r = new FileReader(); r.onload = () => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); const k = Math.min(1, 900 / Math.max(img.width, img.height)); c.width = img.width * k; c.height = img.height * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); ref = c.toDataURL('image/jpeg', .8); $('#d_prev').src = ref; $('#d_prev').hidden = false; }; img.src = r.result; }; r.readAsDataURL(file);
    };
    $('#d_img').onchange = e => loadImg(e.target.files[0]);
    const dr = $('#drop'); ['dragover', 'dragenter'].forEach(ev => dr.addEventListener(ev, e => { e.preventDefault(); dr.classList.add('over'); })); ['dragleave', 'drop'].forEach(ev => dr.addEventListener(ev, () => dr.classList.remove('over')));
    dr.addEventListener('drop', e => { e.preventDefault(); loadImg(e.dataTransfer.files[0]); });
    // steps
    let step = 0; const N = 5;
    const val = k => {
      if (k === 3) return [check($('#d_date'), rules.date($('#d_date').value)), check($('#d_name'), rules.name($('#d_name').value)), check($('#d_phone'), rules.phone($('#d_phone').value)), check($('#d_email'), rules.emailOpt($('#d_email').value))].every(Boolean);
      return true;
    };
    const data = () => ({ event: $('#d_event').value, shape: st.shape, tiers: +st.tiers, size: $('#d_size').selectedOptions[0].text, servings: $('#d_serv').value, flavour: $('#d_flav').value, filling: $('#d_fill').value, frosting: $('#d_frost').value, frostColour: st.frost, drip: st.drip ? $(`[data-k=drip] [data-v="${st.drip}"]`).textContent : 'None', topping: $(`[data-k=top] .on`).textContent, message: $('#d_msg').value.trim(), theme: $('#d_theme').value.trim(), colours: $('#d_cols').value.trim(), description: $('#d_desc').value.trim(), date: $('#d_date').value, zone: $('#d_zone').selectedOptions[0].text, name: $('#d_name').value.trim(), phone: $('#d_phone').value.trim(), email: $('#d_email').value.trim() });
    const L = { event: 'Event', shape: 'Shape', tiers: 'Tiers', size: 'Size', servings: 'Servings', flavour: 'Flavour', filling: 'Filling', frosting: 'Frosting', drip: 'Drip', topping: 'Topping', message: 'Message', theme: 'Theme', colours: 'Colours', description: 'Description', date: 'Event date', zone: 'Delivery', name: 'Name', phone: 'Phone', email: 'Email' };
    const show = k => {
      step = k; $$('.dpane').forEach(p => p.classList.toggle('on', +p.dataset.p === k)); $$('#dsteps button').forEach(b => b.classList.toggle('on', +b.dataset.st <= k));
      $('#dPrev').disabled = k === 0; $('#dNext').innerHTML = k === N - 1 ? 'Request a quote ' + CK.arrow : 'Next ' + CK.arrow;
      if (k === N - 1) { const x = data(); $('#dzSum').innerHTML = `<dl>${Object.keys(L).filter(i => x[i] !== '' && x[i] != null).map(i => `<dt>${L[i]}</dt><dd>${esc(x[i])}</dd>`).join('')}${ref ? '<dt>Reference</dt><dd><img src="' + ref + '" alt="Reference image" style="max-height:110px;border-radius:4px"></dd>' : ''}</dl>`; }
      if (innerWidth < 860) (lenis ? lenis.scrollTo('#dzForm', { offset: -120 }) : $('#dzForm').scrollIntoView());
    };
    $('#dNext').onclick = () => {
      if (step < N - 1) { if (step === 3 && !val(3)) return toast('Please check the highlighted fields'); return show(step + 1); }
      if (!val(3)) return show(3);
      const x = data(); const req = Object.assign({ id: db.uid('CR'), created: new Date().toLocaleString(), status: 'Pending', image: ref, preview: '' }, x);
      db.addCustom(req);
      const txt = `Hello ${C.brand}! Custom cake request ${req.id}\n` + Object.keys(L).filter(i => x[i]).map(i => `${L[i]}: ${x[i]}`).join('\n') + (ref ? '\n(I have a reference image to share)' : '');
      app.innerHTML = `<header class="phead" style="min-height:70vh"><div class="wrap"><div class="kicker">Request ${esc(req.id)}</div><h1>Thank you, <em>${esc(x.name.split(' ')[0])}.</em></h1><p class="lead" style="margin-top:20px">Your custom cake request has been received. We will review your design and send you a personal quote. Nothing has been charged.</p><div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px"><button class="btn" id="waReq">Send on WhatsApp</button><a class="btn ghost" href="#shop">Back to the shop</a></div></div></header>`;
      $('#waReq').onclick = () => wa(txt); scrollTop();
    };
    $('#dPrev').onclick = () => show(Math.max(0, step - 1));
    $('#dsteps').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = +b.dataset.st; if (k > 3 && !val(3)) { show(3); return toast('Please complete your details first'); } show(k); };
    $$('input,select,textarea', $('#dzForm')).forEach(i => i.addEventListener('input', () => i.closest('.f')?.classList.remove('err')));
  }

  /* ---------- CONTACT / NEWSLETTER ---------- */
  function contact() {
    $('#ctForm').addEventListener('submit', e => {
      e.preventDefault();
      const ok = [check($('#ct_name'), rules.name($('#ct_name').value)), check($('#ct_phone'), rules.phone($('#ct_phone').value)), check($('#ct_email'), rules.emailOpt($('#ct_email').value)), check($('#ct_msg'), rules.req($('#ct_msg').value))].every(Boolean);
      if (!ok) return toast('Please check the highlighted fields');
      db.addEnq({ id: db.uid('EQ'), created: new Date().toLocaleString(), name: $('#ct_name').value.trim(), phone: $('#ct_phone').value.trim(), email: $('#ct_email').value.trim(), topic: $('#ct_topic').value, msg: $('#ct_msg').value.trim(), status: 'New' });
      e.target.reset(); toast('Thank you. Your message has been saved and we will reply soon.');
    });
  }
  $('#newsF').addEventListener('submit', e => { e.preventDefault(); const v = $('#newsE').value; if (!rules.email(v)) return toast('Please enter a valid email'); db.addNews(v.trim()); e.target.reset(); toast('You are on the list. Sweet news soon.'); });

  /* ---------- ADMIN (demo) ---------- */
  function admin() {
    const pane = $('#apane'); let tab = 0;
    const statusSel = (o, kind) => `<select data-st="${esc(o.id)}" data-kind="${kind}">${(kind === 'enq' ? ['New', 'Replied', 'Closed'] : CK.STAT).map(s => `<option ${s === o.status ? 'selected' : ''}>${s}</option>`).join('')}</select>`;
    const draw = () => {
      const O = db.orders(), R = db.custom(), E = db.enq();
      if (tab === 0) pane.innerHTML = `<div class="kpis"><div class="kpi">Orders<b>${O.length}</b></div><div class="kpi">Pending<b>${O.filter(o => o.status === 'Pending').length}</b></div><div class="kpi">Custom requests<b>${R.length}</b></div><div class="kpi">Order value<b>${money(O.filter(o => o.status !== 'Cancelled').reduce((a, o) => a + o.total, 0))}</b></div></div><p class="note" style="margin-top:20px">Newsletter subscribers: ${db.news().length}. Products: ${CK.products.length}. Categories: ${CK.categories.length}.</p>`;
      if (tab === 1) pane.innerHTML = O.length ? `<div class="tbl"><table><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Date</th><th>Total</th><th>Status</th></tr></thead><tbody>${O.map(o => `<tr><td><a class="link" style="padding:0;border:0" href="#order-${esc(o.id)}">${esc(o.id)}</a><br><small class="muted">${esc(o.created)}</small></td><td>${esc(o.customer.name)}<br><small>${esc(o.customer.phone)}<br>${esc(o.zoneName)}${o.customer.address ? ', ' + esc(o.customer.address) : ''}</small></td><td>${o.items.map(i => esc(i.name) + ' × ' + i.qty).join('<br>')}</td><td>${esc(o.date)}</td><td>${money(o.total)}</td><td>${statusSel(o, 'order')}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty"><h3>No orders yet.</h3><p>Orders placed through checkout appear here.</p></div>';
      if (tab === 2) pane.innerHTML = R.length ? `<div class="tbl"><table><thead><tr><th>Request</th><th>Customer</th><th>Cake</th><th>Preview</th><th>Status</th></tr></thead><tbody>${R.map(r => `<tr><td>${esc(r.id)}<br><small class="muted">${esc(r.created)}</small></td><td>${esc(r.name)}<br><small>${esc(r.phone)}<br>${esc(r.zone)} · ${esc(r.date)}</small></td><td>${esc(r.event)}, ${esc(r.size)}, ${r.tiers} tier<br><small>${esc(r.flavour)} · ${esc(r.filling)} · ${esc(r.topping)}${r.message ? '<br>“' + esc(r.message) + '”' : ''}${r.description ? '<br>' + esc(r.description) : ''}</small></td><td>${r.preview ? `<img src="${r.preview}" alt="" style="width:90px;border-radius:4px">` : ''}${r.image ? `<img src="${r.image}" alt="Reference" style="width:90px;border-radius:4px;margin-top:6px">` : ''}</td><td>${statusSel(r, 'custom')}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty"><h3>No custom requests yet.</h3><p>Requests from the cake designer appear here.</p></div>';
      if (tab === 3) pane.innerHTML = E.length ? `<div class="tbl"><table><thead><tr><th>From</th><th>Topic</th><th>Message</th><th>Status</th></tr></thead><tbody>${E.map(q => `<tr><td>${esc(q.name)}<br><small>${esc(q.phone)} ${esc(q.email)}</small></td><td>${esc(q.topic)}<br><small class="muted">${esc(q.created)}</small></td><td>${esc(q.msg)}</td><td>${statusSel(q, 'enq')}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty"><h3>No enquiries yet.</h3><p>Messages from the contact page appear here.</p></div>';
      if (tab === 4) pane.innerHTML = `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px"><button class="btn sm" id="pAdd">Add product</button><button class="btn ghost sm" id="pReset">Reset catalogue</button></div><div class="tbl"><table><thead><tr><th>Name</th><th>Categories</th><th>Base price</th><th>Availability</th><th>Featured</th><th></th></tr></thead><tbody>${CK.products.map((p, i) => `<tr><td><input data-pi="${i}" data-f="name" value="${esc(p.name)}"><br><input data-pi="${i}" data-f="desc" value="${esc(p.desc)}" style="margin-top:6px;width:100%"></td><td>${CK.categories.map(c => `<label style="display:block;white-space:nowrap"><input type="checkbox" data-pi="${i}" data-cat="${esc(c.id)}" ${p.cats.includes(c.id) ? 'checked' : ''} style="min-height:0"> ${esc(c.name)}</label>`).join('')}</td><td><input type="number" min="0" step="50" data-pi="${i}" data-f="price" value="${p.price}" style="width:110px"></td><td><select data-pi="${i}" data-f="stock">${Object.keys(CK.stockTxt).map(k => `<option value="${k}" ${p.stock === k ? 'selected' : ''}>${CK.stockTxt[k]}</option>`).join('')}</select></td><td><input type="checkbox" data-pi="${i}" data-f="featured" ${p.featured ? 'checked' : ''} style="min-height:0"></td><td><label class="btn ghost sm" style="cursor:pointer">Photo<input type="file" accept="image/*" data-pimg="${i}" class="sr"></label> <button class="rm" data-pdel="${i}">Delete</button></td></tr>`).join('')}</tbody></table></div><p class="note">Photos uploaded here are stored in this browser for preview. In production they go to image storage.</p>`;
      if (tab === 5) pane.innerHTML = `<div class="tbl"><table><thead><tr><th>Id</th><th>Name</th><th>Description</th></tr></thead><tbody>${CK.categories.map((c, i) => `<tr><td>${esc(c.id)}</td><td><input data-ci="${i}" data-f="name" value="${esc(c.name)}"></td><td><input data-ci="${i}" data-f="blurb" value="${esc(c.blurb)}" style="width:100%"></td></tr>`).join('')}</tbody></table></div><button class="btn sm" id="cAdd" style="margin-top:16px">Add category</button>`;
      if (tab === 6) pane.innerHTML = `<form id="setF" class="form" style="max-width:760px"><div class="f"><label for="s_wa">WhatsApp number</label><input id="s_wa" value="${esc(C.whatsapp)}" placeholder="923001234567"></div><div class="f"><label for="s_ph">Phone (display)</label><input id="s_ph" value="${esc(C.phone)}"></div><div class="f"><label for="s_em">Email</label><input id="s_em" type="email" value="${esc(C.email)}"></div><div class="f"><label for="s_ig">Instagram URL</label><input id="s_ig" value="${esc(C.instagram)}"></div><div class="f"><label for="s_ld">Minimum lead days</label><input id="s_ld" type="number" min="0" value="${C.leadDays}"></div><div class="full"><span class="olabel">Delivery zones & fees</span>${C.zones.map((z, i) => `<div style="display:flex;gap:10px;margin-bottom:8px" class="f"><input data-zi="${i}" data-f="city" value="${esc(z.city)}"><input data-zi="${i}" data-f="fee" type="number" min="0" step="50" value="${z.fee}" style="max-width:140px"></div>`).join('')}</div><div class="full"><button class="btn" type="submit">Save settings</button></div></form>`;
    };
    $('#atabs').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; tab = +b.dataset.a; $$('#atabs .chip').forEach(x => x.classList.toggle('on', x === b)); draw(); };
    pane.addEventListener('change', e => {
      const t = e.target;
      if (t.dataset.st) { db.updOrder(t.dataset.st, { status: t.value }, t.dataset.kind); toast('Status updated to ' + t.value); }
      if (t.dataset.pi != null) { const p = CK.products[+t.dataset.pi]; if (t.dataset.cat) { p.cats = t.checked ? [...new Set([...p.cats, t.dataset.cat])] : p.cats.filter(c => c !== t.dataset.cat); } else if (t.dataset.f === 'featured') p.featured = t.checked; else if (t.dataset.f === 'price') p.price = Math.max(0, +t.value || 0); else p[t.dataset.f] = t.value; db.saveProducts(); toast('Product saved'); }
      if (t.dataset.ci != null) { CK.categories[+t.dataset.ci][t.dataset.f] = t.value; db.saveCats(); toast('Category saved'); }
      if (t.dataset.pimg != null) { const f = t.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); const k = Math.min(1, 1000 / Math.max(img.width, img.height)); c.width = img.width * k; c.height = img.height * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); CK.uploads = CK.uploads || {}; const name = 'upload-' + Date.now() + '.jpg'; const p = CK.products[+t.dataset.pimg]; p.photoData = c.toDataURL('image/jpeg', .82); db.saveProducts(); toast('Photo saved for ' + p.name); }; img.src = r.result; }; r.readAsDataURL(f); }
    });
    pane.addEventListener('click', e => {
      const t = e.target;
      if (t.id === 'pAdd') { CK.products.unshift({ id: 'new-cake-' + Date.now().toString(36), name: 'New cake', cats: ['signature'], price: 4000, stock: 'in', desc: 'Short description', long: 'Full description', photo: [], cfg: { top: 'rosettes' } }); db.saveProducts(); draw(); toast('Product added. Edit its details below.'); }
      if (t.id === 'pReset') { db.resetCatalog(); draw(); toast('Catalogue reset to the original demo data'); }
      if (t.dataset.pdel != null) { const p = CK.products[+t.dataset.pdel]; modal(`<h3>Delete ${esc(p.name)}?</h3><p class="muted" style="margin-top:10px">This removes it from the shop in this browser.</p><button class="btn sm" id="pDelOk">Delete product</button>`); $('#pDelOk').onclick = () => { CK.products.splice(+t.dataset.pdel, 1); db.saveProducts(); $('#modal').classList.remove('on'); draw(); toast('Product deleted'); }; }
      if (t.id === 'cAdd') { const n = CK.categories.length + 1; CK.categories.push({ id: 'category-' + n, name: 'New category', blurb: 'Describe this collection', cfg: {} }); db.saveCats(); draw(); }
    });
    pane.addEventListener('submit', e => {
      e.preventDefault();
      C.whatsapp = $('#s_wa').value.replace(/\D/g, ''); C.phone = $('#s_ph').value.trim(); C.email = $('#s_em').value.trim(); C.instagram = /^https:\/\//.test($('#s_ig').value.trim()) ? $('#s_ig').value.trim() : ''; C.leadDays = Math.max(0, +$('#s_ld').value || 0);
      $$('[data-zi]').forEach(i => { const z = C.zones[+i.dataset.zi]; if (i.dataset.f === 'fee') z.fee = Math.max(0, +i.value || 0); else z.city = i.value.trim() || z.city; });
      db.saveCfg(); toast('Settings saved');
    });
    draw();
  }

  /* ---------- router + cinematic page transitions ---------- */
  const ROUTES = {
    home: [() => V.home(), home, 'Made for sweet moments'], shop: [() => V.shop(), () => shop(), 'Shop'], collections: [() => V.collections(), null, 'Collections'],
    design: [() => V.design(), design, 'Design your cake'], cart: [() => V.cart(), cart, 'Cart'], checkout: [() => V.checkout(), checkout, 'Checkout'],
    about: [() => V.about(), null, 'Our story'], contact: [() => V.contact(), contact, 'Contact'], faq: [() => V.faq(), null, 'FAQ'], journal: [() => V.journal(), null, 'Journal'],
    privacy: [() => V.policy('privacy'), null, 'Privacy policy'], terms: [() => V.policy('terms'), null, 'Terms & conditions'], 'delivery-policy': [() => V.policy('delivery-policy'), null, 'Delivery policy'], refunds: [() => V.policy('refunds'), null, 'Cancellation & refunds'],
    admin: [() => V.admin(), admin, 'Admin']
  };
  function resolve(h) {
    if (ROUTES[h]) return ROUTES[h];
    let m;
    if ((m = h.match(/^p-(.+)$/))) { const p = prod(m[1]); return [() => V.product(m[1]), () => product(m[1]), p ? p.name : 'Product']; }
    if ((m = h.match(/^c-(.+)$/))) { const c = CK.cat(m[1]); return [() => V.shop(m[1]), () => shop(m[1]), c ? c.name : 'Collection']; }
    if ((m = h.match(/^order-(.+)$/))) return [() => V.order(m[1]), () => order(m[1]), 'Your order'];
    if ((m = h.match(/^j-(.+)$/))) return [() => V.post(m[1]), null, 'Journal'];
    if (!h) return ROUTES.home;
    return [() => V.notfound(), null, 'Not found'];
  }
  function scrollTop() { lenis ? lenis.scrollTo(0, { immediate: true }) : scrollTo(0, 0); }
  function mount(h) {
    if (hasG) ScrollTrigger.getAll().forEach(t => t.kill());
    views3d.forEach(v => v.destroy()); views3d = [];
    const r = resolve(h);
    app.innerHTML = r[0]();
    document.title = r[2] + ' · ' + C.brand;
    scrollTop();
    $$('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + (h || 'home')));
    hdr.classList.remove('hide');
    try { r[1] && r[1](); } catch (e) { console.error(e); }
    motion();
    if (hasG) { ScrollTrigger.refresh(); setTimeout(() => ScrollTrigger.refresh(), 600); }
    badge();
  }
  let busy = false, first = true;
  function route() {
    const h = location.hash.slice(1);
    if (first || !hasG || reduce) { first = false; mount(h); return; }
    if (busy) return mount(h); busy = true;
    const cu = $('#curtain'), bars = $$('#curtain i'), sp = $('#curtain span');
    sp.textContent = resolve(h)[2];
    gsap.timeline({ onComplete: () => { busy = false; } })
      .set(cu, { visibility: 'visible' }).set(bars, { transformOrigin: 'bottom' })
      .to(bars, { scaleY: 1, duration: .7, ease: 'expo.inOut', stagger: .05 })
      .fromTo(sp, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .5, ease: 'expo.out' }, '-=.3')
      .add(() => mount(h))
      .to(sp, { opacity: 0, y: -20, duration: .35, ease: 'power2.in' }, '+=.15')
      .set(bars, { transformOrigin: 'top' })
      .to(bars, { scaleY: 0, duration: .8, ease: 'expo.inOut', stagger: .05 })
      .set(cu, { visibility: 'hidden' });
  }
  function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
  addEventListener('hashchange', route);
  CK.go = go;

  /* ---------- loader: count up, then the two panels part like a curtain ---------- */
  const ld = $('#loader');
  route();
  if (hasG && !reduce) {
    const o = { v: 0 };
    const tl = gsap.timeline({ onComplete: () => ld.remove() });
    tl.from('#loader .lg span', { yPercent: 120, duration: 1.2, ease: 'expo.out', stagger: .06 })
      .to(o, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => { $('#loader .pc').textContent = Math.round(o.v) + '%'; gsap.set('#loader .ln i', { scaleX: o.v / 100 }); } }, .1)
      .to('#loader .lw', { y: -30, opacity: 0, duration: .6, ease: 'power3.in' }, '+=.1')
      .to('#loader .pn.t', { yPercent: -100, duration: 1.2, ease: 'expo.inOut' }, '-=.1')
      .to('#loader .pn.b', { yPercent: 100, duration: 1.2, ease: 'expo.inOut' }, '<');
  } else { ld.remove(); }
})();
