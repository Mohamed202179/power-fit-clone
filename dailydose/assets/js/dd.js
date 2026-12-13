/* Daily Dose — shell, catalogue, cart */
(function () {
  var CART_KEY = 'dd:cart';
  var money = function (n) { return 'LE ' + Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 }); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------------- shell ---------------- */
  var NAV = [
    ['Accessories', 'shop.html?cat=accessories'],
    ['Amino acids', 'shop.html?cat=amino-acids'],
    ['Beta-Alanine', 'shop.html?cat=beta-alanine'],
    ['Carbohydrates', 'shop.html?cat=carbohydrates'],
    ['Creatine', 'shop.html?cat=creatine'],
    ['Fat burner', 'shop.html?cat=fat-burner'],
    ['ISO protein', 'shop.html?cat=iso-protein'],
    ['L-Arginine', 'shop.html?cat=l-arginine'],
    ['L-carnitine', 'shop.html?cat=l-carnitine'],
    ['L-citrulline', 'shop.html?cat=l-citrulline'],
    ['L-Glutamine', 'shop.html?cat=l-glutamine'],
    ['Mass gainers', 'shop.html?cat=mass-gainers'],
    ['Multivitamins', 'shop.html?cat=multivitamins'],
    ['Omega3', 'shop.html?cat=omega3'],
    ['Pre workout', 'shop.html?cat=pre-workout'],
    ['Whey protein', 'shop.html?cat=whey-protein'],
    ['About us', 'about.html']
  ];
  var GOALS = [
    ['Build muscle', 'muscle'],
    ['Fat loss', 'fat'],
    ['Energy &amp; performance', 'energy'],
    ['General health', 'health'],
    ['Recovery', 'recovery']
  ];

  function shell() {
    var path = location.pathname.split('/').pop() || 'index.html';
    var line = 'Free shipping over LE 3,000 \u00b7 Cash on delivery coming soon';
    var bar = [line, line, line];
    var barHtml = '';
    for (var r = 0; r < 2; r++) bar.forEach(function (t) { barHtml += '<span class="dd-bar__item">' + t + '</span>'; });

    var header = document.createElement('div');
    header.innerHTML =
      '<div class="dd-bar"><div class="dd-bar__track">' + barHtml + '</div></div>' +
      '<header class="dd-hdr"><div class="dd-hdr__inner">' +
        '<button class="dd-icon dd-burger" type="button" data-open="menu" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>' +
        '<a class="dd-hdr__logo" href="index.html"><img src="assets/img/dd-mark.png" alt="Daily Dose"><span class="dd-hdr__word">Daily Dose</span></a>' +
        '<nav class="dd-hdr__nav" aria-label="Main menu" style="display:none">' + NAV.map(function (n) {
          var active = (n[1].split('?')[0] === path) ? ' class="is-active"' : '';
          return '<a href="' + n[1] + '"' + active + '>' + n[0] + '</a>';
        }).join('') + '</nav>' +
        '<div class="dd-hdr__actions">' +
          '<button class="dd-icon" type="button" data-open="search" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></button>' +
          '<a class="dd-icon" href="account.html" aria-label="Account"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg></a>' +
          '<button class="dd-cart-btn" type="button" data-open="cart" aria-label="Cart">' +
            '<span class="dd-cart-btn__count"><svg class="dd-icon" viewBox="0 0 24 24" style="stroke:#fff"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 016 0"/></svg><span data-cart-count>0</span></span>' +
            '<span class="dd-cart-btn__label"><span>Cart</span><b data-cart-total>LE 0</b></span>' +
          '</button>' +
        '</div></div>' +
        '<div class="dd-mega" data-mega><div class="dd-mega__grid">' +
          '<div><h4>Shop by goal</h4>' + GOALS.map(function (g) { return '<a href="shop.html?goal=' + g[1] + '">' + g[0] + '</a>'; }).join('') + '</div>' +
          '<div><h4>Categories</h4>' + NAV.slice(0, 6).map(function (n) { return '<a href="' + n[1] + '">' + n[0] + '</a>'; }).join('') + '</div>' +
          '<div><h4>More</h4>' + NAV.slice(6, 16).map(function (n) { return '<a href="' + n[1] + '">' + n[0] + '</a>'; }).join('') + '</div>' +
          '<div><h4>Daily Dose</h4><a href="about.html">About us</a><a href="stores.html">Our stores</a><a href="delivery-return.html">Shipping &amp; returns</a><a href="faqs.html">FAQ</a><a href="contact.html">Contact</a></div>' +
          '<a class="dd-mega__promo" href="shop.html?cat=creatine"><img src="assets/img/products/c793113c-8f02-476e-943b-c0f70ef538dc.webp" alt=""><span><strong>Creatine, 21 in stock</strong><span style="font-size:1.25rem;color:rgba(255,255,255,.7)">Shop the category</span></span></a>' +
        '</div></div>' +
      '</header>';
    document.body.insertBefore(header, document.body.firstChild);

    var footer = document.createElement('footer');
    footer.className = 'dd-foot';
    footer.innerHTML =
      '<div class="dd-wrap"><div class="dd-foot__grid">' +
        '<div class="dd-foot__about"><img src="assets/img/dd-mark.png" alt="Daily Dose" style="height:34px;width:auto">' +
          '<p>Daily Dose — authentic supplements for your daily goals. Everything comes from authorized distributors with clear expiry dates, fair prices and nationwide delivery across Egypt.</p></div>' +
        '<div><h4>Information</h4><a href="about.html">About us</a><a href="contact.html">Contact</a><a href="stores.html">Our stores</a><a href="faqs.html">FAQ</a><a href="delivery-return.html">Shipping &amp; returns</a><a href="terms.html">Terms &amp; conditions</a></div>' +
        '<div><h4>Shop by goal</h4>' + GOALS.map(function (g) { return '<a href="shop.html?goal=' + g[1] + '">' + g[0] + '</a>'; }).join('') + '<a href="shop.html">All products</a></div>' +
        '<div><h4>Stay in touch</h4><p style="color:rgba(255,255,255,.65);font-size:1.35rem;margin:0">New arrivals and offers, straight to your inbox.</p>' +
          '<form class="dd-news" data-news><input type="email" required placeholder="Enter your email" aria-label="Email"><button class="dd-btn dd-btn--yellow" type="submit">Sign up</button></form>' +
          '<div style="margin-top:1.6rem"><a href="https://wa.me/201090663336" target="_blank" rel="noopener">WhatsApp support</a></div></div>' +
      '</div>' +
      '<div class="dd-foot__bottom"><span>\u00a9 <span data-year></span> Daily Dose. All rights reserved.</span>' +
        '<div class="dd-pay"><span>CASH ON DELIVERY \u2014 COMING SOON</span></div></div>' +
      '</div>';
    document.body.appendChild(footer);

    var extra = document.createElement('div');
    extra.innerHTML =
      '<a class="dd-wa" href="https://wa.me/201090663336" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-8.6 15L2 22l5.1-1.3A10 10 0 1012 2zm5 14c-.2.6-1.2 1.1-1.7 1.1-.4 0-1 0-1.7-.3a12 12 0 01-5.6-4.9c-.4-.7-.6-1.3-.6-1.8 0-.5.4-1.4 1-1.7.2-.1.4-.1.6-.1h.4c.2 0 .4 0 .6.5l.7 1.6c0 .2 0 .3-.1.5l-.4.5c-.1.2-.2.3 0 .6.5.9 1.4 1.8 2.4 2.3.3.1.4.1.6-.1l.6-.7c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.2.1.7-.1 1.3z"/></svg></a>' +
      '<div class="dd-scrim" data-scrim></div>' +
      '<div class="dd-search" data-search><form onsubmit="return false"><input type="search" placeholder="Search products, brands\u2026" aria-label="Search"><button class="dd-btn dd-btn--yellow" type="submit">Search</button></form><div class="dd-search__hint">Press Enter to search the full catalogue</div></div>' +
      '<aside class="dd-drawer" data-cart><div class="dd-drawer__head"><h3>Your cart</h3><button class="dd-icon" type="button" data-close aria-label="Close"><svg viewBox="0 0 24 24" style="stroke:#111"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
        '<div class="dd-drawer__body" data-cart-body></div>' +
        '<div class="dd-drawer__foot"><div style="display:flex;justify-content:space-between;font-size:1.5rem"><span>Subtotal</span><b data-cart-total>LE 0</b></div>' +
        '<a class="dd-btn dd-btn--yellow" href="cart.html">View cart</a><a class="dd-btn dd-btn--dark" href="checkout.html">Checkout</a></div></aside>' +
      '<div class="dd-modal" data-modal><div class="dd-modal__box"><button class="dd-modal__close" type="button" data-close aria-label="Close">\u00d7</button>' +
        '<div class="dd-modal__art"><img src="assets/img/dd-mark.png" alt="" style="object-fit:contain;padding:2rem;background:#090820"></div>' +
        '<div class="dd-modal__body"><h2>Join the list</h2><p>New arrivals and offers from Daily Dose.</p>' +
        '<form data-news><input type="email" required placeholder="Enter your email" aria-label="Email"><button class="dd-btn dd-btn--outline" type="submit">Sign up</button></form></div></div></div>' +
      '<div class="dd-toast" data-toast></div>';
    document.body.appendChild(extra);

    $$('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });
    $$('[data-news]').forEach(function (f) {
      f.addEventListener('submit', function (e) { e.preventDefault(); toast('Thanks — you are on the list.'); f.reset(); closeAll(); });
    });

    /* open/close */
    var mega = $('[data-mega]');
    var burger = $('.dd-burger');
    var megaTimer;
    function closeAll() {
      $$('.dd-drawer.is-open,.dd-search.is-open,.dd-modal.is-open,.dd-scrim.is-open,.dd-mega.is-open').forEach(function (n) { n.classList.remove('is-open'); });
    }
    window.ddClose = closeAll;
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
    var navEl = $('.dd-hdr__nav');
    if (navEl && mega) {
      navEl.addEventListener('mouseenter', function () { clearTimeout(megaTimer); mega.classList.add('is-open'); });
      $('.dd-hdr').addEventListener('mouseleave', function () { megaTimer = setTimeout(function () { mega.classList.remove('is-open'); }, 220); });
      mega.addEventListener('mouseenter', function () { clearTimeout(megaTimer); });
      mega.addEventListener('mouseleave', function () { megaTimer = setTimeout(function () { mega.classList.remove('is-open'); }, 220); });
      $$('.dd-hdr__nav a')[0].addEventListener('focus', function () { mega.classList.add('is-open'); });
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
      if (!sessionStorage.getItem('dd:modal')) {
        setTimeout(function () { $('[data-modal]').classList.add('is-open'); sessionStorage.setItem('dd:modal', '1'); }, 6000);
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
    if (!c.length) { body.innerHTML = '<p class="dd-empty">Your cart is empty.</p>'; return; }
    body.innerHTML = c.map(function (x) {
      return '<div class="dd-line"><img src="' + esc(x.img) + '" alt=""><div><strong>' + esc(x.name) + '</strong><span>' + money(x.price) + '</span></div>' +
        '<div class="dd-qty"><button type="button" data-dec="' + esc(x.id) + '">−</button><b>' + x.qty + '</b><button type="button" data-inc="' + esc(x.id) + '">+</button></div></div>';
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
  window.ddCart = { cart: cart, add: addToCart, change: change, money: money };

  /* ---------------- catalogue ---------------- */
  var DATA = null;
  function load() {
    if (DATA) return Promise.resolve(DATA);
    return fetch('assets/data/catalog.json').then(function (r) { return r.json(); }).then(function (d) { DATA = d; return d; });
  }
  window.ddLoad = load;

  function card(p) {
    var out = p.stock === 'out';
    return '<article class="dd-card dd-reveal">' +
      '<a class="dd-card__media" href="product.html?id=' + encodeURIComponent(p.id) + '"><img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">' +
        '<span class="dd-card__badges">' + (out ? '<span class="dd-badge dd-badge--dark">Out of stock</span>' : '') + '</span></a>' +
      '<div class="dd-card__body">' +
        (p.brand ? '<span class="dd-card__brand">' + esc(p.brand) + '</span>' : '') +
        '<a class="dd-card__title" href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + '</a>' +
        '<div class="dd-card__price">' + (p.variants > 1 ? 'From ' : '') + money(p.price) + '</div>' +
      '<button class="dd-card__add" type="button" data-add="' + esc(p.id) + '"' + (out ? ' disabled' : '') + '>' + (out ? 'Out of stock' : 'Add to cart') + '</button></div></article>';
  }
  window.ddCard = card;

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
  window.ddBindAdd = bindAdd;

  /* ---------------- reveal ---------------- */
  function reveal() {
    if (!('IntersectionObserver' in window)) { $$('.dd-reveal').forEach(function (n) { n.classList.add('dd-in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('dd-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -60px 0px' });
    $$('.dd-reveal:not(.dd-in)').forEach(function (n) { io.observe(n); });
  }
  window.ddReveal = reveal;

  document.addEventListener('DOMContentLoaded', function () {
    shell(); reveal();
    if (window.ddPage) window.ddPage();
  });
})();

/* category vocabulary shared by the shop filters */
window.DD_CATS = [["Accessories","accessories"],["Amino acids","amino-acids"],["Beta-Alanine","beta-alanine"],["Carbohydrates","carbohydrates"],["Creatine","creatine"],["Fat burner","fat-burner"],["ISO protein","iso-protein"],["L-Arginine","l-arginine"],["L-carnitine","l-carnitine"],["L-citrulline","l-citrulline"],["L-Glutamine","l-glutamine"],["Mass gainers","mass-gainers"],["Multivitamins","multivitamins"],["Omega3","omega3"],["Pre workout","pre-workout"],["Whey protein","whey-protein"]];
