/* 06 상세 — 구성 선택 · 합계 · 사은품 안내 · 하단 구매 바 */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var title = document.title;
  var won = function (n) { return '₩\u00A0' + n.toLocaleString('en-US'); };
  function sel() { return $('input[name="opt"]:checked'); }
  function qty() { return parseInt($('#pdpQty').textContent, 10) || 1; }
  function paint() {
    var o = sel(), total = o.dataset.price * qty(), en = document.documentElement.lang === 'en';
    var bag = total >= 150000 ? 'L' : total >= 100000 ? 'S' : '';
    $('#bxTotal').textContent = won(total);
    $('#bxGift span').textContent = bag
      ? (en ? 'Signature tote ' + bag + ' included with this order' : '이 구성에는 시그니처 토트백 ' + bag + '을 함께 드립니다')
      : (en ? 'Signature tote from ₩\u00A0100,000' : '10만 원 이상이면 시그니처 토트백을 드립니다');
    $('#buybar b').textContent = o.parentNode.querySelector('b').textContent;
    $('#buybar span').textContent = won(total);
  }
  /* 장바구니는 공통 data-add 동작을 그대로 사용합니다 */
  function add() {
    var ids = sel().dataset.ids.split(','), n = qty();
    ids.forEach(function (id) {
      for (var i = 0; i < n; i++) {
        var b = document.createElement('button');
        b.hidden = true; b.setAttribute('data-add', id);
        document.body.appendChild(b); b.click(); b.remove();
      }
    });
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-buy]')) add();
    if (e.target.closest('[data-pq]')) paint();
  });
  document.addEventListener('change', function (e) { if (e.target.name === 'opt') paint(); });
  new MutationObserver(function () { setTimeout(function () { paint(); document.title = title; }, 0); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  function bar() { $('#buybar').classList.toggle('on', $('#bxActs').getBoundingClientRect().bottom < 0 && $('#ft').getBoundingClientRect().top > innerHeight); }
  var barTick = false;  /* 12/18 v29 성능: 스크롤마다 위치 재기 → 화면 그리기 한 번에 한 번 */
  addEventListener('scroll', function () { if (!barTick) { barTick = true; requestAnimationFrame(function () { barTick = false; bar(); }); } }, { passive: true });
  /* 공통 스크립트가 제목을 야생토마토로 덮어쓰는 것을 원래대로 */
  title = document.querySelector('.pdp-info h1').textContent + ' — USUL 우슬';
  setTimeout(function () { document.title = title; paint(); }, 0);
})();

/* 이럴 때 추천 카드 (2026-12-23) : 사진을 누르면 설명이 열리고, 다시 누르거나 다른 사진을 누르면 닫힘 */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var photos = document.querySelectorAll('.when-photo');
    photos.forEach(function (photo) {
      photo.addEventListener('click', function () {
        var open = !photo.classList.contains('is-open');
        photos.forEach(function (other) {
          other.classList.remove('is-open');
          other.setAttribute('aria-expanded', 'false');
        });
        photo.classList.toggle('is-open', open);
        photo.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  });
})();
