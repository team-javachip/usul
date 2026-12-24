/* ==========================================================================
   js/common.js — 〈우슬 USUL〉 v0.4.1 · 12페이지 공통 동작
   --------------------------------------------------------------------------
   이 파일은 "모든 페이지가 똑같이 쓰는 것"만 담습니다.

     1) 상단 혜택 띠 · 헤더 · 메가 메뉴 · 모바일 메뉴          → renderHeader() 등
     2) 푸터 · 사이트 맵 · 장바구니 드로어 · 모의 주문          → renderFooter() · renderCart()
     3) 주소(?id=) 읽기와 페이지 잇기                          → pagePath()
     4) KO / EN 언어 전환                                     → applyLang()
     5) 탭 · 아코디언 · 퀴즈 · 수량 · 폼 · 스크롤 등장 효과      → mountPage()

   ■ 페이지 주소 (12페이지)
     index.html                    00 HOME
     pages/01_brand.html           01 브랜드 스토리
     pages/02_store.html           02 시향 스토어
     pages/03_signature.html       03 시그니처
     pages/04_season.html          04 시즌라인
     pages/05_diffuser.html        05 센서리 세트
     pages/07_gift.html            07 기프트 세트
     pages/08_gift_finder.html     08 향으로 선물 고르기
     pages/09_contact.html         09 1:1 문의
     pages/10_faq.html             10 FAQ
     pages/11_benefits.html        11 베네핏

   ■ 문구를 고칠 때는 이 파일이 아니라 js/data.js 를 고칩니다.
     이 파일은 [예지님 · 공통] 이 관리합니다. 각 페이지 담당자는 고치지 않습니다.
   ========================================================================== */
(function () {
  'use strict';

  var D = window.USUL;
  var BASE = document.body.getAttribute('data-base') || '';
  var PAGE = document.body.getAttribute('data-page') || 'home';

  /* ---------------------------------------------------------------- 도우미 */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // 언어에 맞는 글자를 꺼냅니다. {ko:'…', en:'…'} 이면 지금 언어, 아니면 그대로.
  function L(v) {
    if (v && typeof v === 'object' && !Array.isArray(v) && ('ko' in v || 'en' in v)) {
      return v[state.lang] != null ? v[state.lang] : (v.ko != null ? v.ko : '');
    }
    return v == null ? '' : v;
  }
  function T(key) {
    var d = D.ui[state.lang] || {};
    return d[key] != null ? d[key] : (D.ui.ko[key] != null ? D.ui.ko[key] : key);
  }
  function won(n) { return '₩\u00A0' + Number(n).toLocaleString('en-US'); }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  /* ---------------------------------------------------- 페이지 사이의 주소 */
  /* 12페이지는 각자 HTML 파일입니다. 이 표만 고치면 모든 링크가 따라옵니다. */
  var ROUTE_FILE = {
    '': 'index.html',
    'brand': 'pages/01_brand.html',
    'store': 'pages/02_store.html',
    'signature': 'pages/03_signature.html',
    'season': 'pages/04_season.html',
    'hand': 'pages/05_diffuser.html',
    'product': 'pages/06_detail.html',
    'gift': 'pages/07_gift.html',
    'gift-finder': 'pages/08_gift_finder.html',
    'contact': 'pages/09_contact.html',
    'faq': 'pages/10_faq.html',
    'policy': 'pages/policy.html',
    'benefit': 'pages/11_benefits.html',
    'join': 'pages/12_join.html'   // (12/17) 12 회원가입
  };

  // 'pages/03_signature.html' 처럼 프로젝트 기준 경로를 지금 페이지 기준으로 바꿉니다.
  function rel(path) {
    if (!BASE) return path;                       // 최상위(index.html)에서
    if (path.indexOf('pages/') === 0) return path.slice(6);   // pages/ 안끼리는 파일 이름만
    return BASE + path;                            // pages/ → 최상위
  }
  // '#/product/green-pepper' 같은 주소를 실제 파일 주소로
  function pagePath(route) {
    var raw = String(route || '').replace(/^#\//, '').replace(/^\/+/, '').replace(/\/+$/, '');
    if (raw.indexOf('product/') === 0) {
      var id = raw.split('/')[1];
      // 향수 3종 상세 페이지 (2026-12-16: 그린페퍼 · 캐롯블로썸 상세 추가)
      if (id === 'wild-tomato') return rel('pages/06_detail.html');
      if (id === 'green-pepper') return rel('pages/06_detail_pepper.html');
      if (id === 'carrot-blossom') return rel('pages/06_detail_carrot.html');
      // 세트·쇼핑백은 07 기프트 세트, 핸드·디퓨저는 05 센서리 세트로 (2026-12-15: 예전엔 02로 잘못 감)
      var pr = (D.products || []).filter(function (x) { return x.id === id; })[0];
      if (pr && (pr.type === 'set' || pr.type === 'bag')) return rel('pages/07_gift.html');
      if (pr && (pr.type === 'hand' || pr.type === 'diffuser')) return rel('pages/05_diffuser.html');
      return rel('pages/03_signature.html');
    }
    if (raw === 'product') return rel('pages/06_detail.html');
    return rel(ROUTE_FILE[raw] || 'index.html');
  }
  // 사진 · 영상 경로 (data.js 에는 'assets/img/usul/…' 로 적혀 있습니다)
  function asset(p) { return BASE + p; }
  function img(f) { return f ? BASE + 'assets/img/usul/' + f : ''; }

  /* ---------- 쿠폰 설정 (여기 숫자·글자만 바꾸면 됩니다) ---------- */
  var COUPON_CODE = 'USUL10';   // 입력해야 하는 쿠폰 코드 (11 베네핏 페이지의 코드와 같아야 함)
  var COUPON_RATE = 0.1;        // 0.1 = 10% 할인

  var state = {
    lang: 'ko',
    couponOn: false,   // 쿠폰이 적용된 상태인지
    couponMsg: '',     // 쿠폰 입력칸 아래에 보여줄 안내 글자
    cart: [],
    quiz: { step: 0, ans: {} },
    tab: 'all'
  };

  /* --------------------------------------------------------------- 아이콘 */
  var IC = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.15" aria-hidden="true"><path d="M5.5 8h13l-1.1 12.2H6.6L5.5 8Z"/><path d="M9 8V6.4a3 3 0 0 1 6 0V8"/></svg>',
    bug: '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<ellipse cx="12" cy="14.2" rx="6.4" ry="7.2" fill="#C8352A"/>' +
      '<path d="M12 7.2v14" stroke="#111" stroke-width="1.1"/>' +
      '<circle cx="9.2" cy="12" r="1.25" fill="#111"/><circle cx="14.8" cy="12" r="1.25" fill="#111"/>' +
      '<circle cx="9.5" cy="16.6" r="1.15" fill="#111"/><circle cx="14.5" cy="16.6" r="1.15" fill="#111"/>' +
      '<ellipse cx="12" cy="6.1" rx="3.1" ry="2.6" fill="#111"/>' +
      '<path d="M12 3.6V1.8M8.4 5 6.8 3.2M15.6 5l1.6-1.8" stroke="#111" stroke-width="1" stroke-linecap="round"/>' +
      '</svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M12 3c3.6 4.3 6 7.3 6 10.5a6 6 0 0 1-12 0C6 10.3 8.4 7.3 12 3Z"/></svg>',
    box: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><path d="M4 10 16 4l12 6v12l-12 6-12-6V10Z"/><path d="M4 10l12 6 12-6M16 16v12"/></svg>',
    card: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><rect x="5" y="9" width="22" height="15"/><path d="M5 14h22M10 20h6"/></svg>',
    ribbon: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><circle cx="16" cy="16" r="5.5"/><path d="M11 20 6 28l6-2 4 4 4-4 6 2-5-8"/></svg>',
    diffuser: '<svg viewBox="0 0 120 160" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">' +
      '<path d="M39 80h42v62a8 8 0 0 1-8 8H47a8 8 0 0 1-8-8V80Z"/>' +
      '<path d="M54 80V66h12v14"/><path d="M42 112h36" stroke-width=".8" stroke-dasharray="2 3"/>' +
      '<path d="M60 66 44 20M60 66 52 14M60 66 68 14M60 66 76 20" stroke-linecap="round"/>' +
      '</svg>'
  };

  /* ==========================================================================
     장바구니 — 담기 · 수량 · 삭제 · 모의 주문 (localStorage 에 저장)
     ========================================================================== */
  function loadCart() {
    try {
      var raw = localStorage.getItem('usul_cart_v04');
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function saveCart() {
    try { localStorage.setItem('usul_cart_v04', JSON.stringify(state.cart)); } catch (e) { }
  }
  function product(id) {
    for (var i = 0; i < D.products.length; i++) if (D.products[i].id === id) return D.products[i];
    return null;
  }
  function cartCount() {
    return state.cart.reduce(function (n, l) { return n + l.qty; }, 0);
  }
  function cartTotal() {
    return state.cart.reduce(function (n, l) {
      var p = product(l.id); return n + (p && p.price ? p.price * l.qty : 0);
    }, 0);
  }
  /* 할인 금액 = 상품 합계 × 10% (쿠폰이 적용된 경우만) */
  function discountAmount() {
    if (!state.couponOn) return 0;
    return Math.round(cartTotal() * COUPON_RATE);
  }
  /* 배송비 (2026-12-23) : 상품 합계가 5만 원 이상이면 무료, 미만이면 3,000원 (10 FAQ 와 같은 기준)
     무료 시향지처럼 0원짜리만 담겼을 때도 무료 */
  var FREE_SHIP_FROM = 50000;
  var SHIP_FEE = 3000;
  function shipFee() {
    var total = cartTotal();
    return (total === 0 || total >= FREE_SHIP_FROM) ? 0 : SHIP_FEE;
  }
  /* 결제 예정 금액 = 상품 합계 − 할인 금액 + 배송비 */
  function payTotal() {
    return cartTotal() - discountAmount() + shipFee();
  }
  /* [적용] 버튼을 눌렀을 때 */
  function applyCoupon() {
    var box = $('#couponInput');
    var typed = box ? box.value.replace(/\s/g, '').toUpperCase() : '';
    if (typed === '') {
      state.couponMsg = L({ ko: '쿠폰 코드를 입력해 주세요.', en: 'Please enter a coupon code.' });
    } else if (typed === COUPON_CODE) {
      state.couponOn = true;
      state.couponMsg = '';
    } else {
      state.couponMsg = L({ ko: '유효하지 않은 코드입니다.', en: 'This code is not valid.' });
    }
    renderCart();
  }
  /* 적용된 쿠폰 빼기 */
  function removeCoupon() {
    state.couponOn = false;
    state.couponMsg = '';
    renderCart();
  }

  function addToCart(id, qty) {
    var p = product(id);
    if (!p || p.price == null) { toast(T('toast.soon')); return; }
    qty = qty || 1;
    var line = null;
    for (var i = 0; i < state.cart.length; i++) if (state.cart[i].id === id) line = state.cart[i];
    if (line) line.qty = Math.min(9, line.qty + qty);
    else state.cart.push({ id: id, qty: qty });
    saveCart();
    paintCartCount();
    renderCart();
    openCart();
  }
  function setQty(id, d) {
    for (var i = 0; i < state.cart.length; i++) {
      if (state.cart[i].id === id) {
        state.cart[i].qty += d;
        if (state.cart[i].qty < 1) state.cart.splice(i, 1);
        break;
      }
    }
    saveCart(); paintCartCount(); renderCart();
  }
  function removeLine(id) {
    state.cart = state.cart.filter(function (l) { return l.id !== id; });
    saveCart(); paintCartCount(); renderCart();
  }
  function paintCartCount() {
    var el = $('.cartbtn .cnt');
    if (el) el.textContent = String(cartCount());
  }
  function openCart() {
    $('#cart').classList.add('open');
    $('#cart').setAttribute('aria-hidden', 'false');
    $('#scrim').classList.add('on');
    document.body.classList.add('lock');
  }
  function closeCart() {
    $('#cart').classList.remove('open');
    $('#cart').setAttribute('aria-hidden', 'true');
    $('#scrim').classList.remove('on');
    document.body.classList.remove('lock');
  }
  function renderCart(done) {
    var box = $('#cart');
    if (!box) return;
    var items = state.cart.map(function (l) {
      var p = product(l.id); if (!p) return '';
      var th = p.img ? '<img src="' + img(p.img) + '" alt="">' : '<div style="height:100%;background:#F6F7F8"></div>';
      return '<div class="cart-item" data-line="' + p.id + '">' +
        '<a class="th" href="' + pagePath('#/product/' + p.id) + '" data-cart-close>' + th + '</a>' +
        '<div>' +
        '<p class="nm">' + esc(L(p.short || p.name)) + '</p>' +
        '<p class="op">' + esc(p.size || '') + ' · ' + esc(L(p.name)) + '</p>' +
        '<div class="row">' +
        '<div class="qty"><button type="button" data-qty="-1" aria-label="−">−</button><span>' + l.qty + '</span><button type="button" data-qty="1" aria-label="+">+</button></div>' +
        '<span class="price">' + won((p.price || 0) * l.qty) + '</span>' +
        '</div>' +
        '<div class="row" style="margin-top:8px"><button class="rm" type="button" data-rm>' + T('cart.remove') + '</button></div>' +
        '</div></div>';
    }).join('');

    var body = done ? (
      '<div class="cart-done">' +
      '<div class="mark">✓</div>' +
      '<h4>' + T('cart.done') + '</h4>' +
      '<span class="no">' + T('cart.doneSub') + ' ' + done + '</span>' +
      '<button class="btn line sm" type="button" data-cart-close style="margin-top:10px">' + T('cart.continue') + '</button>' +
      '</div>'
    ) : (state.cart.length ? '<div>' + items + '</div>'
      : '<div class="cart-empty"><p>' + T('cart.empty') + '</p><p class="small">' + T('cart.emptySub') + '</p></div>');

    /* 쿠폰 칸: 적용 전에는 입력칸, 적용 후에는 할인 내역 한 줄 */
    var couponHtml = state.couponOn ? (
      '<div class="cart-line"><span>' + esc(L({ ko: '신규 쿠폰 10% 할인', en: 'WELCOME COUPON 10%' })) +
      ' <button class="rm" type="button" data-coupon-remove>' + T('cart.remove') + '</button></span>' +
      '<span class="price" style="color:#C8352A">−' + won(discountAmount()) + '</span></div>'
    ) : (
      '<div class="coupon-row">' +
      '<input id="couponInput" type="text" autocomplete="off" placeholder="' + esc(L({ ko: '쿠폰 코드 입력', en: 'Coupon code' })) + '">' +
      '<button class="btn line sm" type="button" data-coupon-apply>' + esc(L({ ko: '적용', en: 'APPLY' })) + '</button>' +
      '</div>' +
      (state.couponMsg ? '<p class="coupon-msg">' + esc(state.couponMsg) + '</p>' : '')
    );

    var foot = (!done && state.cart.length) ? (
      '<div class="cart-foot">' +
      couponHtml +
      '<div class="cart-line"><span>' + T('cart.subtotal') + '</span><span class="price">' + won(cartTotal()) + '</span></div>' +
      '<div class="cart-line"><span>' + T('cart.ship') + '</span>' + (shipFee() ? '<span class="price">' + won(shipFee()) + '</span>' : '<span class="price" style="color:#4E7D32">' + T('cart.free') + '</span>') + '</div>' +
      (shipFee() ? '<p class="tiny" style="margin:0 0 10px;color:#4E7D32">' + esc(L({ ko: won(FREE_SHIP_FROM - cartTotal()) + ' 더 담으면 무료 배송', en: 'Add ' + won(FREE_SHIP_FROM - cartTotal()) + ' for free shipping' })) + '</p>' : '') +
      '<div class="cart-line total"><span>' + T('cart.total') + '</span><span class="price">' + won(payTotal()) + '</span></div>' +
      '<button class="btn red wide" type="button" data-checkout>' + T('cart.order') + '</button>' +
      (T('cart.note') ? '<p class="tiny">' + T('cart.note') + '</p>' : '') +
      '</div>'
    ) : '';

    box.innerHTML = '<div class="cart-hd"><h3>' + T('cart.title') + ' <span class="muted" style="font-family:var(--en);font-size:10px">(' + cartCount() + ')</span></h3>' +
      '<button class="x" type="button" data-cart-close aria-label="' + T('close') + '"></button></div>' +
      '<div class="cart-body">' + body + '</div>' + foot;
  }
  /* 주문하기 버튼: Supabase 연결 전이라서 안내 글자만 띄웁니다.
     (나중에 Supabase를 연결하면 이 안에 주문 저장 코드를 넣으면 됩니다) */
  function checkout() {
    if (!state.cart.length) return;
    toast(L({ ko: 'Supabase 연동 예정입니다.', en: 'Supabase integration coming soon.' }));
  }

  /* ==========================================================================
     공통 조각 — 제목 앞 작은 라벨, 제품 카드
     ========================================================================== */
  function eyebrow(no, en, cls) {
    return '<p class="eyebrow ' + (cls || '') + '">' + (no ? '<span class="no">' + esc(L(no)) + '</span>' : '') +
      '<span>' + esc(L(en)) + '</span></p>';
  }

  /* 제품 카드 — 03 · 05 · 06 페이지의 카드와 똑같은 모양입니다.
     (2026-12-21부터 05 탭은 이 함수를 안 씀 → 05_diffuser.html 카드를 그대로 사용. 아래 paintHandGrid 참고) */
  function scentCard(p, opt) {
    opt = opt || {};
    var s = D.scents[p.scent] || null;
    var base = p.img ? '<img class="base" src="' + img(p.img) + '" alt="' + esc(L(p.name)) + '" loading="lazy">' : '';
    var hov = p.hover ? '<img class="hover" src="' + img(p.hover) + '" alt="" loading="lazy">' : '';
    var media = '<a class="pcard-media" href="' + pagePath('#/product/' + p.id) + '">' + base + hov +
      (opt.no ? '<span class="bno">' + opt.no + '</span>' : '') + '</a>';
    if (!p.img) {
      media = '<a class="pcard-media" href="' + pagePath('#/product/' + p.id) + '"><div class="artbox">' + IC.diffuser +
        '<span class="cap">' + esc(L(p.badge || '')) + '</span></div></a>';
    }
    var notes = '';
    if (s && !opt.compact) {
      notes = '<ul class="pcard-notes">' +
        '<li><b>TOP</b><span>' + esc(L(s.notes.top)) + '</span></li>' +
        '<li><b>MIDDLE</b><span>' + esc(L(s.notes.middle)) + '</span></li>' +
        '<li><b>BASE</b><span>' + esc(L(s.notes.base)) + '</span></li>' +
        '</ul>';
    } else if (p.items) {
      notes = '<p class="small" style="margin:0;color:#4a4a4a">' + esc(L(p.items)) + '</p>';
    }
    var acts = p.price != null
      ? '<div class="pcard-acts">' +
        '<a class="btn red" href="' + pagePath('#/product/' + p.id) + '">' + T('cta.more') + '</a>' +
        '<a class="btn line" href="' + pagePath('#/store') + '">' + T('cta.scent') + '</a>' +
        '</div>'
      : '<div class="pcard-acts"><a class="scentlink" href="' + pagePath('#/join') + '">' + esc(L({ ko: '출시 알림 받기', en: 'GET NOTIFIED' })) + '<span class="ar">→</span></a></div>';

    var enName = s ? (state.lang === 'ko' ? s.en : s.ko)
      : (state.lang === 'ko' ? p.name.en : p.name.ko);
    return '<article class="pcard">' + media +
      '<div class="pcard-body">' +
      '<p class="pcard-en">' + esc(enName) + '</p>' +
      '<h3 class="pcard-ko"><a href="' + pagePath('#/product/' + p.id) + '">' + esc(L(p.short || p.name)) + '</a></h3>' +
      notes +
      (p.price != null
        ? '<div class="pcard-foot"><span class="price">' + won(p.price) + '</span><span class="tiny">' + esc(p.size || '') + '</span></div>'
        : '<div class="pcard-foot"><span class="tag green">' + esc(L(p.badge || { ko: '준비 중', en: 'SOON' })) + '</span><span class="tiny">' + esc(p.size || '') + '</span></div>') +
      acts +
      '</div></article>';
  }

  /* ==========================================================================
     헤더 · 메가 메뉴 · 모바일 메뉴
     ========================================================================== */
  function activeGroup() {
    var p = PAGE;
    if (p === 'brand' || p === 'store') return 'brand';
    if (p === 'signature' || p === 'season' || p === 'hand' || p === 'product') return 'collection';
    if (p === 'gift' || p === 'gift-finder') return 'gift';
    if (p === 'contact' || p === 'faq') return 'contact';
    return '';
  }

  /* 베네핏 띠 문구 (11 베네핏 페이지 내용과 같게) */
  var BENEFIT_LINES = [
    { ko: '신규 회원 첫 구매 10% 쿠폰', en: '10% off your first order' },
    { ko: '세 가지 향 무료 시향지 · 선착순 3,000명', en: 'Free scent cards for all three scents' },
    { ko: '5만 원 이상 구매 시 무료 배송', en: 'Free shipping over 50,000 KRW' },
    { ko: '리추얼 멤버십 · 시즌 이벤트 가장 먼저', en: 'Ritual membership · first word on events' }
  ];
  var bnfTimer = null;
  function startBenefitBar() {
    var list = $('#hd .bnf-list'); if (!list) return;
    var bar = $('#hd .bnf-bar'), i = 0, n = BENEFIT_LINES.length, paused = false;
    clearInterval(bnfTimer);
    bar.addEventListener('mouseenter', function () { paused = true; });
    bar.addEventListener('mouseleave', function () { paused = false; });
    bnfTimer = setInterval(function () {
      if (paused) return;
      i++;
      list.style.transition = 'transform .7s cubic-bezier(.22,.61,.24,1)';
      list.style.transform = 'translateY(' + (-i * 100 / (n + 1)) + '%)';
      if (i === n) {            // 마지막(=첫 줄 복사본)에 닿으면 소리 없이 처음으로
        setTimeout(function () { list.style.transition = 'none'; list.style.transform = 'translateY(0)'; i = 0; }, 750);
      }
    }, 3200);
  }

  function renderHeader() {
    var act = activeGroup();
    var nav = D.nav.map(function (n) {
      return '<a href="' + pagePath(n.to) + '" data-mega="' + n.id + '" class="' + (act === n.id ? 'on' : '') + '">' + esc(L({ ko: n.ko, en: n.en })) + '</a>';
    }).join('');

    $('#hd').innerHTML =
      /* 공지(쿠폰) 띠는 멘토 피드백으로 삭제 (2026-12-15). 되살리려면 아래 줄 주석을 푸세요.
      '<div class="coupon"><p>' + T('coupon') + '</p><span class="dot"></span><a href="' + pagePath('#/benefit') + '">' + T('coupon.link') + '</a></div>' + */
      /* 베네핏 세로 슬라이드 띠 (2026-12-16 예지님 요청) — 누르면 11 베네핏 페이지로. 스크롤하면 접힘 */
      '<a class="bnf-bar" href="' + pagePath('#/benefit') + '" aria-label="' + esc(L({ ko: '베네핏 보기', en: 'See benefits' })) + '">' +
      '<span class="bnf-k">BENEFIT</span><span class="bnf-win"><span class="bnf-list">' +
      BENEFIT_LINES.concat([BENEFIT_LINES[0]]).map(function (b) { return '<span class="bnf-item">' + esc(L(b)) + '</span>'; }).join('') +
      '</span></span><span class="bnf-more">' + esc(L({ ko: '자세히', en: 'MORE' })) + ' →</span></a>' +
      '<div class="hd-in">' +
      '<nav class="gnb" aria-label="' + T('mega.title') + '">' + nav + '</nav>' +
      '<a class="brandmark" href="' + pagePath('#/') + '" aria-label="USUL HOME"><img src="' + BASE + 'assets/img/usul/usul_logo.png" alt="USUL"></a>' +
      '<div class="util">' +
      '<a class="benefit" href="' + pagePath('#/benefit') + '">' + T('nav.benefit') + '</a>' +
      '<a class="reserve-btn" href="' + pagePath('#/store') + '">' + T('nav.reserve') + '</a>' +
      '<button class="searchbtn" type="button" data-search-open aria-label="Search">' +
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>' +
      '<div class="lang-wrap">' +
      '<button class="globebtn" type="button" data-lang-pop aria-label="' + T('lang') + '">' +
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/></svg></button>' +
      '<div class="lang-pop" id="langPop" aria-hidden="true">' +
      '<button type="button" data-lang="ko" class="' + (state.lang === 'ko' ? 'on' : '') + '">한국어 (KO)</button>' +
      '<button type="button" data-lang="en" class="' + (state.lang === 'en' ? 'on' : '') + '">English (EN)</button>' +
      '</div></div>' +
      '<button class="authbtn' + (localStorage.getItem('usul_user') ? ' on' : '') + '" type="button" data-auth-open aria-label="' + (state.lang === 'ko' ? '로그인 / 비회원' : 'Account / Guest') + '">' +
      '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="8" cy="5.2" r="2.6"/><path d="M2.8 14c.6-2.7 2.6-4.2 5.2-4.2s4.6 1.5 5.2 4.2"/></svg></button>' +
      '<button class="cartbtn" type="button" data-cart-open aria-label="' + T('cart.title') + '">' + IC.bag + '<span class="cnt">' + cartCount() + '</span></button>' +
      '<button class="burger" type="button" data-burger aria-label="' + T('menu.open') + '"><i></i></button>' +
      '</div></div>' +
      '<div class="search-bar" id="searchBar" aria-hidden="true">' +
      '<div class="search-bar-in">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
      '<input type="search" id="searchInput" placeholder="' + esc(T('search.ph')) + '" autocomplete="off">' +
      '<button type="button" class="search-close" data-search-close aria-label="' + T('close') + '">✕</button>' +
      '</div>' +
      '<div class="search-res" id="searchRes"></div>' +
      '</div>';

    paintCartCount();
    bindMega();
    startBenefitBar();
  }

  function bindMega() {
    var mega = $('#mega');
    var timer = null;
    var current = null;

    function open(id) {
      var n = null;
      for (var i = 0; i < D.nav.length; i++) if (D.nav[i].id === id) n = D.nav[i];
      if (!n) return;
      if (current !== id) {
        var items = n.items.map(function (it) {
          return '<li><a href="' + pagePath(it.to) + '">' +
            '<span class="no">' + it.no + '</span>' +
            '<span class="nm">' + esc(L({ ko: it.ko, en: it.en })) + '<small>' + esc(L({ ko: it.en, en: it.ko })) + '</small></span>' +
            '<span class="ds">' + esc(L(it.desc)) + '</span>' +
            '</a></li>';
        }).join('');
        /* 2026-12-16: 사진 한 장 대신 카테고리별 카드를 나란히 (이름은 사진 왼쪽 아래). cards 가 없으면 예전처럼 사진 한 장 */
        var right = n.cards ? (
          '<div class="mega-cards" style="--n:' + n.cards.length + '">' + n.cards.map(function (c) {
            return '<a class="mega-card" href="' + pagePath(c.to) + (c.hash || '') + '">' +
              '<img src="' + asset(c.img) + '" alt="' + esc(L({ ko: c.ko, en: c.en })) + '" loading="lazy">' +
              (c.regen ? '<span class="mega-regen">재생성</span>' : '') +   /* 12/18 v41: 항목과 안 맞는 사진 표시 (사진 바꾸면 data.js 에서 regen 지우기) */
              '<span class="mega-card-n">' + esc(c.en) + '</span></a>';   /* 12/18 v46 예지님: 영문 아래 옅은 한글 삭제 */
          }).join('') + '</div>'
        ) : (
          '<figure class="mega-fig"><div class="ph"><img src="' + asset(n.img) + '" alt="" loading="lazy"></div>' +
          '<figcaption>' + esc(L(n.imgCap)) + '</figcaption></figure>'
        );
        $('.mega-in', mega).innerHTML = '<ul class="mega-list">' + items + '</ul>' + right;
        mega.classList.toggle('has-cards', !!n.cards);
        current = id;
      }
      mega.classList.add('open');
      mega.setAttribute('aria-hidden', 'false');
    }
    function close() {
      mega.classList.remove('open');
      mega.setAttribute('aria-hidden', 'true');
    }
    $$('.gnb a', $('#hd')).forEach(function (a) {
      a.addEventListener('mouseenter', function () { clearTimeout(timer); open(a.getAttribute('data-mega')); });
      a.addEventListener('focus', function () { clearTimeout(timer); open(a.getAttribute('data-mega')); });
    });
    $('#hd').addEventListener('mouseleave', function () {
      timer = setTimeout(close, 160);
    });
    $('#hd').addEventListener('mouseenter', function () { clearTimeout(timer); });
    mega.addEventListener('mouseenter', function () { clearTimeout(timer); });
    mega.addEventListener('mouseleave', function () { timer = setTimeout(close, 160); });
    mega._close = close;
  }

  function renderMobile() {
    var groups = D.nav.map(function (n) {
      var subs = n.items.map(function (it) {
        return '<a href="' + pagePath(it.to) + '">' + esc(L({ ko: it.ko, en: it.en })) + '</a>';
      }).join('');
      return '<a href="' + pagePath(n.to) + '">' + esc(L({ ko: n.ko, en: n.en })) + '<small>' + esc(L({ ko: n.en, en: n.ko })) + '</small></a>' +
        '<div class="sub">' + subs + '</div>';
    }).join('');

    $('#mmenu').innerHTML =
      '<div class="mmenu-top"><img src="' + BASE + 'assets/img/usul/usul_logo.png" alt="USUL">' +
      '<div class="mm-right"><div class="mm-icons">' +
      '<button type="button" data-search-open aria-label="Search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>' +
      '<button type="button" data-lang="' + (state.lang === 'ko' ? 'en' : 'ko') + '" aria-label="' + T('lang') + '"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/></svg></button>' +
      '<button type="button" data-auth-open aria-label="Account"><svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="8" cy="5.2" r="2.6"/><path d="M2.8 14c.6-2.7 2.6-4.2 5.2-4.2s4.6 1.5 5.2 4.2"/></svg></button>' +
      '<button type="button" data-cart-open aria-label="' + T('cart.title') + '">' + IC.bag + '<span class="cnt">' + cartCount() + '</span></button>' +
      '</div>' +
      '<button class="mmenu-close" type="button" data-mclose aria-label="' + T('menu.close') + '"></button></div></div>' +
      '<nav aria-label="' + T('mega.title') + '">' + groups + '</nav>' +
      '<div class="mmenu-bot">' +
      '<div class="row"><a href="' + pagePath('#/benefit') + '">' + T('nav.benefit') + '</a>' +
      '<a href="' + pagePath('#/join') + '">' + esc(L({ ko: '회원가입', en: 'SIGN UP' })) + '</a>' +   // (12/17) 모바일 메뉴 아래 회원가입
      '<div class="lang"><button type="button" data-lang="ko" class="' + (state.lang === 'ko' ? 'on' : '') + '">KO</button><i>/</i>' +
      '<button type="button" data-lang="en" class="' + (state.lang === 'en' ? 'on' : '') + '">EN</button></div></div>' +
      '<a class="btn red wide" href="' + pagePath('#/store') + '">' + T('cta.scent') + '</a>' +
      '</div>';
  }
  function openMobile() {
    $('#mmenu').classList.add('open');
    $('#mmenu').setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
  }
  function closeMobile() {
    $('#mmenu').classList.remove('open');
    $('#mmenu').setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
  }

  /* 푸터 — mozaiq.co.kr 참고 (2026.12.12)
     위 : 왼쪽 정책 링크 · 가운데 큰 한 줄 로고 · 오른쪽 메일
     아래 : 상호 · 사업자등록번호 · 주소 · 전화 · 메일 · 저작권을 한 줄 정보 띠로 */
  function renderFooter() {
    var policy = [
      { to: '#/brand', t: { ko: '회사소개', en: 'ABOUT' } },
      { to: '#/join', t: { ko: '회원가입', en: 'SIGN UP' } },   // (12/17) 12 회원가입
      { to: '#/faq', t: { ko: 'FAQ', en: 'FAQ' } },
      { to: '#/contact', hash: '#partner', t: { ko: '협업 · 입점 문의', en: 'PARTNERSHIP' } },
      { to: '#/policy', hash: '#privacy', t: { ko: '개인정보처리방침', en: 'PRIVACY' } },
      { to: '#/policy', hash: '#terms', t: { ko: '이용약관', en: 'TERMS' } },
      { smap: true, t: { ko: '사이트맵', en: 'SITEMAP' } }   // 누르면 사이트맵 창이 열림 (떠 있던 SITEMAP 버튼을 푸터로 옮김)
    ];
    var tel = D.brand.phone.replace(/[^0-9+]/g, '');
    /* 소식 받기 · SNS 구역 — 메인(home) 페이지에서만 보입니다. 링크 주소가 정해지면 data-soon 을 지우고 href 를 넣으세요 */
    var news = '';
    if (PAGE === 'home') {
      news = '<div class="ft-news">' +
        '<div class="ft-news-item"><h3>SUBSCRIBE TO USUL NEWSLETTER</h3>' +
        '<p>' + esc(L({ ko: '우슬의 신제품과 무료 시향 이벤트, 게릴라 팝업, 감각 세션 소식을 가장 먼저 만나보세요', en: 'New products, free scent events and pop-ups, first.' })) + '</p>' +
        '<a href="#" data-news-open>' + esc(L({ ko: '우슬 뉴스레터 구독하기 ›', en: 'Subscribe to the newsletter ›' })) + '</a></div>' +
        '<div class="ft-news-item"><h3>SUBSCRIBE TO USUL KAKAO CHANNEL</h3>' +
        '<p>' + esc(L({ ko: '우슬의 신제품과 리미티드 에디션, 게릴라 팝업 소식을 가장 먼저 만나보세요', en: 'New products, limited editions and pop-ups, first.' })) + '</p>' +
        '<a href="https://pf.kakao.com/_aXxdTX" target="_blank" rel="noopener">' + esc(L({ ko: '우슬 카카오톡 채널 구독하기 ›', en: 'Follow on KakaoTalk ›' })) + '</a></div>' +
        '<div class="ft-news-item ft-sns"><h3>SNS</h3>' +
        '<a href="https://www.instagram.com/usul.official" target="_blank" rel="noopener">INSTAGRAM</a><a href="https://pf.kakao.com/_aXxdTX" target="_blank" rel="noopener">KAKAO CHANNEL</a></div>' +
        '</div>';
    }
    $('#ft').innerHTML = '<div class="wrap">' + news +
      '<div class="ft-top">' +
      '<nav class="ft-links">' + policy.map(function (l) {
        // 사이트맵은 다른 페이지로 가지 않고 창만 열기 때문에 data-smap 을 붙임
        if (l.smap) return '<a href="#" data-smap>' + esc(L(l.t)) + '</a>';
        return '<a href="' + pagePath(l.to) + (l.hash || '') + '">' + esc(L(l.t)) + '</a>';
      }).join('') + '</nav>' +
      '<a class="ft-mark" href="' + pagePath('#/') + '" aria-label="USUL"><img src="' + BASE + 'assets/img/usul/usul_logo.png" alt="USUL"></a>' +
      '<p class="ft-mail"><a href="mailto:' + D.brand.email + '">' + D.brand.email + '</a></p>' +
      '</div>' +
      '<div class="ft-info">' +
      '<span>' + esc(L({ ko: '우슬크루(주)', en: 'USUL Crew Inc.' })) + '</span>' +
      '<span>' + esc(L({ ko: '사업자번호 : 732-81-03947', en: 'Business reg. no. 732-81-03947' })) + '</span>' +
      '<span>' + esc(L({ ko: '대표 : 김잔디', en: 'CEO : Kim Jandi' })) + '</span>' +
      '<span>' + esc(L({ ko: '통신판매업신고번호 : 제2026-서울광진-1075호', en: 'Mail-order no. 제2026-서울광진-1075호' })) + '</span>' +
      '<span>' + esc(L(D.brand.address)) + '</span>' +
      '<span><a href="tel:' + tel + '">' + D.brand.phone + '</a></span>' +
      '<span><a href="mailto:' + D.brand.email + '">' + D.brand.email + '</a></span>' +
      '<span>' + esc(L(D.brand.hours)) + '</span>' +
      '<span class="cp">' + T('footer.rights') + '</span>' +
      '</div>' +
      (T('ft.note') ? '<p class="ft-note">' + T('ft.note') + '</p>' : '') +
      '</div>' +
      '<div class="ft-marquee" aria-hidden="true"><div class="ft-marquee-track">' +
      new Array(61).join('<img src="' + BASE + 'assets/img/usul/usul_logo.png" alt="">') +
      '</div></div>';
  }

  /* ==========================================================================
     페이지별 동작 — 05 탭 · 06 제품 상세 · 08 퀴즈 · 10 FAQ
     ========================================================================== */
  function mountPage() {
    if (PAGE === 'faq') mountFaq();
    if (PAGE === 'gift-finder') mountQuiz();
    if (PAGE === 'product') mountPdp();
  }

  /* ---- 05 센서리 세트 — 탭 -------------------------------------------------
     ★ 2026-12-21 수정 (예지님 요청: 탭 · 영어 전환 · 메인 '이 향 만나 보기'에서 수정사항이 사라지던 문제)
     예전: 탭을 누르거나 언어를 바꾸면 data.js 의 products 로 카드를 '새로 그려서'
           05_diffuser.html 에 직접 고친 카드(이름 · 노트 · 가격 · 링크 · .pcard-pepper 등)가 덮어써졌음.
     지금: 05_diffuser.html 의 #handGrid 안에 적힌 카드를 그대로 쓰고, 탭에 따라 '보이기 / 숨기기 · 묶기'만 함.
           → 카드 내용은 05_diffuser.html 만 고치면 모든 탭 · 영어 화면에 똑같이 나옵니다. (data.js 는 카드에 안 쓰임)
     카드 구분 방법(사진 파일 이름 기준, HTML 수정 필요 없음)
       종류: 사진 이름에 _edp → 향수 / _hand → 핸드 / _diffuser → 디퓨저
       향  : 사진 이름이 tomato · pepper · carrot 로 시작
       (직접 정하려면 카드 article 에 data-type="edp|hand|diffuser" data-scent="tomato|pepper|carrot" 를 붙이면 그 값이 우선) */
  var HAND_CARDS = null;   /* 05_diffuser.html 에 처음 적혀 있던 카드들(순서 그대로) */
  function handCards() {
    if (HAND_CARDS) return HAND_CARDS;
    var g = $('#handGrid');
    HAND_CARDS = g ? $$('.pcard', g) : [];
    HAND_CARDS.forEach(function (c) {
      var im = c.querySelector('img.base') || c.querySelector('img');
      var src = im ? (im.getAttribute('src') || '') : '';
      var file = src.split('/').pop();
      if (!c.getAttribute('data-type')) {
        c.setAttribute('data-type', /_hand/.test(file) ? 'hand' : /_diffuser/.test(file) ? 'diffuser' : 'edp');
      }
      if (!c.getAttribute('data-scent')) {
        var m = /^(tomato|pepper|carrot)/.exec(file);
        c.setAttribute('data-scent', m ? m[1] : '');
      }
    });
    return HAND_CARDS;
  }
  function paintHandGrid(mode) {
    var g = $('#handGrid');
    if (!g) return;
    var cards = handCards();
    mode = mode || 'all';
    var keep = document.createElement('div');   /* 지금 탭에 안 보이는 카드 보관함(지우지 않아야 영어 전환이 계속 적용됨) */
    keep.hidden = true; keep.className = 'hand-keep';
    var used = [];
    var html = document.createDocumentFragment();
    if (mode === 'scent') {
      ['tomato', 'pepper', 'carrot'].forEach(function (sc) {
        var s = D.scents[sc];
        var box = document.createElement('div'); box.style.marginBottom = '44px';
        box.innerHTML = '<p class="eyebrow">' + esc(s.en) + ' <span style="letter-spacing:0;font-family:var(--ko);color:#4A5258">' + esc(state.lang === 'en' ? '' : s.ko) + '</span></p>';
        var sets = document.createElement('div'); sets.className = 'sets';
        cards.forEach(function (c) { if (c.getAttribute('data-scent') === sc) { sets.appendChild(c); used.push(c); } });
        box.appendChild(sets); html.appendChild(box);
      });
    } else {
      var sets = document.createElement('div'); sets.className = 'sets';
      cards.forEach(function (c) {
        if (mode === 'all' || c.getAttribute('data-type') === mode) { sets.appendChild(c); used.push(c); }
      });
      html.appendChild(sets);
    }
    cards.forEach(function (c) { if (used.indexOf(c) < 0) keep.appendChild(c); });
    g.innerHTML = '';          /* 카드는 위에서 옮겨 두었으므로 빈 틀만 지워짐 */
    g.appendChild(html);
    g.appendChild(keep);       /* 보관함은 항상 맨 뒤 (05_diffuser.js 가 앞의 묶음 1~3번째에 #scent-* 를 붙임) */
  }
  /* ★ 2026-12-21 수정 끝 */

  /* ---- 06 제품 상세 — ?id= 로 제품을 바꿔 끼웁니다 ---------------------------
     이 페이지의 HTML 은 '야생토마토' 기준으로 적혀 있고, 주소에 ?id=green-pepper
     처럼 다른 제품이 오면 아래 함수가 글자 · 사진 · 버튼만 바꿔 줍니다.
     (레이아웃은 06_detail.html 을 그대로 씁니다) */
  function pdpEl(name) { return $('[data-pdp="' + name + '"]'); }
  function patchPdp() {
    var id = null;
    try { id = new URLSearchParams(location.search).get('id'); } catch (e) { }
    var p = id ? product(id) : product('wild-tomato');
    if (!p) return;
    var s = D.scents[p.scent] || null;
    var isSet = p.type === 'set';

    document.body.setAttribute('data-product', p.id);

    var crumb = pdpEl('crumb');
    if (crumb) crumb.lastChild.textContent = isSet ? L({ ko: ' 기프트', en: ' GIFT' }) : L({ ko: ' 제품', en: ' PRODUCT' });

    var eb = pdpEl('eyebrow');
    if (eb) eb.innerHTML = eyebrow(isSet ? '07 GIFT SET' : '06 PRODUCT',
      s ? (state.lang === 'ko' ? s.en : s.ko) : (p.type === 'diffuser' ? 'DIFFUSER' : 'GIFT SET'));

    var nm = pdpEl('name');
    if (nm) nm.textContent = L(p.name);
    var en = pdpEl('en');
    if (en) en.textContent = state.lang === 'ko' ? p.name.en : p.name.ko;
    var desc = pdpEl('desc');
    if (desc) desc.textContent = L(p.desc);

    var items = pdpEl('items');
    if (items) {
      items.hidden = !p.items;
      if (p.items) items.innerHTML = '<b style="font-family:var(--en);font-size:9px;letter-spacing:.16em;color:var(--mist)">SET</b> · ' + esc(L(p.items));
    }
    var badge = pdpEl('badge');
    if (badge) {
      badge.hidden = !p.badge;
      if (p.badge) badge.innerHTML = '<span class="tag green">' + esc(L(p.badge)) + '</span>';
    }

    var price = pdpEl('price');
    if (price) price.textContent = p.price != null ? won(p.price) : L({ ko: '가격 미정', en: 'TBA' });
    var size = pdpEl('size');
    if (size) size.textContent = (p.size || '') + (p.price != null && T('price.note') ? ' · ' + T('price.note') : '');

    // 사진 — 대표 사진 + 썸네일(대표 · 다른 컷 · 향 사진)
    var media = pdpEl('media');
    if (media) {
      var thumbs = [];
      if (p.img) thumbs.push(p.img);
      if (p.hover) thumbs.push(p.hover);
      if (s) thumbs.push(s.img);
      media.innerHTML = p.img
        ? '<div class="main"><img id="pdpMain" src="' + img(p.img) + '" alt="' + esc(L(p.name)) + '"></div>' +
          '<div class="pdp-thumbs">' + thumbs.map(function (f, i) {
            return '<button type="button" class="' + (i === 0 ? 'on' : '') + '" data-thumb="' + img(f) + '"><img src="' + img(f) + '" alt=""></button>';
          }).join('') + '</div>'
        : '<div class="main"><div class="artbox" style="aspect-ratio:4/5">' + IC.diffuser + '<span class="cap">' + esc(L(p.badge || '')) + '</span></div></div>';
    }

    // 향 노트 3단 (세트에는 없음)
    var notesBox = pdpEl('notes');
    if (notesBox) {
      if (s && !isSet) {
        notesBox.hidden = false;
        notesBox.innerHTML = '<div class="notes">' + ['top', 'middle', 'base'].map(function (k, i) {
          var lb = ['TOP', 'MIDDLE', 'BASE'][i];
          var ph = ['vine.jpg', s.img, 'grid.jpg'][i];
          return '<div class="note" data-note><button class="note-h" type="button" aria-expanded="false">' +
            '<span class="k">' + lb + '</span><span class="v">' + esc(L(s.notes[k])) + '</span><span class="ic">+</span></button>' +
            '<div class="note-b"><div class="in"><p>' + esc(L({
              ko: lb === 'TOP' ? '병을 열자마자 닿는 첫 향입니다. 30분 안에 가장 선명합니다.' :
                lb === 'MIDDLE' ? '피부에 닿아 피어나는 중심향입니다. 4–6시간 동안 이어집니다.' :
                  '가장 오래 남는 잔향입니다. 옷깃과 손목에서 하루 끝까지 남습니다.',
              en: lb === 'TOP' ? 'The first impression when the bottle opens, clearest in the first 30 minutes.' :
                lb === 'MIDDLE' ? 'The heart that blooms on skin, lasting 4 to 6 hours.' :
                  'The longest trace — on collar and wrist until the day ends.'
            })) + '</p><div class="ph"><img src="' + img(ph) + '" alt="" loading="lazy"></div></div></div></div>';
        }).join('') + '</div>';
      } else {
        notesBox.hidden = true;
        notesBox.innerHTML = '';
      }
    }

    // 수량 · 버튼 (가격이 없으면 '출시 알림 받기')
    var qty = pdpEl('qty');
    if (qty) qty.hidden = p.price == null;
    var acts = pdpEl('acts');
    if (acts) {
      acts.innerHTML = p.price != null
        ? '<button class="btn line" type="button" data-pdp-add="' + p.id + '">' + T('cta.cart') + '</button>' +
          '<button class="btn red" type="button" data-pdp-buy="' + p.id + '">' + T('cta.buyNow') + '</button>'
        : '<a class="btn line" href="' + pagePath('#/join') + '">' + esc(L({ ko: '출시 알림 받기', en: 'GET NOTIFIED' })) + '</a>';
    }

    // 함께 쓰기 (세트에는 없음)
    var layer = pdpEl('layer');
    if (layer) layer.hidden = isSet;

    // 아래 붙는 구매 바
    var pbar = pdpEl('pbar');
    if (pbar) {
      pbar.hidden = p.price == null;
      var pbName = $('[data-pdp="pbname"]', pbar);
      var pbPrice = $('[data-pdp="pbprice"]', pbar);
      if (pbName) pbName.textContent = L(p.short || p.name);
      if (pbPrice) pbPrice.textContent = won(p.price || 0);
      var pbBtn = $('[data-pdp-buy]', pbar);
      if (pbBtn) pbBtn.setAttribute('data-pdp-buy', p.id);
    }
    document.body.classList.toggle('has-pbar', p.price != null);

    document.title = (id ? L(p.name) : L(p.name)) + ' — USUL 우슬';
    bindPdpBits();
  }

  function bindPdpBits() {
    var main = $('#pdpMain');
    $$('[data-thumb]').forEach(function (b) {
      b.onclick = function () {
        if (!main) return;
        main.src = b.getAttribute('data-thumb');
        $$('[data-thumb]').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
      };
    });
    var qty = $('#pdpQty');
    $$('[data-pq]').forEach(function (b) {
      b.onclick = function () {
        if (!qty) return;
        var v = Math.max(1, Math.min(9, parseInt(qty.textContent, 10) + parseInt(b.getAttribute('data-pq'), 10)));
        qty.textContent = v;
      };
    });
    // 노트 접기/펼치기는 아래 '전역 클릭' 한 곳에서 처리합니다 (중복으로 걸면 두 번 열려 닫힙니다)
  }
  function mountPdp() { patchPdp(); }

  /* ---- 08 향으로 선물 고르기 — 4문항 -------------------------------------- */
  function quizHTML() {
    var qs = D.quiz;
    if (state.quiz.step >= qs.length) return quizResult();

    var step = state.quiz.step;
    var q = qs[step];
    var ans = state.quiz.ans[q.key];
    var pct = Math.round(((step + 1) / qs.length) * 100);

    var opts = q.opts.map(function (o) {
      return '<button class="opt ' + (ans === o.v ? 'on' : '') + '" type="button" data-opt="' + o.v + '">' +
        '<span class="t">' + esc(L(o.label)) + '</span><span class="s">' + esc(L(o.sub)) + '</span></button>';
    }).join('');

    return '<div class="quiz">' +
      '<div class="quiz-meta"><span>QUESTION ' + (step + 1) + ' / ' + qs.length + '</span><span>' + esc(L({ ko: '향으로 선물 고르기', en: 'GIFT FINDER' })) + '</span></div>' +
      '<div class="quiz-bar"><i style="width:' + pct + '%"></i></div>' +
      '<h2 class="quiz-q">' + esc(L(q.q)) + '</h2>' +
      '<div class="quiz-opts">' + opts + '</div>' +
      '<div class="quiz-nav">' +
      '<button class="btn line sm" type="button" data-qprev ' + (step === 0 ? 'style="visibility:hidden"' : '') + '>← ' + T('prev') + '</button>' +
      '<button class="btn sm" type="button" data-qnext ' + (ans ? '' : 'disabled') + '>' + T('next') + ' →</button>' +
      '</div></div>';
  }

  function quizResult() {
    var a = state.quiz.ans;
    var scentKey = a.taste === 'green' ? 'pepper' : a.taste === 'flower' ? 'carrot' : 'tomato';
    /* 4번째 문항(선물 크기)이 세트를 정함. 답이 없으면 예전 규칙 */
    var setId = a.size === 'light' ? 'discovery-set' : a.size === 'hand' ? 'hand-trio' : a.size === 'full' ? 'ritual-set'
      : a.moment === 'special' ? 'ritual-set' : a.who === 'friend' ? 'hand-trio' : 'discovery-set';
    var sp = product(setId);
    var scent = D.scents[scentKey];

    return '<div class="quiz">' +
      '<div class="quiz-meta"><span>' + esc(L({ ko: '추천 결과', en: 'YOUR MATCH' })) + '</span><span>1 MIN</span></div>' +
      '<div class="quiz-bar"><i style="width:100%"></i></div>' +
      '<h2 class="quiz-q">' + esc(L({ ko: '이 조합을 권합니다', en: 'We would recommend' })) + '</h2>' +
      '<div class="quiz-res">' +
      '<div class="rec"><span class="lb">SET</span><h4>' + esc(L(sp.name)) + '</h4>' +
      '<p>' + esc(L(sp.items || sp.desc)) + ' · ' + won(sp.price) + '</p>' +
      '<div class="btns"><a class="btn red" href="' + pagePath('#/product/' + sp.id) + '">' + esc(L({ ko: '세트 보기', en: 'VIEW SET' })) + '</a>' +
      '<a class="btn line" href="' + pagePath('#/store') + '">' + T('cta.scent') + '</a></div></div>' +
      '<div class="rec"><span class="lb">SCENT</span><h4>' + esc(L(scent)) + '</h4>' +
      '<p>' + esc(L(scent.line)) + '</p>' +
      '<div class="btns"><a class="btn red" href="' + pagePath('#/product/' + ({ tomato: 'wild-tomato', pepper: 'green-pepper', carrot: 'carrot-blossom' }[scentKey])) + '">' + esc(L({ ko: '이 향 보기', en: 'VIEW SCENT' })) + '</a>' +
      '<a class="btn line" href="' + pagePath('#/store') + '">' + T('cta.scent') + '</a></div></div>' +
      '</div>' +
      '<div class="quiz-nav"><button class="btn line sm" type="button" data-qreset>← ' + esc(L({ ko: '다시 고르기', en: 'START AGAIN' })) + '</button>' +
      '<a class="link" href="' + pagePath('#/gift') + '">' + esc(L({ ko: '기프트 세트 전체', en: 'ALL GIFT SETS' })) + '<span class="ar">→</span></a></div>' +
      '</div>';
  }

  function mountQuiz() {
    var box = $('#quizBox');
    if (!box) return;
    box.onclick = function (e) {
      var opt = e.target.closest('[data-opt]');
      if (opt) {
        var q = D.quiz[state.quiz.step];
        state.quiz.ans[q.key] = opt.getAttribute('data-opt');
        box.innerHTML = quizHTML();
        return;
      }
      if (e.target.closest('[data-qnext]')) {
        state.quiz.step = Math.min(D.quiz.length, state.quiz.step + 1);
        box.innerHTML = quizHTML();
        return;
      }
      if (e.target.closest('[data-qprev]')) {
        state.quiz.step = Math.max(0, state.quiz.step - 1);
        box.innerHTML = quizHTML();
        return;
      }
      if (e.target.closest('[data-qreset]')) {
        state.quiz = { step: 0, ans: {} };
        box.innerHTML = quizHTML();
      }
    };
  }

  /* ---- 10 FAQ — 분류 칩 + 아코디언 ---------------------------------------- */
  function mountFaq() {
    $$('.faq-group .faq-item').forEach(function (item) {
      var q = $('.faq-q', item);
      var a = $('.faq-a', item);
      if (!q || !a) return;
      q.onclick = function () {
        var open = item.classList.toggle('open');
        a.style.maxHeight = open ? a.scrollHeight + 'px' : '0px';
      };
    });
  }

  /* ==========================================================================
     폼 — 시향지 신청(02) · 1:1 문의(09)  ※ 시안용이라 실제로 보내지 않습니다
     ========================================================================== */
  function handleForm(form) {
    if (!form) return;
    var kind = form.getAttribute('data-form');
    var ok = true;

    function need(name, test) {
      var el = form.querySelector('[name="' + name + '"]');
      if (!el) return;
      var field = el.closest('.field');
      var pass = test(el.value.trim());
      field.classList.toggle('bad', !pass);
      if (!pass) ok = false;
    }

    need('name', function (v) { return v.length >= 1; });
    need('tel', function (v) { return v.replace(/[^0-9]/g, '').length >= 8 || /.+@.+\..+/.test(v); });
    if (kind === 'scent') need('addr', function (v) { return v.length >= 5; });
    if (kind === 'contact') need('msg', function (v) { return v.length >= 10; });
    var brand = form.querySelector('[name="brand"]');   /* (12/18) 협업 칸이 열려 있을 때만 브랜드 · 회사명 필수 */
    if (brand && !brand.closest('[hidden]')) need('brand', function (v) { return v.length >= 1; });
    need('email', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); });   // (12/17) 09 문의 이메일 칸 따로 (이메일 칸이 있는 폼만 검사)

    var agree = form.querySelector('[name="agree"]');
    if (agree && !agree.checked) {
      ok = false;
      agree.closest('.check').style.color = 'var(--red)';
      setTimeout(function () { agree.closest('.check').style.color = ''; }, 2200);
    }

    if (!ok) {
      var first = form.querySelector('.field.bad input, .field.bad textarea');
      if (first) first.focus();
      return;
    }

    /* 입력 검사를 통과하면 여기까지 옵니다.
       Supabase를 연결하기 전이라서 안내 글자만 띄웁니다.
       (나중에 Supabase를 연결하면 이 자리에 fetch() 저장 코드를 넣으면 됩니다)
       (12/18) 화면 안내는 시안 티 나지 않게 접수 문구로 */
    var tp = form.querySelector('[name="type"]');
    if (tp && tp.value === '협업 · 입점 · 제휴') toast(L({ ko: '제안이 접수되었습니다. 5영업일 안에 메일로 회신드릴게요.', en: 'Proposal received. We will reply by email within 5 business days.' }));
    else toast(L({ ko: '문의가 접수되었습니다. 확인 후 연락드릴게요.', en: 'Message received. We will be in touch soon.' }));
  }

  /* ==========================================================================
     스크롤 · 등장 효과 (GSAP 없이 IntersectionObserver 로)
     ========================================================================== */
  var io = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('.rv,.rv-fig').forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (io) io.disconnect();
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0.05 }   /* (12/23 회의록) 섹션이 들어올 때 더 일찍 나타나기 시작 */);
    $$('.rv,.rv-fig').forEach(function (el) { io.observe(el); });
  }

  function drawLines() {
    var logos = $$('.logodraw');
    if (!logos.length) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    logos.forEach(function (box) {
      var img = $('img', box);
      if (!img) return;
      if (reduce) { img.style.clipPath = 'inset(0 0% 0 0)'; return; }
      var r = box.getBoundingClientRect();
      var start = window.innerHeight * 0.94;
      var end = window.innerHeight * 0.45;
      var p = (start - r.top) / (start - end);
      p = Math.max(0, Math.min(1, p));
      img.style.clipPath = 'inset(0 ' + ((1 - p) * 100).toFixed(1) + '% 0 0)';
    });
  }

  /* ==========================================================================
     사이트 맵 (발표용) · 토스트
     ========================================================================== */
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }
  function closeSmap() {
    $('#smap').classList.remove('open');
    $('#smap').setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
  }
  function openSmap() {
    var rows = [
      ['00', '', { ko: '홈', en: 'HOME' }], ['01', 'brand', { ko: '브랜드 스토리', en: 'BRAND STORY' }],
      ['02', 'store', { ko: '시향 스토어', en: 'SCENT STORE' }], ['03', 'signature', { ko: '컬렉션', en: 'COLLECTION' }],
      ['04', 'season', { ko: '시즌라인', en: 'SEASON LINE' }], ['05', 'hand', { ko: '센서리 세트', en: 'SENSORY SET' }],
      ['07', 'gift-finder', { ko: '향으로 선물 고르기', en: 'GIFT FINDER' }],
      ['08', 'gift', { ko: '기프트 세트', en: 'GIFT SETS' }], ['09', 'contact', { ko: '1:1 문의', en: '1:1 CONTACT' }],
      ['10', 'faq', { ko: 'FAQ', en: 'FAQ' }], ['11', 'benefit', { ko: '베네핏', en: 'BENEFIT' }],
      ['', 'join', { ko: '회원가입', en: 'SIGN UP' }]
    ];
    $('#smap').innerHTML = '<button class="smap-close" type="button" data-smap-close>CLOSE ✕</button>' +
      '<div class="smap-in">' + eyebrow('', 'SITEMAP', 'line') +
      '<h2 class="h1">' + T('sitemap.title') + '</h2><p class="small">' + T('sitemap.sub') + '</p>' +
      '<div class="smap-list">' + rows.map(function (r) {
        return '<a href="' + pagePath('#/' + r[1]) + '"><span class="no">' + r[0] + '</span>' + esc(L(r[2])) + '</a>';
      }).join('') + '</div></div>';
    $('#smap').classList.add('open');
    $('#smap').setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
  }

  /* ==========================================================================
     전역 클릭 — 담기 · 장바구니 · 탭 · 노트 · 칩 · 복사 · 메뉴
     ========================================================================== */
  function closeAuthModal() {
    var m = $('#authModal');
    if (m) m.classList.remove('open');
  }
  function openAuthModal() {
    var m = $('#authModal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'authModal';
      m.className = 'auth-modal';
      document.body.appendChild(m);
    }
    var user = localStorage.getItem('usul_user');
    if (user) {
      m.innerHTML = '<div class="auth-card"><button class="auth-close" type="button" data-auth-close>×</button>' +
        '<h3>' + esc(user) + '</h3>' +
        '<p class="sub">로그인 상태입니다. 신규 10% 쿠폰 · 시향지 3종 무료 혜택을 이용하실 수 있어요.</p>' +
        '<div class="auth-actions"><button class="btn line" type="button" data-auth-logout>로그아웃</button>' +
        '<button class="btn red" type="button" data-auth-guest>시향지 3종 신청하기</button></div></div>';
    } else {
      m.innerHTML = '<div class="auth-card"><button class="auth-close" type="button" data-auth-close>×</button>' +
        '<h3>로그인 / 비회원 이용</h3>' +
        '<p class="sub">회원 로그인 또는 가입 없이 비회원으로 바로 시향 신청·주문을 진행할 수 있습니다.</p>' +
        '<div class="auth-field"><input id="authEmail" type="email" placeholder="이메일"></div>' +
        '<div class="auth-field"><input id="authPw" type="password" placeholder="비밀번호"></div>' +
        '<div class="auth-actions"><button class="btn red" type="button" data-auth-login>로그인</button></div>' +
        '<p class="auth-join">아직 회원이 아니신가요? <a href="' + pagePath('#/join') + '">회원가입</a> <span>· 가입 즉시 10% 쿠폰</span></p>' +   // (12/17) 회원가입 연결
        '<div class="auth-div">가입 없이 바로 이용하실 수 있어요</div>' +
        '<div class="auth-actions"><button class="btn line" type="button" data-auth-guest>비회원으로 바로 시향 신청</button>' +
        '<button class="btn line" type="button" data-auth-close>비회원으로 계속 둘러보기</button></div></div>';
    }
    m.classList.add('open');
  }


  /* ==========================================================================
     뉴스레터 구독 모달 (푸터 '우슬 뉴스레터 구독하기' 를 누르면 열림)
     --------------------------------------------------------------------------
     - 이메일 주소 + 개인정보 수집·이용 동의(필수) 두 가지를 받습니다.
     - 검사: 이메일 모양(아이디@주소.도메인) 인지, 동의 체크를 했는지
     - 통과하면 '구독 완료' 화면으로 바뀝니다.
     ※ 아직 Supabase 연결 전이라 실제로 저장하지 않습니다.
       연결할 때는 아래 newsSubmit() 의 '저장 자리' 에 저장 코드를 넣으면 됩니다.
     ========================================================================== */
  function openNewsModal() {
    var m = $('#newsModal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'newsModal';
      m.className = 'news-modal';
      document.body.appendChild(m);
    }
    var ko = state.lang === 'ko';
    var privacyUrl = pagePath('#/policy') + '#privacy';  // 개인정보처리방침 페이지 주소
    m.innerHTML =
      '<form class="news-card" novalidate>' +
        '<button class="news-close" type="button" data-news-close aria-label="' + (ko ? '닫기' : 'Close') + '">×</button>' +
        '<h3>SUBSCRIBE TO USUL NEWSLETTER</h3>' +
        '<p class="news-sub">' + (ko ? '머리에서 몸으로, 생각에서 감각으로 돌아오는 이야기를 뉴스레터로 만나보세요' : 'Stories that bring you from your head back to your body.') + '</p>' +
        '<label class="news-label" for="newsEmail">' + (ko ? '이메일 주소' : 'Email') + ' <span class="news-dot">•</span></label>' +
        '<input class="news-input" id="newsEmail" name="email" type="email" placeholder="hello@usul.kr" autocomplete="email">' +
        '<p class="news-err" id="newsEmailErr"></p>' +
        '<label class="news-check">' +
          '<input type="checkbox" id="newsAgree" name="agree">' +
          '<span>(' + (ko ? '필수' : 'Required') + ') ' +
            '<a href="' + privacyUrl + '" target="_blank" rel="noopener">' + (ko ? '개인정보 수집 및 이용' : 'Privacy policy') + '</a>' +
            (ko ? '에 동의합니다.' : ' — I agree.') + '</span>' +
        '</label>' +
        '<p class="news-err" id="newsAgreeErr"></p>' +
        '<button class="news-btn" type="submit">' + (ko ? '구독하기' : 'Subscribe') + '</button>' +
      '</form>';
    m.classList.add('open');
    document.body.classList.add('lock');
    setTimeout(function () { var i = $('#newsEmail'); if (i) i.focus(); }, 50);
  }

  function closeNewsModal() {
    var m = $('#newsModal');
    if (m) m.classList.remove('open');
    document.body.classList.remove('lock');
  }

  function newsSubmit(form) {
    var ko = state.lang === 'ko';
    var email = $('#newsEmail').value.trim();
    var agree = $('#newsAgree').checked;
    var ok = true;

    // 이메일 모양 검사 : 글자@글자.글자
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    $('#newsEmailErr').textContent = emailOk ? '' : (ko ? '이메일 주소를 정확히 입력해 주세요.' : 'Please enter a valid email.');
    $('#newsEmail').classList.toggle('bad', !emailOk);
    if (!emailOk) ok = false;

    // 동의 체크 검사
    $('#newsAgreeErr').textContent = agree ? '' : (ko ? '개인정보 수집 및 이용에 동의해 주세요.' : 'Please agree to continue.');
    if (!agree) ok = false;

    if (!ok) { if (!emailOk) $('#newsEmail').focus(); return; }

    /* ---- 저장 자리 (Supabase 연결 후 여기에 저장 코드) ---- */

    // 완료 화면으로 바꾸기
    form.innerHTML =
      '<button class="news-close" type="button" data-news-close aria-label="' + (ko ? '닫기' : 'Close') + '">×</button>' +
      '<h3>THANK YOU</h3>' +
      '<p class="news-sub">' + esc(email) + (ko ? ' 로 구독 신청이 접수되었습니다.<br>우슬의 새로운 소식을 가장 먼저 보내드릴게요.' : ' — you are subscribed.') + '</p>' +
      '<button class="news-btn" type="button" data-news-close>' + (ko ? '확인' : 'OK') + '</button>';
  }

  // 뉴스레터 폼 제출 (구독하기 버튼 · 엔터키 모두 여기로)
  document.addEventListener('submit', function (e) {
    if (e.target.closest('#newsModal')) { e.preventDefault(); newsSubmit(e.target); }
  });
  // ESC 키로 뉴스레터 모달 닫기
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && $('#newsModal.open')) closeNewsModal();
  });

  document.addEventListener('click', function (e) {
    var t = e.target;

    // 뉴스레터 모달 열기 · 닫기 · 바깥(검은 배경) 클릭 시 닫기
    if (t.closest('[data-news-open]')) { e.preventDefault(); openNewsModal(); return; }
    if (t.closest('[data-news-close]')) { closeNewsModal(); return; }
    if (t.id === 'newsModal') { closeNewsModal(); return; }

    if (t.closest('[data-lang]')) {
      setLang(t.closest('[data-lang]').getAttribute('data-lang'));
      return;
    }
    if (t.closest('[data-auth-open]')) { closeMobile(); openAuthModal(); return; }
    if (t.closest('[data-auth-close]')) { closeAuthModal(); return; }
    if (t.closest('[data-auth-login]')) {
      var em = ($('#authEmail') && $('#authEmail').value.trim()) || 'usul@example.com';
      localStorage.setItem('usul_user', em);
      renderHeader(); openAuthModal(); return;
    }
    if (t.closest('[data-auth-logout]')) {
      localStorage.removeItem('usul_user');
      renderHeader(); closeAuthModal(); return;
    }
    if (t.closest('[data-auth-guest]')) {
      closeAuthModal();
      location.href = pagePath('#/store');
      return;
    }
    if (t.closest('[data-burger]')) { openMobile(); return; }
    if (t.closest('[data-mclose]')) { closeMobile(); return; }
    if (t.closest('[data-cart-open]')) { closeMobile(); renderCart(); openCart(); return; }
    if (t.closest('[data-cart-close]')) { closeCart(); return; }
    if (t.closest('[data-soon]')) { e.preventDefault(); toast(L({ ko: '링크 연결 예정입니다.', en: 'Link coming soon.' })); return; }
    if (t.closest('[data-coupon-apply]')) { applyCoupon(); return; }
    if (t.closest('[data-coupon-remove]')) { removeCoupon(); return; }
    if (t.closest('[data-checkout]')) { checkout(); return; }
    if (t.closest('[data-rm]')) {
      var line = t.closest('[data-line]');
      if (line) removeLine(line.getAttribute('data-line'));
      return;
    }
    if (t.closest('[data-qty]')) {
      var li = t.closest('[data-line]');
      if (li) setQty(li.getAttribute('data-line'), parseInt(t.closest('[data-qty]').getAttribute('data-qty'), 10));
      return;
    }
    if (t.closest('[data-add]')) { addToCart(t.closest('[data-add]').getAttribute('data-add'), 1); return; }
    if (t.closest('[data-pdp-add]')) {
      var q = $('#pdpQty');
      addToCart(t.closest('[data-pdp-add]').getAttribute('data-pdp-add'), q ? parseInt(q.textContent, 10) : 1);
      return;
    }
    if (t.closest('[data-pdp-buy]')) {
      var q2 = $('#pdpQty');
      addToCart(t.closest('[data-pdp-buy]').getAttribute('data-pdp-buy'), q2 ? parseInt(q2.textContent, 10) : 1);
      return;
    }
    if (t.closest('[data-rail]')) {
      var rail = $('.rail');
      if (rail) rail.scrollBy({ left: parseInt(t.closest('[data-rail]').getAttribute('data-rail'), 10) * rail.clientWidth * 0.8, behavior: 'smooth' });
      return;
    }
    if (t.closest('[data-tab]')) {
      var mode = t.closest('[data-tab]').getAttribute('data-tab');
      state.tab = mode;
      $$('.tab').forEach(function (b) { b.classList.toggle('on', b === t.closest('[data-tab]')); });
      /* (12/23) 아래로 내려온 상태에서 탭을 누르면 상품 목록 처음으로 */
      var hg = $('#handGrid'); if (hg && hg.getBoundingClientRect().top < 100) window.scrollTo({ top: hg.getBoundingClientRect().top + window.scrollY - 140, behavior: 'auto' });
      paintHandGrid(mode);
      return;
    }
    if (t.closest('[data-note] .note-h')) {
      var note = t.closest('[data-note]');
      var body = $('.note-b', note);
      var open = note.classList.toggle('open');
      $('.note-h', note).setAttribute('aria-expanded', open ? 'true' : 'false');
      body.style.maxHeight = open ? body.scrollHeight + 'px' : '0px';
      return;
    }
    if (t.closest('[data-faqcat]')) {
      var idx = t.closest('[data-faqcat]').getAttribute('data-faqcat');
      $$('.chip').forEach(function (c) { c.classList.toggle('on', c === t.closest('[data-faqcat]')); });
      $$('.faq-group').forEach(function (gr) { gr.style.display = gr.getAttribute('data-group') === idx ? '' : 'none'; });
      // 접힌 상태로 돌아가기
      $$('.faq-group .faq-item.open').forEach(function (it) {
        it.classList.remove('open');
        var a = $('.faq-a', it);
        if (a) a.style.maxHeight = '0px';
      });
      return;
    }
    if (t.closest('[data-copy]')) {
      var code = t.closest('[data-copy]').getAttribute('data-copy');
      try {
        var codeEl = $('#couponCode');
        if (codeEl && window.getSelection) {
          var range = document.createRange();
          range.selectNodeContents(codeEl);
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
      } catch (err) { }
      toast(code + ' · ' + L({ ko: '길게 눌러 복사하세요', en: 'press and hold to copy' }));
      return;
    }
    if (t.closest('[data-lang-pop]')) { toggleLangPop(); return; }
    if (!t.closest('.lang-wrap')) { closeLangPop(); }
    if (t.closest('[data-search-open]')) { closeMobile(); openSearch(); return; }
    if (t.closest('[data-search-close]')) { closeSearch(); return; }
    if (t.closest('[data-smap]')) { e.preventDefault(); openSmap(); return; }   // 푸터 링크(href="#")가 맨 위로 튀지 않게
    if (t.closest('[data-smap-close]')) { closeSmap(); return; }
    if (t.closest('[data-intro-skip]')) { endIntro(); return; }
    if (t.closest('#drop')) { location.href = pagePath('#/store'); return; }
    if (t.closest('#talkbtn')) { if (window.usulTalk) window.usulTalk.toggle(); else location.href = pagePath('#/contact'); return; }   // (12/18) 1:1 TALK = 작은 상담 창 (29번)

    var submit = t.closest('form[data-form] button[type="submit"]');
    if (submit) { e.preventDefault(); handleForm(submit.closest('form')); return; }

    if (t.id === 'scrim') { closeCart(); }
  });

  /* ==========================================================================
     KO / EN 언어 전환
     --------------------------------------------------------------------------
     페이지 HTML 의 글자에는 data-en="English" 가 붙어 있습니다.
     전환할 때 그 글자로 바꾸고, 처음 국문은 data-ko-text 에 기억해 둡니다.
     ========================================================================== */
  var LANG_ATTRS = [
    ['data-en-label', 'aria-label'],
    ['data-en-placeholder', 'placeholder'],
    ['data-en-alt', 'alt'],
    ['data-en-title', 'title']
  ];

    var KO_HTML = new WeakMap();   // data-en 요소의 처음 국문 HTML
  function applyStaticLang(lang) {
    $$('[data-en]').forEach(function (el) {
      if (!KO_HTML.has(el)) KO_HTML.set(el, el.innerHTML);
      if (lang === 'en') {
        el.innerHTML = esc(el.getAttribute('data-en')).replace(/&lt;br\s*\/?&gt;/gi, '<br>');
        el.setAttribute('data-lang-now', 'en');
      } else if (el.getAttribute('data-lang-now') === 'en') {
        el.innerHTML = KO_HTML.get(el);
        el.setAttribute('data-lang-now', 'ko');
      }
    });
    $$('[data-i18n]').forEach(function (el) { el.textContent = T(el.getAttribute('data-i18n')); });
    document.documentElement.lang = lang;
  }

  var TITLES = {
    home: { ko: '홈', en: 'HOME' }, brand: { ko: '브랜드 스토리', en: 'BRAND STORY' },
    store: { ko: '시향 스토어', en: 'SCENT STORE' }, signature: { ko: '컬렉션', en: 'COLLECTION' },
    season: { ko: '시즌라인', en: 'SEASON LINE' }, hand: { ko: '센서리 세트', en: 'SENSORY SET' },
    product: { ko: '제품 상세', en: 'PRODUCT' }, gift: { ko: '기프트 세트', en: 'GIFT SETS' },
    'gift-finder': { ko: '향으로 선물 고르기', en: 'GIFT FINDER' }, contact: { ko: '1:1 문의', en: '1:1 CONTACT' },
    faq: { ko: 'FAQ', en: 'FAQ' }, benefit: { ko: '베네핏', en: 'BENEFIT' },
    join: { ko: '회원가입', en: 'SIGN UP' }
  };

  function paintTitle() {
    var t = TITLES[PAGE] || TITLES.home;
    if (PAGE === 'product') {
      var h1 = $('.pdp-info h1');
      if (h1) { document.title = h1.textContent + ' — USUL 우슬'; return; }
    }
    document.title = (PAGE === 'home' ? 'USUL 우슬 — ' + L(D.brand.tagline) : L(t) + ' — USUL 우슬');
  }

  function setLang(lang) {
    if (lang !== 'ko' && lang !== 'en') return;
    state.lang = lang;
    try { localStorage.setItem('usul_lang', lang); } catch (e) { }
    applyStaticLang(lang);
    renderHeader(); renderFooter(); renderMobile(); renderCart();
    if ($('#smap').classList.contains('open')) openSmap();
    // 자바스크립트가 그리는 부분은 다시 그립니다
    if (PAGE === 'gift-finder') { var box = $('#quizBox'); if (box) box.innerHTML = quizHTML(); }
    if (PAGE === 'hand') paintHandGrid(state.tab);
    if (PAGE === 'product') patchPdp();
    paintTitle();
  }


  function toggleLangPop() {
    var pop = $('#langPop');
    if (!pop) return;
    var on = pop.classList.toggle('open');
    pop.setAttribute('aria-hidden', on ? 'false' : 'true');
  }
  function closeLangPop() {
    var pop = $('#langPop');
    if (pop) { pop.classList.remove('open'); pop.setAttribute('aria-hidden', 'true'); }
  }
  function openSearch() {
    var bar = $('#searchBar');
    if (!bar) return;
    bar.classList.add('open');
    bar.setAttribute('aria-hidden', 'false');
    renderSearchResults('');
    var inp = $('#searchInput');
    if (inp) { inp.value = ''; setTimeout(function(){ inp.focus(); }, 60); }
  }
  function closeSearch() {
    var bar = $('#searchBar');
    if (bar) { bar.classList.remove('open'); bar.setAttribute('aria-hidden', 'true'); }
  }
  function renderSearchResults(q) {
    var res = $('#searchRes');
    if (!res) return;
    q = String(q || '').trim().toLowerCase();
    var pages = [
      { no:'01', ko:'브랜드 스토리', en:'BRAND STORY', to:'#/brand' },
      { no:'02', ko:'시향 스토어 (시향 예약)', en:'SCENT STORE', to:'#/store' },
      { no:'03', ko:'컬렉션', en:'COLLECTION', to:'#/signature' },
      { no:'04', ko:'시즌라인', en:'SEASON LINE', to:'#/season' },
      { no:'05', ko:'센서리 세트', en:'SENSORY SET', to:'#/hand' },
      { no:'07', ko:'향으로 선물 고르기', en:'GIFT FINDER', to:'#/gift-finder' },
      { no:'08', ko:'기프트 세트', en:'GIFT SETS', to:'#/gift' },
      { no:'09', ko:'1:1 문의', en:'1:1 CONTACT', to:'#/contact' },
      { no:'10', ko:'FAQ', en:'FAQ', to:'#/faq' },
      { no:'11', ko:'베네핏', en:'BENEFIT', to:'#/benefit' },
      { no:'', ko:'회원가입', en:'SIGN UP', to:'#/join' }
    ];
    var matchedProds = D.products.filter(function(p) {
      if (!q) return true;
      var hay = [p.name.ko, p.name.en, p.short ? p.short.ko : '', p.short ? p.short.en : '', p.scent || ''].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    }).slice(0, 4);
    var matchedPages = pages.filter(function(pg) {
      if (!q) return false;
      return (pg.ko + ' ' + pg.en).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 4);

    if (!matchedProds.length && !matchedPages.length) {
      res.innerHTML = '<p class="search-empty">' + esc(T('search.empty')) + '</p>';
      return;
    }
    var html = '';
    if (matchedPages.length) {
      html += '<div class="search-sec"><p class="search-hd">PAGES</p>' +
        matchedPages.map(function(pg) {
          return '<a class="search-pg" href="' + pagePath(pg.to) + '" data-search-close><span>' + pg.no + '</span><b>' + esc(L({ko:pg.ko, en:pg.en})) + '</b></a>';
        }).join('') + '</div>';
    }
    if (matchedProds.length) {
      html += '<div class="search-sec"><p class="search-hd">' + (q ? 'PRODUCTS' : esc(L({ko:'추천 제품', en:'FEATURED'}))) + '</p><div class="search-grid">' +
        matchedProds.map(function(p) {
          var th = p.img ? '<img src="' + img(p.img) + '" alt="">' : '';
          var dest = p.scent ? '#/signature' : '#/gift';
          return '<div class="search-item"><a href="' + pagePath(dest) + '" data-search-close>' + th + '<div><b>' + esc(L(p.short || p.name)) + '</b><span>' + (p.price ? won(p.price) : esc(L(p.badge || ''))) + '</span></div></a>' +
            (p.price && !p.badge ? '<button type="button" class="btn line sm" data-add="' + p.id + '">' + T('cta.buy') + '</button>' : '') +
            '</div>';
        }).join('') + '</div></div>';
    }
    res.innerHTML = html;
  }
  document.addEventListener('input', function(e) {
    if (e.target && e.target.id === 'searchInput') renderSearchResults(e.target.value);
  });

  /* ==========================================================================
     시작
     ========================================================================== */
  function endIntro() {
    var el = $('#intro');
    if (!el || el.classList.contains('done')) return;
    el.classList.add('done');
    try { sessionStorage.setItem('usul_intro_v04', '1'); } catch (e) { }
    setTimeout(function () { el.setAttribute('aria-hidden', 'true'); }, 850);
  }

  function startIntro() {
    var seen = false;
    try { seen = sessionStorage.getItem('usul_intro_v04') === '1'; } catch (e) { }
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var el = $('#intro');
    if (!el) return;
    // 이미 본 사람 / 모션 줄이기 설정: 깜빡임 없이 바로 숨김
    if (seen || reduce) { el.style.display = 'none'; endIntro(); return; }
    // 영상이 끝나면 닫고, 영상이 안 나오는 경우를 대비해 4초 뒤에도 닫는다 (영상 길이 2.5초보다 길게)
    var v = $('#introVideo');
    if (v) v.addEventListener('ended', endIntro);
    setTimeout(endIntro, 4000);
  }

  function boot() {
    var saved = 'ko';
    try { saved = localStorage.getItem('usul_lang') || 'ko'; } catch (e) { }
    state.lang = saved;
    state.cart = loadCart();

    renderHeader();
    renderFooter();
    renderMobile();
    renderCart();
    applyStaticLang(state.lang);

    mountPage();
    paintTitle();
    observeReveals();
    drawLines();
    startIntro();   // 홈의 로고 인트로 (#intro 가 있는 페이지에서만 동작)

    /* ---------- 오른쪽 플로팅 버튼 3개 (UP · 무료 시향 · 1:1 TALK) ----------
       평소에는 화면 오른쪽 아래에 고정되어 있다가,
       푸터가 보이기 시작하면 푸터 맨 위에서 20px 아래 오른쪽에 붙어서 함께 스크롤됩니다.
       (검은 마키 띠 위로 버튼이 겹치지 않게 하기 위해서) */
    var upBtn = document.createElement('button');
    upBtn.className = 'upbtn';
    upBtn.id = 'upbtn';
    upBtn.type = 'button';
    upBtn.setAttribute('aria-label', '맨 위로');
    upBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg><span>TOP</span>';
    upBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.body.appendChild(upBtn);

    /* 무료 시향 · 1:1 TALK 아이콘을 새 디자인으로 교체 (각 페이지 HTML은 그대로 두고 여기서 한 번에 바꿈) */
    var dropIco = $('#drop svg'), talkIco = $('#talkbtn svg');
    if (dropIco) dropIco.outerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c3.4 4.1 5.6 7.4 5.6 10.4a5.6 5.6 0 0 1-11.2 0C6.4 10.4 8.6 7.1 12 3Z"/><path d="M10.8 13.6v3.4M9.1 15.3h3.4" stroke-linecap="round"/></svg>';
    if (talkIco) talkIco.outerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 5h12A1.5 1.5 0 0 1 20 6.5v8a1.5 1.5 0 0 1-1.5 1.5H9.5L5 20V6.5A1.5 1.5 0 0 1 6.5 5Z"/></svg>';

    function placeFloatButtons() {
      var ft = $('#ft'), dropEl = $('#drop'), talkEl = $('#talkbtn');
      if (!ft || !dropEl || !talkEl) return;
      var list = [upBtn, dropEl, talkEl];
      /* 1) 먼저 평소 위치(오른쪽 아래 고정)로 되돌리고 위치를 잰다 */
      list.forEach(function (el) { el.style.position = ''; el.style.top = ''; el.style.bottom = ''; });
      upBtn.classList.toggle('show', window.scrollY > 300);
      /* (12/24) 1024px 이하: 화면 오른쪽 아래에 고정.
         맨 아래 검정 로고 띠나 하단 구매 · 신청 줄이 보이면 그 높이만큼 위로 올라감 */
      if (window.matchMedia('(max-width:1024px)').matches) {
        var lift = 0, band = ft.querySelector('.ft-marquee');
        if (band) lift = window.innerHeight - band.getBoundingClientRect().top;
        document.querySelectorAll('.buybar.on, .st-sticky.on').forEach(function (el) { lift = Math.max(lift, el.offsetHeight); });
        document.body.style.setProperty('--fb-lift', Math.max(0, Math.round(lift)) + 'px');
        return;
      }
      var stackTop = upBtn.getBoundingClientRect().top;
      /* 2) 푸터의 문서 기준 맨 위 위치 (푸터는 문서 맨 끝에 있음) */
      var ftDocTop = document.documentElement.scrollHeight - ft.offsetHeight;
      var ftTopInView = ftDocTop - window.scrollY;
      if (ftTopInView + 20 <= stackTop) {
        /* 3) 푸터 모드: 푸터 위에서 20px 아래부터 위→아래로 UP, 무료 시향, 1:1 TALK 순서 */
        var y = ftDocTop + 20;
        upBtn.classList.add('show');
        list.forEach(function (el) {
          el.style.position = 'absolute';
          el.style.bottom = 'auto';
          el.style.top = y + 'px';
          y += el.offsetHeight + 10;
        });
      }
    }
    window.addEventListener('resize', placeFloatButtons);
    window.addEventListener('load', placeFloatButtons);
    /* 하단 구매 · 신청 줄이 나타나거나 사라질 때도 버튼 자리를 다시 맞춤 */
    document.querySelectorAll('.buybar, .st-sticky').forEach(function (el) {
      new MutationObserver(placeFloatButtons).observe(el, { attributes: true, attributeFilter: ['class'] });
    });
    setTimeout(placeFloatButtons, 400);

    /* 12/18 v29 성능: 스크롤 때마다 바로 계산하면 위치 재기(레이아웃)가 한 프레임에 수십 번 일어나 버벅임
       → 화면 그리기 한 번(requestAnimationFrame)에 한 번만 계산. 보이는 동작은 같음 */
    var scrollTick = false;
    function onScrollFrame() {
      scrollTick = false;
      placeFloatButtons();
      document.body.classList.toggle('scrolled', window.scrollY > 8);
      var mega = $('#mega');
      if (mega && mega.classList.contains('open') && mega._close) mega._close();
      drawLines();
    }
    window.addEventListener('scroll', function () {
      if (!scrollTick) { scrollTick = true; requestAnimationFrame(onScrollFrame); }
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target && e.target.id === 'couponInput') { applyCoupon(); return; }
      if (e.key !== 'Escape') return;
      var mega = $('#mega');
      if (mega && mega._close) mega._close();
      closeMobile(); closeCart(); closeSmap(); closeSearch(); closeLangPop();
    });

    window.addEventListener('resize', function () {
      drawLines();
      var mega = $('#mega');
      if (mega) mega.classList.remove('open');
    });

    // 첫 화면 영상이 준비되면 살짝 나타나게
    var heroImg = document.querySelector('.hero-media img');
    if (heroImg) {
      heroImg.style.opacity = '0';
      heroImg.addEventListener('load', function () { heroImg.style.opacity = '1'; });
      if (heroImg.complete) heroImg.style.opacity = '1';
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();


/* ---------- 27. 커서 + 클릭 연출 (2026-12-18, 예지님 예제 usul_cursor_preview_natural02 · handcream01 기준) ----------
   제품 종류별 커서 (그림: assets/img/cursor/)
   ┌ 향수병  perfume.png          : 기본(모든 페이지)              클릭 = 향 분사(향수병 커서가 보일 때만)
   ├ 핸드크림 handcream(_open).png : 핸드크림 카드 위               클릭 = 튜브 눌림 + 뚜껑 열림 + 크림 짜짐
   └ 디퓨저  diffuser.png         : 디퓨저 카드 위                 클릭 = 리드가 아래부터 향(오일)을 머금어 진해지고(diffuser_soak.png) 살짝 흔들림
     (디퓨저 그림은 같은 느낌으로 새로 그림 · 원본 diffuser_source.svg)
   핸드·디퓨저 카드 = 사진 이름에 _hand / _diffuser 가 들어간 .pcard (05 센서리 세트, 06 상세 아래 '함께 쓰기')
     다른 곳에도 쓰려면 요소에 data-cursor="hand" 또는 data-cursor="diffuser" 를 붙이면 됨
   그대로 둔 것: 홈 세 채소 칸 · 우슬의 하루 · 대표 향 카드 커서(style.css 27-1), 06 상세 3종의 채소 커서(핸드·디퓨저 카드 위만 바뀜), 글 입력칸 글자 커서
   터치 화면 · 움직임 줄이기 설정에서는 모두 꺼지고 원래 커서
   ★ PERFUME = false → 기본 커서를 이전 이슬 방울로 / HAND · DIFFUSER = false → 그 영역도 기본 커서
   끄려면 이 블록 + style.css 27번 삭제 */
(function () {
  var PERFUME = true, HAND = true, DIFFUSER = true, MAIL = true;
  var CURSOR = 'dew';  /* PERFUME = false 일 때 쓰는 이전 커서: 'dew' 이슬 방울 / 'bottle' 향수 공병 */
  var body = document.body, html = document.documentElement, base = body.getAttribute('data-base') || '';
  /* (12/23) 06 상세 3종은 재료 커서(토마토 · 피망 · 당근) 하나만 — 핸드크림 · 디퓨저 커서로 바뀌지 않음 */
  if (body.getAttribute('data-page') === 'product') { HAND = false; DIFFUSER = false; MAIL = false; }
  function abs(p) { return new URL(base + p, location.href).href; }
  function u(f, x, y, fb) { return 'url("' + abs('assets/img/cursor/' + f + '.svg') + '") ' + x + ' ' + y + ', ' + fb; }
  var page = body.getAttribute('data-page');
  var scent = page === 'product' ? body.getAttribute('data-scent') : '';
  var set = { tomato: 'tomato', pepper: 'pepper', carrot: 'carrot' }[scent];
  var root = html.style;
  if (set) { root.setProperty('--cur-base', u(set, 16, 16, 'auto')); root.setProperty('--cur-link', u(set, 16, 16, 'pointer')); }   /* (12/23) 06 상세 : 버튼 위에서도 그 페이지 재료 그대로 */
  else if (CURSOR === 'bottle') { root.setProperty('--cur-base', u('base_bottle', 14, 3, 'auto')); root.setProperty('--cur-link', u('base_bottle_ring', 22, 22, 'pointer')); }
  else { root.setProperty('--cur-base', u('dew', 14, 2, 'auto')); root.setProperty('--cur-link', u('dew_ring', 22, 22, 'pointer')); }

  if (!window.matchMedia || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function make(cls, imgs) {
    var d = document.createElement('div'); d.className = 'obj-cursor ' + cls; d.setAttribute('aria-hidden', 'true');
    imgs.forEach(function (a) { var im = document.createElement('img'); im.src = abs('assets/img/cursor/' + a[0] + '.png'); im.alt = ''; im.draggable = false; if (a[1]) im.className = a[1]; d.appendChild(im); });
    body.appendChild(d); return d;
  }
  var cursors = {};
  if (PERFUME && !set) cursors.perfume = make('perfume-cursor', [['perfume']]);
  if (HAND) cursors.hand = make('hand-cursor', [['handcream', 'closed'], ['handcream_open', 'open']]);
  if (DIFFUSER) cursors.diffuser = make('diffuser-cursor', [['diffuser'], ['diffuser_soak', 'soak']]);
  /* 12/18: 편지봉투 = 09 PARTNERSHIP 카드(data-cursor="mail")에서만, 클릭하면 뚜껑이 살짝 열림 */
  if (MAIL) cursors.mail = make('mail-cursor', [['mail', 'closed'], ['mail_open', 'open']]);
  /* 12/18 v29: 그림 커서가 아직 안 나타났을 때(페이지 막 열림 · 새 탭 · 창 밖에서 돌아옴)도 커서가 사라지지 않도록
     기본 커서 자체를 같은 향수병 그림(perfume_cur.png)으로 → 정책 · 약관 페이지 등 어디서나 향수병으로 통일.
     원래 커서 숨김(has-perfume-cursor)은 그림 커서가 실제로 보일 때만 켬 */
  if (cursors.perfume) {
    var pc = 'url("' + abs('assets/img/cursor/perfume_cur.png') + '") 21 16, ';
    root.setProperty('--cur-base', pc + 'auto'); root.setProperty('--cur-link', pc + 'pointer');
  }

  var LINK = 'a,button,label,select,summary,[role="button"],[data-lang],.btn,input[type="radio"],input[type="checkbox"],.card';
  /* 이 위에서는 그림 커서를 숨기고 원래 커서(글자 커서 · 홈 채소 커서) */
  var KEEP = 'input:not([type="radio"]):not([type="checkbox"]),textarea,[contenteditable="true"],#hd,#mega,[role="dialog"],.auth-modal,.news-modal,.cp,.cart,.scrim,.smap' +  /* 12/23: 모달(창) 안에서는 기본 커서 */  /* 12/18 v35: 헤더 · 메가 메뉴는 기본 커서 */
    (page === 'home' ? ',[data-tone="tomato"],[data-tone="pepper"],[data-tone="carrot"],.fa-list li[data-start="0"],.fa-list li[data-start="5"],.fa-list li[data-start="10"],.note' : '');

  function kindOf(t) {
    if (!t || !t.closest) return '';
    var z = t.closest('[data-cursor]');
    if (z) return z.getAttribute('data-cursor');
    var c = t.closest('.pcard');
    if (c) { if (c.querySelector('img[src*="_hand"]')) return 'hand'; if (c.querySelector('img[src*="_diffuser"]')) return 'diffuser'; }
    return '';
  }
  var active = '';
  function show(k) {
    for (var n in cursors) cursors[n].classList.toggle('on', n === k);
    html.classList.toggle('obj-cursor-on', !!k && k !== 'perfume');
    if (cursors.perfume) html.classList.toggle('has-perfume-cursor', !!k);
    active = k;
  }
  /* 12/18 v29 성능: 마우스가 움직일 때마다 커서 4개를 모두 옮기고 요소를 찾던 것을
     → 화면 그리기 한 번에 한 번만, 지금 보이는 커서만 옮기고, 가리키는 요소가 바뀔 때만 종류를 다시 찾음 */
  var mvX = 0, mvY = 0, mvT = null, lastT = null, lastK = '', lastHov = false, mvTick = false;
  function moveFrame() {
    mvTick = false;
    var t = mvT;
    if (t !== lastT) {
      var k = kindOf(t);
      if (!cursors[k]) k = cursors.perfume ? 'perfume' : '';
      if (t && t.closest && t.closest(KEEP)) k = '';
      lastK = k; lastHov = !!(t && t.closest && t.closest(LINK)); lastT = t;
    }
    if (lastK !== active) show(lastK);
    for (var n in cursors) {
      var c = cursors[n];
      if (n === active) { c.style.left = mvX + 'px'; c.style.top = mvY + 'px'; }
      if (c._hov !== lastHov) { c.classList.toggle('hover', lastHov); c._hov = lastHov; }
    }
  }
  document.addEventListener('mousemove', function (e) {
    mvX = e.clientX; mvY = e.clientY; mvT = e.target;
    if (!mvTick) { mvTick = true; requestAnimationFrame(moveFrame); }
  }, { passive: true });
  function hideAll() { show(''); lastT = null; }
  html.addEventListener('mouseleave', hideAll);
  window.addEventListener('blur', hideAll);

  function replay(el, cls, ms) {
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    clearTimeout(el['_t' + cls]); el['_t' + cls] = setTimeout(function () { el.classList.remove(cls); }, ms);
  }

  /* 향수: 노즐 앞쪽으로 '칙' — 한 방향 부채꼴 안개 + 입자 (12/18 v20 예지님: 사방으로 난사 X, 앞으로 뿌려지게)
     SPRAY_DEG = 뿜는 방향(0 = 오른쪽, 음수 = 위로), SPRAY_SPREAD = 부채꼴 벌어짐 각도 */
  var SPRAY_DEG = -18, SPRAY_SPREAD = 30;
  function spray(e) {
    var s = document.createElement('div'); s.className = 'spray'; s.setAttribute('aria-hidden', 'true');
    s.style.left = (e.clientX + 6) + 'px'; s.style.top = (e.clientY - 3) + 'px';
    s.style.setProperty('--deg', SPRAY_DEG + 'deg');
    var cone = document.createElement('b'); cone.className = 'cone'; s.appendChild(cone);
    var core = document.createElement('b'); core.className = 'core'; s.appendChild(core);
    for (var i = 0; i < 12; i++) {  /* 12/18: 차분하게 26→12 */
      var a = (SPRAY_DEG + (Math.random() - 0.5) * SPRAY_SPREAD) * Math.PI / 180;
      var d = 50 + Math.pow(Math.random(), 0.7) * 80;
      var p = document.createElement('i');
      p.style.setProperty('--dx', (Math.cos(a) * d).toFixed(1) + 'px');
      p.style.setProperty('--dy', (Math.sin(a) * d + 4).toFixed(1) + 'px');
      p.style.setProperty('--delay', (Math.random() * 0.07).toFixed(3) + 's');
      p.style.setProperty('--size', (2.5 + Math.random() * 2).toFixed(1) + 'px');
      s.appendChild(p);
    }
    body.appendChild(s); setTimeout(function () { s.remove(); }, 900);
  }

  /* 핸드크림: 튜브 눌림 + 크림 (노즐 = 클릭 위치) */
  var CREAM_PATH = 'M610 238C520 235 400 270 300 330C200 385 120 440 120 500C120 580 180 640 250 640C380 640 520 520 580 400C600 350 625 290 610 238Z';
  var creamN = 0;
  function cream(e) {
    if (cursors.hand) replay(cursors.hand, 'squeeze', 650);
    var n = ++creamN, c = document.createElement('div'); c.className = 'cream'; c.setAttribute('aria-hidden', 'true');
    c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px';
    c.innerHTML = '<svg viewBox="110 225 515 425"><defs>'
      + '<linearGradient id="cmBody' + n + '" x1="150" y1="260" x2="560" y2="640" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f5f2ea"/><stop offset="1" stop-color="#e4dfd2"/></linearGradient>'
      + '<radialGradient id="cmFace' + n + '" cx="380" cy="470" r="260" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f1eee6"/><stop offset=".6" stop-color="#f8f6f0"/><stop offset="1" stop-color="#fdfcf9"/></radialGradient>'
      + '<linearGradient id="cmRim' + n + '" x1="130" y1="300" x2="520" y2="640" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#d9d3c4"/></linearGradient>'
      + '</defs>'
      + '<path d="' + CREAM_PATH + '" fill="url(#cmBody' + n + ')" stroke="#e7e2d6" stroke-width="5" stroke-linejoin="round"/>'
      + '<path d="' + CREAM_PATH + '" transform="translate(52 62) scale(.86)" fill="url(#cmFace' + n + ')" stroke="url(#cmRim' + n + ')" stroke-width="9" stroke-linejoin="round"/>'
      + '<path d="M180 470C190 420 270 360 360 320" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".9"/>'
      + '</svg>';
    body.appendChild(c); setTimeout(function () { c.remove(); }, 1300);
  }

  /* 디퓨저: 리드가 아래부터 향(오일)을 머금어 진해지고 살짝 흔들림 → 서서히 원래 색 (12/18 v3: 연기 · 향 피어오름 삭제) */
  function waft() {
    if (!cursors.diffuser) return;
    replay(cursors.diffuser, 'soak', 1500);  /* 12/18: 흔들림 빼고 색 변화만 */
  }

  document.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || e.pointerType === 'touch') return;
    var k = active || kindOf(e.target);
    if (k === 'hand' && cursors.hand) cream(e);
    else if (k === 'diffuser' && cursors.diffuser) waft(e);
    else if (k === 'mail' && cursors.mail) replay(cursors.mail, 'opened', 750);
    else if (active === 'perfume') spray(e);  /* 12/18 예지님: 향수 분사는 향수병 커서가 보일 때만 (채소 커서 · 입력칸 등에선 안 튐) */
  }, { passive: true });
})();


/* ==========================================================================
   29. (12/18) 1:1 TALK 상담 창 — 플로팅 1:1 TALK 버튼을 누르면 오른쪽 아래에 작은 창이 열립니다.
   --------------------------------------------------------------------------
   · 예전: 버튼을 누르면 09 문의 페이지로 바로 이동 → 이제: 창에서 고르고 이동.
   · 메뉴 4개는 09 페이지의 상담 방법 카드와 같은 순서·같은 말입니다.
   · 레퍼런스: 국내 채널톡식 상담 창 + Penhaligon's Gift Concierge(향 추천 바로가기).
   · 실제 채팅은 없는 시안이라 '카카오톡 상담'은 우슬 카카오 채널로 연결합니다.
   · 글자를 바꾸려면 아래 TXT 의 ko / en 만 고치세요. 자주 묻는 질문 3개는 data.js 의 faq 에서 가져옵니다.
   · 닫기: X 버튼 · Esc · 창 바깥 클릭 · 1:1 TALK 다시 누르기.
   ========================================================================== */
(function () {
  'use strict';
  var btn = document.getElementById('talkbtn');
  if (!btn) return;
  var D = window.USUL || {};
  var BASE = document.body.getAttribute('data-base') || '';
  var KAKAO = 'https://pf.kakao.com/_aXxdTX';
  var TEL = '02-457-0709';
  function page(file) { return BASE ? file : 'pages/' + file; }
  function lang() {
    var l = document.documentElement.lang;
    if (l !== 'ko' && l !== 'en') { try { l = localStorage.getItem('usul_lang'); } catch (e) { } }
    return l === 'en' ? 'en' : 'ko';
  }
  function L(v) { return v && typeof v === 'object' ? (v[lang()] != null ? v[lang()] : v.ko) : (v || ''); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var TXT = {
    hi: { ko: '안녕하세요, 우슬입니다.', en: 'Hello, this is USUL.' },
    ask: { ko: '무엇을 도와드릴까요?', en: 'How may we help you?' },
    open: { ko: '지금 상담할 수 있어요 · 평일 10:00–17:00', en: 'We are available now · Weekdays 10:00–17:00' },
    closed: { ko: '지금은 상담 시간이 아니에요. 남겨 주시면 다음 영업일에 답변드립니다.', en: 'We are away now. Leave a message and we will reply the next business day.' },
    faq: { ko: '자주 묻는 질문', en: 'FAQ' },
    all: { ko: '전체 보기 ›', en: 'See all ›' },
    call: { ko: '전화 상담', en: 'Call' },
    close: { ko: '상담 창 닫기', en: 'Close' }
  };
  var MENU = [
    { href: KAKAO, out: true, t: { ko: '카카오톡으로 상담하기', en: 'Chat on KakaoTalk' }, s: { ko: '가장 빠르게 답변드려요', en: 'The quickest reply' },
      ico: '<path d="M12 4.5c4.7 0 8.5 2.9 8.5 6.5s-3.8 6.5-8.5 6.5c-.8 0-1.6-.1-2.3-.3L6 19.5l1-3.4C5 15 3.5 13.1 3.5 11c0-3.6 3.8-6.5 8.5-6.5Z"/>' },
    { href: page('08_gift_finder.html'), t: { ko: '어울리는 향 찾기', en: 'Find your scent' }, s: { ko: '네 가지 질문으로 세 향 중 하나를 골라 드려요', en: 'Four questions, one of three scents' },
      ico: '<path d="M12 3c3.4 4.1 5.6 7.4 5.6 10.4a5.6 5.6 0 0 1-11.2 0C6.4 10.4 8.6 7.1 12 3Z"/>' },
    { href: page('09_contact.html') + '#scent', t: { ko: '향 상담 요청하기', en: 'Book a scent call' }, s: { ko: '원하시는 시간에 전화로 안내해 드려요', en: 'We call you at a time you choose' },
      ico: '<path d="M7.2 3.8 9.6 4l1.3 4-1.8 1.3a11 11 0 0 0 5.6 5.6l1.3-1.8 4 1.3.2 2.4c-.1 1.4-1.3 2.4-2.7 2.3C10.3 18.6 5.4 13.7 4.9 6.5 4.8 5.1 5.8 3.9 7.2 3.8Z"/>' },
    { href: page('09_contact.html') + '#write', t: { ko: '문의 남기기', en: 'Leave a message' }, s: { ko: '배송 · 교환 · 제품 문의는 이메일로 답변드려요', en: 'Shipping, exchanges, products — by email' },
      ico: '<path d="M4 6.5h16v11H4z"/><path d="m4.5 7 7.5 6 7.5-6"/>' }
  ];

  /* 한국 시간 기준 평일 10~17시면 '상담 가능' */
  function isOpen() {
    try {
      var p = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Seoul', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
      var wd = '', h = 0;
      p.forEach(function (x) { if (x.type === 'weekday') wd = x.value; if (x.type === 'hour') h = parseInt(x.value, 10) % 24; });
      return wd !== 'Sat' && wd !== 'Sun' && h >= 10 && h < 17;
    } catch (e) { return true; }
  }

  function faqItems() {
    var out = [];
    (D.faq || []).slice(0, 3).forEach(function (g) { if (g.items && g.items[0]) out.push(g.items[0]); });
    return out;
  }

  var panel = document.createElement('div');
  panel.className = 'talkpanel';
  panel.id = 'talkpanel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'false');
  panel.setAttribute('aria-labelledby', 'talkpanel-t');
  panel.setAttribute('aria-hidden', 'true');
  document.body.appendChild(panel);
  btn.setAttribute('aria-expanded', 'false');

  function render() {
    var on = isOpen();
    panel.innerHTML =
      '<div class="tp-hd">' +
        '<p class="tp-k">USUL · 1:1 TALK</p>' +
        '<button class="tp-x" type="button" data-tp-close aria-label="' + esc(L(TXT.close)) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
        '<p class="tp-t" id="talkpanel-t">' + esc(L(TXT.hi)) + '<br>' + esc(L(TXT.ask)) + '</p>' +
        '<p class="tp-st' + (on ? ' on' : '') + '"><i aria-hidden="true"></i>' + esc(L(on ? TXT.open : TXT.closed)) + '</p>' +
      '</div>' +
      '<div class="tp-bd">' +
        '<ul class="tp-menu">' + MENU.map(function (m) {
          return '<li><a href="' + esc(m.href) + '"' + (m.out ? ' target="_blank" rel="noopener"' : '') + '>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true">' + m.ico + '</svg>' +
            '<span><b>' + esc(L(m.t)) + '</b><small>' + esc(L(m.s)) + '</small></span><em aria-hidden="true">›</em></a></li>';
        }).join('') + '</ul>' +
        '<div class="tp-faq"><p class="tp-fk"><span>' + esc(L(TXT.faq)) + '</span><a href="' + page('10_faq.html') + '">' + esc(L(TXT.all)) + '</a></p>' +
          faqItems().map(function (it) { return '<details><summary>' + esc(L(it.q)) + '</summary><p>' + esc(L(it.a)) + '</p></details>'; }).join('') +
        '</div>' +
      '</div>' +
      '<a class="tp-ft" href="tel:' + TEL.replace(/-/g, '') + '">' + esc(L(TXT.call)) + ' <b>' + TEL + '</b></a>';
  }

  var isOn = false;
  function openTalk() {
    render();
    isOn = true;
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    btn.setAttribute('aria-expanded', 'true');
    btn.classList.add('on');
    var x = panel.querySelector('.tp-x');
    if (x) setTimeout(function () { x.focus({ preventScroll: true }); }, 50);
  }
  function closeTalk(back) {
    if (!isOn) return;
    isOn = false;
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.classList.remove('on');
    if (back) btn.focus({ preventScroll: true });
  }
  window.usulTalk = { open: openTalk, close: closeTalk, toggle: function () { if (isOn) closeTalk(true); else openTalk(); } };

  panel.addEventListener('click', function (e) {
    if (e.target.closest('[data-tp-close]')) { closeTalk(true); return; }
    var a = e.target.closest('a');
    if (!a) return;
    /* 09 페이지 안에서 #scent · #write 를 누르면 창만 닫고 그 자리로 이동 */
    var h = a.getAttribute('href') || '';
    if (document.body.getAttribute('data-page') === 'contact' && /#(scent|write)$/.test(h)) {
      e.preventDefault();
      closeTalk(false);
      var type = document.getElementById('c-type');
      if (/#scent$/.test(h) && type) { type.value = '향 상담 요청'; type.dispatchEvent(new Event('change')); }
      var w = document.getElementById('write');
      if (w) w.scrollIntoView({ behavior: 'smooth' });
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeTalk(true); });
  document.addEventListener('click', function (e) {
    if (isOn && !panel.contains(e.target) && !btn.contains(e.target)) closeTalk(false);
  });
})();

/* ---------- 30. 부드러운 구간 스크롤 (2026-12-23) ----------
   PC 에서 마우스 휠을 한 칸 굴리면 다음(이전) 구간까지 멈춤 없이 한 번에 부드럽게 이동합니다.
   멈추는 자리 = CSS 에 scroll-snap-align:start 가 적힌 곳 (.phead , .fit , 상품 카드 등)
   - 끄려면      : STEP_SCROLL = true 를 false 로
   - 더 천천히   : MOVE_TIME 숫자를 크게 (1000 = 1초)
   노트북 터치패드는 원래도 부드러워서 건드리지 않습니다. */
(function () {
  var STEP_SCROLL = true;
  var MOVE_TIME = 700;             /* 한 구간 이동하는 시간 */
  var HEADER = 76;                 /* 헤더 높이 */
  if (!STEP_SCROLL) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var pc = window.matchMedia('(min-width:1025px) and (min-height:600px)');
  var moving = false, moveId = 0, startTime = 0, goal = 0, way = 0;

  /* 멈출 자리를 위에서부터 차례로 모음 */
  function stops() {
    var list = [0];
    document.querySelectorAll('main .phead, main .fit, main .pk, main .pcard, main .set, main article, main .brand-last, main .pdp-try').forEach(function (el) {
      if (!el.offsetParent) return;                                  /* 숨겨진 것 제외 */
      var st = getComputedStyle(el);
      if (st.scrollSnapAlign.indexOf('start') !== 0) return;
      var y = el.getBoundingClientRect().top + window.scrollY - HEADER - (parseFloat(st.scrollMarginTop) || 0);
      list.push(Math.max(0, Math.round(y)));
    });
    list.sort(function (a, b) { return a - b; });
    return list.filter(function (y, i) { return i === 0 || y - list[i - 1] > 40; });
  }

  /* 지금 자리(from)에서 다음에 멈출 자리 찾기 */
  function nextStop(list, from, dir) {
    var bar = document.querySelector('.buybar.on');
    var view = window.innerHeight - HEADER - (bar ? bar.offsetHeight : 0);   /* 실제로 내용이 보이는 높이 */
    var page = Math.round(view * 0.85);                              /* 화면보다 긴 구간은 이만큼씩 */
    var end = document.documentElement.scrollHeight - window.innerHeight;
    var to = dir > 0 ? end : 0, i;
    if (dir > 0) { for (i = 0; i < list.length; i++) if (list[i] > from + 8) { to = list[i]; break; } }
    else { for (i = list.length - 1; i >= 0; i--) if (list[i] < from - 8) { to = list[i]; break; } }
    /* (12/24) 화면보다 긴 구간 : 다음 구간이 반쯤 걸치지 않게, 구간의 끝이 화면 바닥에 닿는 자리에서 한 번 멈춤 */
    if (Math.abs(to - from) > view * 1.2) {
      if (dir > 0) to = Math.min(from + page, Math.max(to - view, from + 60));
      else to = Math.max(to, from - (list.some(function (y) { return Math.abs(y - from) < 9; }) ? view : page));
    }
    return Math.max(0, Math.min(end, to));
  }

  function moveTo(to) {
    var from = window.scrollY, id = ++moveId;
    goal = to; moving = true; startTime = performance.now();
    function step(now) {
      if (id !== moveId) return;                                     /* 새 이동이 시작되면 이전 것은 그만 */
      var k = Math.min(1, Math.max(0, (now - startTime) / MOVE_TIME));
      var ease = 1 - Math.pow(1 - k, 3);                             /* 바로 출발해서 끝에서 천천히 멈춤 */
      window.scrollTo({ top: from + (to - from) * ease, behavior: 'instant' });
      if (k < 1) requestAnimationFrame(step); else moving = false;
    }
    requestAnimationFrame(step);
  }
  function stop() { moveId++; moving = false; }

  /* 안쪽에 따로 스크롤되는 상자(모달 · 장바구니 · 목록) 위에서는 그 상자가 움직이게 */
  function innerScroll(el) {
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      if (el.matches('[role="dialog"],.cp,.cart,.smap,.auth-modal,.news-modal,textarea,select')) return true;
      if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
    }
    return false;
  }

  window.addEventListener('wheel', function (e) {
    if (!pc.matches || e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (e.deltaMode === 0 && Math.abs(e.deltaY) < 50) { stop(); return; }   /* 터치패드 : 원래 스크롤 그대로 */
    if (getComputedStyle(document.body).overflowY === 'hidden') return;     /* 모달이 열려 있을 때 */
    if (innerScroll(e.target)) return;
    var dir = e.deltaY > 0 ? 1 : -1;
    if (moving && dir === way && performance.now() - startTime < MOVE_TIME * 0.55) { e.preventDefault(); return; }
    var list = stops();
    if (list.length < 2) return;                                     /* 구간이 없는 페이지는 원래 스크롤 */
    e.preventDefault();
    var to = nextStop(list, moving && dir === way ? goal : window.scrollY, dir);
    way = dir;
    if (Math.abs(to - window.scrollY) > 2) moveTo(to);
  }, { passive: false });

  /* 클릭 · 키보드로 이동하면 하던 이동을 멈춤 (TOP 버튼, 메뉴, 스크롤바) */
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (n) { window.addEventListener(n, stop, { passive: true }); });
})();

/* ---------- 31. 다른 페이지에서 특정 구간으로 올 때 바로 보이기 (2026-12-24) ----------
   예) 메인 배너 → 07_gift.html#hand-trio
   맨 위에서 굴러 내려오는 과정 없이, 열리자마자 그 구간이 보입니다.
   사진이 늦게 떠서 자리가 밀리면 한 번 더 맞추고(사용자가 직접 움직였으면 그대로 둠),
   그 뒤부터는 같은 페이지 안의 이동이 전처럼 부드럽게 움직입니다. */
(function () {
  var touched = false;
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (n) {
    window.addEventListener(n, function () { touched = true; }, { passive: true, once: true });
  });
  function show() {
    var id = '';
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    var box = id && document.getElementById(id);
    if (!box || touched) return;
    box.scrollIntoView({ block: 'start', behavior: 'instant' });
    window.dispatchEvent(new Event('scroll'));      /* 헤더도 내려온 상태(혜택 띠 접힘)로 바로 맞춤 */
  }
  function ready() {
    show();
    setTimeout(function () { show(); document.documentElement.classList.add('smooth'); }, 400);
  }
  show();
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
})();
