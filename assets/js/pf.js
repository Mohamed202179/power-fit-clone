/* Power Fit clone — shell, catalogue, cart */
(function () {
  var CART_KEY = 'pf:cart';
  var money = function (n) { return 'LE ' + Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 }); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------------- shell ---------------- */
  var NAV = [
    ['Home', 'index.html'],
    ['Sport Supplement', 'shop.html?cat=frontpage'],
    ['Vitamins & Minerals', 'shop.html?cat=best-multi-vitamins-minerals-supplements-in-egypt-power-fit'],
    ['Food & Snacks', 'shop.html?cat=healthy-food'],
    ['Clothes & Accessories', 'shop.html?cat=clothes-accessories'],
    ['Brands', 'shop.html?view=brands'],
    ['Bundle offers', 'shop.html?cat=bundle'],
    ['Special Offers', 'shop.html?cat=offer']
  ];
  var GOALS = [['Bulk up', 'bulking'], ['Get shredded', 'shreding'], ['Stay lean', 'maintain'], ['Train harder', 'best-pre-workout-supplements-in-egypt-power-fit']];

  function shell() {
    var path = location.pathname.split('/').pop() || 'index.html';
    var bar = ['Free shipping on orders above 4000 EGP', 'Free shipping on orders above 4000 EGP', 'Free shipping on orders above 4000 EGP'];
    var barHtml = '';
    for (var r = 0; r < 2; r++) bar.forEach(function (t) { barHtml += '<span class="pf-bar__item">' + t + '</span>'; });

    var header = document.createElement('div');
    header.innerHTML =
      '<div class="pf-bar"><div class="pf-bar__track">' + barHtml + '</div></div>' +
      '<header class="pf-hdr"><div class="pf-hdr__inner">' +
        '<button class="pf-icon pf-burger" type="button" data-open="menu" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>' +
        '<a class="pf-hdr__logo" href="index.html"><img src="assets/img/logo.png" alt="Power Fit Supplements"></a>' +
        '<nav class="pf-hdr__nav" aria-label="Main menu" style="display:none">' + NAV.map(function (n) {
          var active = (n[1].split('?')[0] === path) ? ' class="is-active"' : '';
          return '<a href="' + n[1] + '"' + active + '>' + n[0] + '</a>';
        }).join('') + '</nav>' +
        '<div class="pf-hdr__actions">' +
          '<button class="pf-icon" type="button" data-open="search" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></button>' +
          '<a class="pf-icon" href="account.html" aria-label="Account"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg></a>' +
          '<button class="pf-cart-btn" type="button" data-open="cart" aria-label="Cart">' +
            '<span class="pf-cart-btn__count"><svg class="pf-icon" viewBox="0 0 24 24" style="stroke:#fff"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 016 0"/></svg><span data-cart-count>0</span></span>' +
            '<span class="pf-cart-btn__label"><span>Cart</span><b data-cart-total>LE 0</b></span>' +
          '</button>' +
        '</div></div>' +
        '<div class="pf-mega" data-mega><div class="pf-mega__grid">' +
          '<div><h4>Shop by goal</h4>' + GOALS.map(function (g) { return '<a href="shop.html?cat=' + g[1] + '">' + g[0] + '</a>'; }).join('') + '</div>' +
          '<div><h4>Categories</h4>' + NAV.slice(1, 6).map(function (n) { return '<a href="' + n[1] + '">' + n[0] + '</a>'; }).join('') + '</div>' +
          '<div><h4>Offers</h4><a href="shop.html?cat=bundle">Bundle offers</a><a href="shop.html?cat=offer">Special offers</a><a href="stores.html">Our stores</a><a href="about.html">About us</a><a href="contact.html">Contact</a></div>' +
          '<a class="pf-mega__promo" href="shop.html?cat=bundle"><img src="assets/img/products/' + 'now-omega-3-30-softgels-heart-brain-joint-health-in-power-fit-supplements-egypt' + '.webp" alt=""><span><strong>Bundle &amp; save</strong><span style="font-size:1.25rem;color:rgba(255,255,255,.7)">Stack up and pay less</span></span></a>' +
        '</div></div>' +
      '</header>';
    document.body.insertBefore(header, document.body.firstChild);

    var footer = document.createElement('footer');
    footer.className = 'pf-foot';
    footer.innerHTML =
      '<div class="pf-wrap"><div class="pf-foot__grid">' +
        '<div class="pf-foot__about"><img src="assets/img/logo.png" alt="Power Fit Supplements">' +
          '<p>Power Fit Supplements Egypt — 100% original protein, creatine, pre-workout, mass gainers and vitamins. Inspect before you pay, 2-3 day delivery across Egypt.</p></div>' +
        '<div><h4>Information</h4><a href="about.html">About us</a><a href="contact.html">Contact</a><a href="stores.html">Our stores</a><a href="delivery-return.html">Shipping &amp; returns</a><a href="terms.html">Terms of service</a><a href="privacy.html">Privacy policy</a></div>' +
        '<div><h4>Shop by goal</h4>' + GOALS.map(function (g) { return '<a href="shop.html?cat=' + g[1] + '">' + g[0] + '</a>'; }).join('') + '<a href="shop.html">All products</a></div>' +
        '<div><h4>Get deals first</h4><p style="color:rgba(255,255,255,.65);font-size:1.35rem;margin:0">Sign up for invitation to events &amp; launches.</p>' +
          '<form class="pf-news" data-news><input type="email" required placeholder="Enter your email" aria-label="Email"><button class="pf-btn pf-btn--yellow" type="submit">Sign up</button></form>' +
          '<div style="margin-top:1.6rem"><a href="https://wa.me/201000000000" target="_blank" rel="noopener">WhatsApp support</a></div></div>' +
      '</div>' +
      '<div class="pf-foot__bottom"><span>© <span data-year></span> Power Fit Supplements Egypt. All rights reserved.</span>' +
        '<div class="pf-pay"><span>VISA</span><span>MASTERCARD</span><span>CASH ON DELIVERY</span><span>VALU</span><span>INSTAPAY</span></div></div>' +
      '</div>';
    document.body.appendChild(footer);

    var extra = document.createElement('div');
    extra.innerHTML =
      '<a class="pf-wa" href="https://wa.me/201000000000" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-8.6 15L2 22l5.1-1.3A10 10 0 1012 2zm5 14c-.2.6-1.2 1.1-1.7 1.1-.4 0-1 0-1.7-.3a12 12 0 01-5.6-4.9c-.4-.7-.6-1.3-.6-1.8 0-.5.4-1.4 1-1.7.2-.1.4-.1.6-.1h.4c.2 0 .4 0 .6.5l.7 1.6c0 .2 0 .3-.1.5l-.4.5c-.1.2-.2.3 0 .6.5.9 1.4 1.8 2.4 2.3.3.1.4.1.6-.1l.6-.7c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.2.1.7-.1 1.3z"/></svg></a>' +
      '<div class="pf-scrim" data-scrim></div>' +
      '<div class="pf-search" data-search><form onsubmit="return false"><input type="search" placeholder="Search products, brands…" aria-label="Search"><button class="pf-btn pf-btn--yellow" type="submit">Search</button></form><div class="pf-search__hint">Press Enter to search the full catalogue</div></div>' +
      '<aside class="pf-drawer" data-cart><div class="pf-drawer__head"><h3>Your cart</h3><button class="pf-icon" type="button" data-close aria-label="Close"><svg viewBox="0 0 24 24" style="stroke:#111"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
        '<div class="pf-drawer__body" data-cart-body></div>' +
        '<div class="pf-drawer__foot"><div style="display:flex;justify-content:space-between;font-size:1.5rem"><span>Subtotal</span><b data-cart-total>LE 0</b></div>' +
        '<a class="pf-btn pf-btn--yellow" href="cart.html">View cart</a><a class="pf-btn pf-btn--dark" href="checkout.html">Checkout</a></div></aside>' +
      '<div class="pf-modal" data-modal><div class="pf-modal__box"><button class="pf-modal__close" type="button" data-close aria-label="Close">×</button>' +
        '<div class="pf-modal__art"><img src="assets/img/products/' + 'optimum-nutrition-creatine-300g-60-servings-strength-power-muscle-recovery-support-in' + '.webp" alt=""></div>' +
        '<div class="pf-modal__body"><h2>You are invited</h2><p>Sign-up for invitation to events &amp; launches</p>' +
        '<form data-news><input type="email" required placeholder="Enter your email" aria-label="Email"><button class="pf-btn pf-btn--outline" type="submit">Sign up</button></form></div></div></div>' +
      '<div class="pf-toast" data-toast></div>';
    document.body.appendChild(extra);

    $$('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });
    $$('[data-news]').forEach(function (f) {
      f.addEventListener('submit', function (e) { e.preventDefault(); toast('Thanks — you are on the list.'); f.reset(); closeAll(); });
    });

    /* open/close */
    var mega = $('[data-mega]');
    var burger = $('.pf-burger');
    var megaTimer;
    function closeAll() {
      $$('.pf-drawer.is-open,.pf-search.is-open,.pf-modal.is-open,.pf-scrim.is-open,.pf-mega.is-open').forEach(function (n) { n.classList.remove('is-open'); });
    }
    window.pfClose = closeAll;
    document.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-open]');
      if (opener) {
        e.preventDefault();
        var what = opener.getAttribute('data-open');
        closeAll();
        if (what === 'cart') { renderCart(); $('[data-cart]').classList.add('is-open'); $('[data-scrim]').classList.add('is-open'); }
        if (what === 'search') { $('[data-search]').classList.add('is-open'); setTimeout(function () { var i = $('[data-search] input'); if (i) i.focus(); }, 120); }
        if (what === 'menu') { mega.classList.toggle('is-open'); }
        if (what === 'modal') { $('[data-modal]').classList.add('is-open'); }
        return;
      }
      if (e.target.closest('[data-close]') || e.target.hasAttribute('data-scrim')) closeAll();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

    /* mega menu on hover + click */
    var navEl = $('.pf-hdr__nav');
    if (navEl && mega) {
      navEl.addEventListener('mouseenter', function () { clearTimeout(megaTimer); mega.classList.add('is-open'); });
      $('.pf-hdr').addEventListener('mouseleave', function () { megaTimer = setTimeout(function () { mega.classList.remove('is-open'); }, 220); });
      mega.addEventListener('mouseenter', function () { clearTimeout(megaTimer); });
      mega.addEventListener('mouseleave', function () { megaTimer = setTimeout(function () { mega.classList.remove('is-open'); }, 220); });
      $$('.pf-hdr__nav a')[0].addEventListener('focus', function () { mega.classList.add('is-open'); });
    }
    burger && burger.addEventListener('click', function () { mega.classList.toggle('is-open'); });

    /* search submit */
    var sf = $('[data-search] form');
    if (sf) sf.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = $('[data-search] input').value.trim();
      if (q) location.href = 'search.html?q=' + encodeURIComponent(q);
    });

    /* newsletter modal once per session */
    try {
      if (!sessionStorage.getItem('pf:modal')) {
        setTimeout(function () { $('[data-modal]').classList.add('is-open'); sessionStorage.setItem('pf:modal', '1'); }, 6000);
      }
    } catch (err) {}

    renderCart();
  }

  function toast(msg) {
    var t = $('[data-toast]');
    if (!t) return;
    t.textContent = msg; t.classList.add('is-open');
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('is-open'); }, 2200);
  }

  /* ---------------- cart ---------------- */
  function cart() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; } }
  function saveCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); renderCart(); }
  function addToCart(item) {
    var c = cart();
    var found = c.filter(function (x) { return x.id === item.id; })[0];
    if (found) found.qty += 1; else c.push({ id: item.id, name: item.name, price: item.price, img: item.img, qty: 1 });
    saveCart(c); toast('Added to cart');
  }
  function renderCart() {
    var c = cart();
    var total = c.reduce(function (s, x) { return s + x.price * x.qty; }, 0);
    var count = c.reduce(function (s, x) { return s + x.qty; }, 0);
    $$('[data-cart-count]').forEach(function (n) { n.textContent = count; });
    $$('[data-cart-total]').forEach(function (n) { n.textContent = money(total); });
    var body = $('[data-cart-body]');
    if (!body) return;
    if (!c.length) { body.innerHTML = '<p class="pf-empty">Your cart is empty.</p>'; return; }
    body.innerHTML = c.map(function (x) {
      return '<div class="pf-line"><img src="' + esc(x.img) + '" alt=""><div><strong>' + esc(x.name) + '</strong><span>' + money(x.price) + '</span></div>' +
        '<div class="pf-qty"><button type="button" data-dec="' + esc(x.id) + '">−</button><b>' + x.qty + '</b><button type="button" data-inc="' + esc(x.id) + '">+</button></div></div>';
    }).join('');
    $$('[data-inc]', body).forEach(function (b) { b.onclick = function () { change(b.getAttribute('data-inc'), 1); }; });
    $$('[data-dec]', body).forEach(function (b) { b.onclick = function () { change(b.getAttribute('data-dec'), -1); }; });
  }
  function change(id, d) {
    var c = cart();
    var it = c.filter(function (x) { return x.id === id; })[0];
    if (!it) return;
    it.qty += d;
    saveCart(c.filter(function (x) { return x.qty > 0; }));
  }
  window.pfCart = { cart: cart, add: addToCart, change: change, money: money };

  /* ---------------- catalogue ---------------- */
  var DATA = null;
  function load() {
    if (DATA) return Promise.resolve(DATA);
    return fetch('assets/data/catalog.json').then(function (r) { return r.json(); }).then(function (d) { DATA = d; return d; });
  }
  window.pfLoad = load;

  function card(p) {
    var off = p.compare && p.compare > p.price ? Math.round((1 - p.price / p.compare) * 100) : 0;
    return '<article class="pf-card pf-reveal">' +
      '<a class="pf-card__media" href="product.html?id=' + encodeURIComponent(p.id) + '"><img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">' +
        '<span class="pf-card__badges">' + (off ? '<span class="pf-badge pf-badge--red">-' + off + '%</span>' : '') +
        (p.tags && p.tags.indexOf('OFFER') >= 0 ? '<span class="pf-badge">OFFER</span>' : '') + '</span></a>' +
      '<div class="pf-card__body"><a class="pf-card__title" href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + '</a>' +
      '<div class="pf-card__price">' + money(p.price) + (p.compare && p.compare > p.price ? '<s>' + money(p.compare) + '</s>' : '') + '</div>' +
      '<button class="pf-card__add" type="button" data-add="' + esc(p.id) + '">Add to cart</button></div></article>';
  }
  window.pfCard = card;

  function bindAdd(root) {
    $$('[data-add]', root).forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-add');
        load().then(function (d) {
          var p = d.filter(function (x) { return x.id === id; })[0];
          if (p) addToCart(p);
        });
      };
    });
  }
  window.pfBindAdd = bindAdd;

  /* ---------------- reveal ---------------- */
  function reveal() {
    if (!('IntersectionObserver' in window)) { $$('.pf-reveal').forEach(function (n) { n.classList.add('pf-in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('pf-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -60px 0px' });
    $$('.pf-reveal:not(.pf-in)').forEach(function (n) { io.observe(n); });
  }
  window.pfReveal = reveal;

  document.addEventListener('DOMContentLoaded', function () {
    shell(); reveal();
    if (window.pfPage) window.pfPage();
  });
})();
