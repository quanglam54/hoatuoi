/* =========================================================
   main.js — Render sản phẩm, giỏ hàng, modal, hiệu ứng
   ========================================================= */
(function () {
  'use strict';

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const money = (n) => n.toLocaleString('vi-VN') + ' ₫';
  const catBySlug = (slug) => CATEGORIES.find((c) => c.slug === slug);
  const productByCode = (code) => PRODUCTS.find((p) => p.code === code);
  const titleOf = (p) => `${catBySlug(p.cat).prefix} – ${p.code}`;

  /* ---------- Bộ icon ---------- */
  const ICON = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.9 8.9 0 0 1-3.9-.9L3 21l1.9-4.1A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4z"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m20 6-11 11-5-5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 6.6 7 .7-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.7z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 5h13v11H1zM14 9h4l3 3v4h-7z"/><circle cx="6" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5M9 13h6M9 17h4"/></svg>',
    brush: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v6M5.5 5.5 9 9M18.5 5.5 15 9"/><path d="M6 12h12l-1.2 8.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    flower: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.6"/><path d="M12 9.4c0-2.4-.9-4.4 0-5.9.9 1.5 0 3.5 0 5.9zM12 14.6c0 2.4.9 4.4 0 5.9-.9-1.5 0-3.5 0-5.9zM9.4 12c-2.4 0-4.4-.9-5.9 0 1.5.9 3.5 0 5.9 0zM14.6 12c2.4 0 4.4.9 5.9 0-1.5-.9-3.5 0-5.9 0z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    sun: '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    zalo: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 5.8 2 10.5c0 2.7 1.5 5.1 3.8 6.6-.1 1-.6 2.4-1.4 3.5-.2.3.1.7.5.6 2-.5 3.6-1.4 4.5-2.1.8.2 1.7.3 2.6.3 5.5 0 10-3.8 10-8.9S17.5 2 12 2z"/></svg>'
  };

  /* ---------- Ảnh sản phẩm ---------- */
  function media(p) {
    const pal = PALETTES[p.pal % PALETTES.length];
    const art = flowerArt(catBySlug(p.cat).art, pal, p.code);
    /* Nếu có ảnh thật assets/img/<MÃ>.jpg thì ảnh sẽ đè lên hình minh hoạ */
    return art + `<img src="assets/img/${p.code}.jpg" alt="${titleOf(p)}" loading="lazy" onerror="this.remove()">`;
  }

  /* ---------- Thẻ sản phẩm ---------- */
  function cardHTML(p) {
    const tag = p.tag === 'best' ? '<span class="tag tag--best">Bán chạy</span>'
      : p.tag === 'new' ? '<span class="tag tag--new">Mẫu mới</span>' : '';
    return `<article class="card" data-code="${p.code}">
      <div class="card-media">
        ${tag}
        ${media(p)}
        <span class="code-badge">${p.code}</span>
        <div class="card-actions">
          <button class="act js-view" title="Xem nhanh" aria-label="Xem nhanh ${p.code}">${ICON.eye}</button>
          <button class="act js-add" title="Thêm vào đơn" aria-label="Thêm ${p.code} vào đơn">${ICON.cart}</button>
          <a class="act zalo" href="${SHOP.zalo}" target="_blank" rel="noopener" title="Nhắn Zalo">${ICON.chat}</a>
        </div>
      </div>
      <div class="card-body">
        <h3><a href="#" class="js-view">${titleOf(p)}</a></h3>
        ${p.flowers ? `<p class="meta">${p.flowers}</p>` : ''}
        <p class="price">${money(p.price)}</p>
      </div>
    </article>`;
  }

  /* ---------- Render lưới sản phẩm ---------- */
  function renderGrids() {
    $$('[data-products]').forEach((el) => {
      const slug = el.dataset.products;
      const limit = parseInt(el.dataset.limit || '0', 10);
      let list = PRODUCTS.filter((p) => p.cat === slug);
      if (limit) list = list.slice(0, limit);
      el.innerHTML = list.map(cardHTML).join('');
    });
  }

  /* ---------- Render danh mục ---------- */
  function renderCategories() {
    const host = $('[data-categories]');
    if (!host) return;
    host.innerHTML = CATEGORIES.map((c, i) => {
      const pal = PALETTES[[7, 0, 3, 6][i]];
      /* ảnh đại diện = mẫu đầu tiên của nhóm, chưa có ảnh thì dùng hình vẽ */
      const first = PRODUCTS.find((p) => p.cat === c.slug);
      const cover = first
        ? `<img src="assets/img/${first.code}.jpg" alt="${c.name}" loading="lazy" onerror="this.remove()">`
        : '';
      return `<a class="cat-card" href="danh-muc.html?cat=${c.slug}">
        ${flowerArt(c.art, pal, 'cat-' + c.slug)}${cover}
        <span class="overlay"></span>
        <span class="cat-text">
          <small>${c.tagline}</small>
          <h3>${c.name}</h3>
          <span class="cat-go">Xem mẫu ${ICON.arrow}</span>
        </span>
      </a>`;
    }).join('');
  }

  /* ---------- Render cảm nhận & FAQ ---------- */
  function renderReviews() {
    const host = $('[data-reviews]');
    if (!host) return;
    host.innerHTML = REVIEWS.map((r) => `<article class="review">
      <div class="stars">${ICON.star.repeat(r.stars)}</div>
      <p>“${r.text}”</p>
      <div class="who">
        <span class="avatar">${r.name.split(' ').pop().charAt(0)}</span>
        <span><strong>${r.name}</strong><small>${r.role}</small></span>
      </div>
    </article>`).join('');
  }

  function renderFaq() {
    const host = $('[data-faq]');
    if (!host) return;
    host.innerHTML = FAQS.map((f, i) => `<details ${i === 0 ? 'open' : ''}>
      <summary>${f.q}</summary>
      <div class="answer">${f.a}</div>
    </details>`).join('');
  }

  /* ---------- Điền thông tin cửa hàng ---------- */
  function fillShop() {
    $$('[data-shop]').forEach((el) => {
      const key = el.dataset.shop;
      if (el.tagName === 'A' && (key === 'phone' || key === 'phoneRaw')) el.href = 'tel:' + SHOP.phoneRaw;
      if (el.tagName === 'A' && key === 'zalo') el.href = SHOP.zalo;
      if (el.dataset.shopText !== 'no') el.textContent = SHOP[key] || el.textContent;
    });
    $$('[data-href="tel"]').forEach((a) => (a.href = 'tel:' + SHOP.phoneRaw));
    $$('[data-href="zalo"]').forEach((a) => { a.href = SHOP.zalo; a.target = '_blank'; a.rel = 'noopener'; });
    $$('[data-icon]').forEach((el) => { el.innerHTML = ICON[el.dataset.icon] || ''; });
  }

  /* ---------- Giỏ hàng ---------- */
  const CART_KEY = 'hoatuoi.cart.v1';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }

  const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} };
  const cartCount = () => cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = () => cart.reduce((s, i) => { const p = productByCode(i.code); return s + (p ? p.price * i.qty : 0); }, 0);

  function addToCart(code, qty) {
    const found = cart.find((i) => i.code === code);
    if (found) found.qty += qty || 1;
    else cart.push({ code: code, qty: qty || 1 });
    saveCart(); paintCart();
    toast('Đã thêm ' + code + ' vào đơn hàng');
  }
  function setQty(code, delta) {
    const it = cart.find((i) => i.code === code);
    if (!it) return;
    it.qty += delta;
    if (it.qty <= 0) cart = cart.filter((i) => i.code !== code);
    saveCart(); paintCart();
  }

  function paintCart() {
    const n = cartCount();
    $$('[data-cart-count]').forEach((b) => { b.textContent = n; b.style.display = n ? 'grid' : 'none'; });
    const body = $('#cartBody'); if (!body) return;

    if (!cart.length) {
      body.innerHTML = `<div class="empty">${ICON.flower}<p>Chưa có mẫu hoa nào trong đơn.</p><p style="font-size:.85rem">Bấm biểu tượng giỏ trên thẻ sản phẩm để thêm mẫu bạn thích.</p></div>`;
    } else {
      body.innerHTML = cart.map((i) => {
        const p = productByCode(i.code); if (!p) return '';
        return `<div class="cart-item">
          <div class="thumb">${media(p)}</div>
          <div>
            <h4>${titleOf(p)}</h4>
            <span class="price">${money(p.price)}</span>
            <div class="qty">
              <button data-dec="${p.code}" aria-label="Giảm">−</button>
              <span>${i.qty}</span>
              <button data-inc="${p.code}" aria-label="Tăng">+</button>
            </div>
          </div>
          <button data-del="${p.code}" class="icon-btn" style="width:34px;height:34px" aria-label="Xoá">${ICON.close}</button>
        </div>`;
      }).join('');
    }
    const tot = $('#cartTotal'); if (tot) tot.textContent = money(cartTotal());
  }

  function orderText() {
    const lines = cart.map((i) => {
      const p = productByCode(i.code);
      return `• ${titleOf(p)} x${i.qty} — ${money(p.price * i.qty)}`;
    });
    return `Chào ${SHOP.name}, mình muốn đặt:\n${lines.join('\n')}\nTổng tạm tính: ${money(cartTotal())}`;
  }

  /* ---------- Modal xem nhanh ---------- */
  function openModal(code) {
    const p = productByCode(code); if (!p) return;
    const c = catBySlug(p.cat);
    $('#modalBody').innerHTML = `
      <button class="modal-close" data-close-modal aria-label="Đóng">${ICON.close}</button>
      <div class="modal-media">${media(p)}</div>
      <div class="modal-info">
        <span class="eyebrow">${c.name} · Mã ${p.code}</span>
        <h3>${titleOf(p)}</h3>
        <p class="modal-price">${money(p.price)}</p>
        <p style="color:var(--text-soft);font-size:.94rem">${c.desc}</p>
        <div class="spec">
          <div>${ICON.flower}<span>${p.flowers ? '<strong>Hoa chính:</strong> ' + p.flowers : '<strong>Phù hợp:</strong> ' + c.tagline}</span></div>
          <div>${ICON.camera}<span>Gửi ảnh thành phẩm để bạn duyệt trước khi giao</span></div>
          <div>${ICON.clock}<span>Giao trong 90 phút nội thành, có nhận đặt hẹn giờ</span></div>
          <div>${ICON.doc}<span>Xuất hoá đơn VAT trong 30 phút, kèm thiệp miễn phí</span></div>
        </div>
        <div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1rem">
          <button class="btn js-add" data-code="${p.code}">${ICON.cart} Thêm vào đơn</button>
          <a class="btn btn--zalo" data-href="zalo" href="${SHOP.zalo}" target="_blank" rel="noopener">${ICON.chat} Tư vấn Zalo</a>
          <a class="btn btn--ghost" href="tel:${SHOP.phoneRaw}">${ICON.phone} ${SHOP.phone}</a>
        </div>
      </div>`;
    $('#modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() { $('#modal').classList.remove('open'); document.body.style.overflow = ''; }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast'); if (!t) return;
    t.innerHTML = ICON.check + '<span>' + msg + '</span>';
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* ---------- Tạo các lớp phủ (drawer, modal, toast) ---------- */
  function buildOverlays() {
    const el = document.createElement('div');
    el.innerHTML = `
      <div class="scrim" id="scrim"></div>

      <aside class="cart-drawer" id="cartDrawer" aria-label="Đơn hàng của bạn">
        <div class="drawer-head">
          <h3>Đơn hàng của bạn</h3>
          <button class="icon-btn" data-close-cart aria-label="Đóng">${ICON.close}</button>
        </div>
        <div class="cart-body" id="cartBody"></div>
        <div class="cart-foot">
          <div class="cart-total"><span>Tạm tính</span><strong id="cartTotal">0 ₫</strong></div>
          <p class="form-note">Giá chưa gồm phụ phí giao ngoài nội thành. Nhân viên sẽ xác nhận lại trước khi giao.</p>
          <a class="btn btn--zalo btn--block" id="sendZalo" href="${SHOP.zalo}" target="_blank" rel="noopener">${ICON.chat} Gửi đơn qua Zalo</a>
          <a class="btn btn--block" href="tel:${SHOP.phoneRaw}">${ICON.phone} Gọi đặt ${SHOP.phone}</a>
        </div>
      </aside>

      <aside class="mobile-nav" id="mobileNav" aria-label="Menu">
        <div class="drawer-head" style="padding:.2rem 0 1rem">
          <strong style="font-family:var(--font-display);font-size:1.3rem">Danh mục</strong>
          <button class="icon-btn" data-close-nav aria-label="Đóng">${ICON.close}</button>
        </div>
        <ul>
          <li><a class="mlink" href="index.html">Trang chủ ${ICON.chevron}</a></li>
          ${CATEGORIES.map((c) => `<li><a class="mlink" href="danh-muc.html?cat=${c.slug}">${c.name} ${ICON.chevron}</a></li>`).join('')}
          <li><a class="mlink" href="index.html#quy-trinh">Quy trình đặt ${ICON.chevron}</a></li>
          <li><a class="mlink" href="index.html#faq">Câu hỏi thường gặp ${ICON.chevron}</a></li>
          <li><a class="mlink" href="index.html#lien-he">Liên hệ ${ICON.chevron}</a></li>
        </ul>
        <div style="margin-top:auto;padding-top:1.4rem;display:grid;gap:.6rem">
          <a class="btn btn--block" href="tel:${SHOP.phoneRaw}">${ICON.phone} ${SHOP.phone}</a>
          <a class="btn btn--zalo btn--block" href="${SHOP.zalo}" target="_blank" rel="noopener">${ICON.chat} Chat Zalo</a>
        </div>
      </aside>

      <div class="modal" id="modal" role="dialog" aria-modal="true">
        <div class="modal-scrim" data-close-modal></div>
        <div class="modal-card" id="modalBody"></div>
      </div>

      <div class="toast" id="toast"></div>

      <div class="fabs">
        <button class="fab fab--top" id="toTop" aria-label="Lên đầu trang">${ICON.up}</button>
        <a class="fab fab--zalo" href="${SHOP.zalo}" target="_blank" rel="noopener" aria-label="Chat Zalo">${ICON.zalo}</a>
        <a class="fab fab--call" href="tel:${SHOP.phoneRaw}" aria-label="Gọi đặt hoa">${ICON.phone}</a>
      </div>`;
    document.body.appendChild(el);
  }

  const openDrawer = (sel) => { $(sel).classList.add('open'); $('#scrim').classList.add('show'); document.body.style.overflow = 'hidden'; };
  function closeAll() {
    $('#cartDrawer').classList.remove('open');
    $('#mobileNav').classList.remove('open');
    $('#scrim').classList.remove('show');
    closeModal();
    document.body.style.overflow = '';
  }

  /* ---------- Sự kiện chung ---------- */
  function wire() {
    document.addEventListener('click', (e) => {
      const t = e.target;

      const view = t.closest('.js-view');
      if (view) { e.preventDefault(); openModal(view.closest('[data-code]').dataset.code); return; }

      const add = t.closest('.js-add');
      if (add) {
        e.preventDefault();
        const code = add.dataset.code || add.closest('[data-code]').dataset.code;
        addToCart(code, 1);
        return;
      }

      if (t.closest('[data-open-cart]')) { e.preventDefault(); paintCart(); openDrawer('#cartDrawer'); return; }
      if (t.closest('[data-open-nav]')) { e.preventDefault(); openDrawer('#mobileNav'); return; }
      if (t.closest('[data-close-cart]') || t.closest('[data-close-nav]') || t.id === 'scrim') { closeAll(); return; }
      if (t.closest('[data-close-modal]')) { closeModal(); return; }

      const inc = t.closest('[data-inc]'); if (inc) { setQty(inc.dataset.inc, 1); return; }
      const dec = t.closest('[data-dec]'); if (dec) { setQty(dec.dataset.dec, -1); return; }
      const del = t.closest('[data-del]'); if (del) { cart = cart.filter((i) => i.code !== del.dataset.del); saveCart(); paintCart(); return; }

      const zl = t.closest('#sendZalo');
      if (zl && cart.length && navigator.clipboard) {
        navigator.clipboard.writeText(orderText()).then(
          () => toast('Đã copy nội dung đơn — dán vào Zalo là xong'),
          () => {}
        );
      }
    });

    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });

    /* Tìm kiếm theo mã hoa */
    $$('[data-search-form]').forEach((f) => {
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = f.querySelector('input').value.trim();
        if (q) location.href = 'danh-muc.html?q=' + encodeURIComponent(q);
      });
    });

    /* Header dính + nút lên đầu trang */
    const header = $('.site-header');
    const toTop = $('#toTop');
    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-stuck', y > 12);
      if (toTop) toTop.classList.toggle('show', y > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    /* Chủ đề sáng / tối */
    $$('[data-theme-toggle]').forEach((b) => b.addEventListener('click', () => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      const next = dark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('hoatuoi.theme', next); } catch (e) {}
    }));

    /* Form đặt nhanh */
    const form = $('#quickOrder');
    if (form) form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const text = `Đặt hoa qua website\n• Người đặt: ${d.get('name')} – ${d.get('phone')}\n• Loại hoa: ${d.get('type')}\n• Ngân sách: ${d.get('budget')}\n• Giao lúc: ${d.get('time') || 'sớm nhất'}\n• Ghi chú: ${d.get('note') || '—'}`;
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
      toast('Đã lưu yêu cầu — mở Zalo và dán để gửi nhé');
      window.open(SHOP.zalo, '_blank', 'noopener');
      form.reset();
    });
  }

  /* ---------- Hiệu ứng xuất hiện khi cuộn ---------- */
  function reveal() {
    const items = $$('[data-reveal]');
    if (!('IntersectionObserver' in window)) { items.forEach((i) => i.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en, i) => {
        if (en.isIntersecting) {
          setTimeout(() => en.target.classList.add('in'), i * 60);
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    items.forEach((i) => io.observe(i));
  }

  /* ---------- Cánh hoa bay ---------- */
  function petals() {
    const host = $('.hero'); if (!host) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#FBA5C4', '#FFCEDF', '#F2749F', '#FFE6EF'];
    for (let i = 0; i < 9; i++) {
      const s = document.createElement('span');
      const size = 10 + Math.random() * 16;
      s.className = 'petal';
      s.style.cssText = `left:${Math.random() * 96}%;width:${size}px;height:${size * 1.35}px;animation-duration:${11 + Math.random() * 10}s;animation-delay:${-Math.random() * 16}s;background:${colors[i % 4]};border-radius:${size}px ${size * 0.2}px ${size}px ${size * 0.2}px;`;
      host.appendChild(s);
    }
  }

  /* ---------- Trang danh mục ---------- */
  function categoryPage() {
    const host = $('#catalog'); if (!host) return;
    const params = new URLSearchParams(location.search);
    let cat = params.get('cat') || 'all';
    const q = (params.get('q') || '').trim().toUpperCase();
    let sort = 'default';

    if (!CATEGORIES.some((c) => c.slug === cat)) cat = 'all';

    const chips = $('#chips');
    chips.innerHTML = `<button class="chip" data-cat="all">Tất cả</button>` +
      CATEGORIES.map((c) => `<button class="chip" data-cat="${c.slug}">${c.name}</button>`).join('');

    function paint() {
      let list = PRODUCTS.slice();
      if (cat !== 'all') list = list.filter((p) => p.cat === cat);
      if (q) list = list.filter((p) => p.code.includes(q) || titleOf(p).toUpperCase().includes(q) || p.flowers.toUpperCase().includes(q));
      if (sort === 'asc') list.sort((a, b) => a.price - b.price);
      if (sort === 'desc') list.sort((a, b) => b.price - a.price);

      host.innerHTML = list.length
        ? list.map(cardHTML).join('')
        : `<div class="empty" style="grid-column:1/-1">${ICON.search}<p>Không tìm thấy mẫu hoa nào khớp với “${q}”.</p><p style="font-size:.88rem">Gọi <a href="tel:${SHOP.phoneRaw}" style="color:var(--brand);font-weight:700">${SHOP.phone}</a> để được tư vấn mẫu phù hợp.</p></div>`;

      $('#resultCount').textContent = `${list.length} mẫu hoa`;
      const c = CATEGORIES.find((x) => x.slug === cat);
      $('#catTitle').textContent = q ? `Kết quả cho “${q}”` : (c ? c.heading : 'Tất cả mẫu hoa');
      $('#catDesc').textContent = c ? c.desc : 'Toàn bộ mẫu hoa bó, giỏ hoa, kệ khai trương và hoa viếng đang có tại cửa hàng.';
      $('#catCrumb').textContent = c ? c.name : 'Tất cả mẫu hoa';
      $$('.chip').forEach((b) => b.classList.toggle('active', b.dataset.cat === cat));
      document.title = (c ? c.name : 'Tất cả mẫu hoa') + ' – ' + SHOP.name;
    }

    chips.addEventListener('click', (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      cat = b.dataset.cat;
      history.replaceState(null, '', 'danh-muc.html' + (cat === 'all' ? '' : '?cat=' + cat));
      paint();
    });
    $('#sort').addEventListener('change', (e) => { sort = e.target.value; paint(); });
    paint();
  }

  /* ---------- Khởi động ---------- */
  function init() {
    try {
      const saved = localStorage.getItem('hoatuoi.theme');
      if (saved) document.documentElement.setAttribute('data-theme', saved);
    } catch (e) {}

    buildOverlays();
    fillShop();
    renderCategories();
    renderGrids();
    renderReviews();
    renderFaq();
    categoryPage();
    paintCart();
    wire();
    reveal();
    petals();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
