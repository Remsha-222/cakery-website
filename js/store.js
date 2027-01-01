/* CAKERY — browser storage layer.
   In this front-end build, cart, orders, custom requests and admin edits live in
   localStorage (this browser only). Swap these functions for API calls when the
   backend is connected; the rest of the app only talks to CK.db. */
(function () {
  const K = { cart: 'ck_cart', orders: 'ck_orders', custom: 'ck_custom', enq: 'ck_enq', prods: 'ck_products', cats: 'ck_cats', cfg: 'ck_cfg', news: 'ck_news', draft: 'ck_draft' };
  const mem = {};
  function get(k, d) { try { const v = localStorage.getItem(k); return v == null ? (mem[k] ?? d) : JSON.parse(v); } catch (e) { return mem[k] ?? d; } }
  function set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }

  const baseProducts = JSON.parse(JSON.stringify(CK.products));
  const baseCats = JSON.parse(JSON.stringify(CK.categories));
  const baseCfg = JSON.parse(JSON.stringify(CK.config));

  CK.products = get(K.prods, null) || CK.products;
  CK.categories = get(K.cats, null) || CK.categories;
  Object.assign(CK.config, get(K.cfg, {}));

  const uid = (p) => p + '-' + Date.now().toString(36).slice(-4).toUpperCase() + Math.random().toString(36).slice(2, 4).toUpperCase();

  CK.db = {
    K, get, set, uid,
    cart: () => get(K.cart, []),
    setCart: (c) => { set(K.cart, c); document.dispatchEvent(new CustomEvent('cart')); },
    orders: () => get(K.orders, []),
    addOrder: (o) => { const a = get(K.orders, []); a.unshift(o); set(K.orders, a); },
    updOrder: (id, patch, kind) => { const key = kind === 'custom' ? K.custom : kind === 'enq' ? K.enq : K.orders; const a = get(key, []); const o = a.find(x => x.id === id); if (o) Object.assign(o, patch); set(key, a); },
    custom: () => get(K.custom, []),
    addCustom: (o) => { const a = get(K.custom, []); a.unshift(o); set(K.custom, a); },
    enq: () => get(K.enq, []),
    addEnq: (o) => { const a = get(K.enq, []); a.unshift(o); set(K.enq, a); },
    news: () => get(K.news, []),
    addNews: (e) => { const a = get(K.news, []); if (!a.includes(e)) a.push(e); set(K.news, a); },
    saveProducts: () => set(K.prods, CK.products),
    saveCats: () => set(K.cats, CK.categories),
    saveCfg: () => { const o = {}; ['whatsapp', 'instagram', 'email', 'phone', 'address', 'leadDays', 'zones'].forEach(k => o[k] = CK.config[k]); set(K.cfg, o); },
    resetCatalog: () => { CK.products = JSON.parse(JSON.stringify(baseProducts)); CK.categories = JSON.parse(JSON.stringify(baseCats)); Object.assign(CK.config, JSON.parse(JSON.stringify(baseCfg))); try { [K.prods, K.cats, K.cfg].forEach(k => localStorage.removeItem(k)); } catch (e) { } [K.prods, K.cats, K.cfg].forEach(k => delete mem[k]); },
    draft: () => get(K.draft, null),
    setDraft: (d) => set(K.draft, d)
  };
})();
