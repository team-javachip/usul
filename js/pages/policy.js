/* ==========================================================================
   policy.js — 정책 페이지 전용 스크립트
   · 위쪽 탭(이용약관 / 개인정보처리방침) 전환
   · 주소 끝 #terms / #privacy / #t3(제3조) / #p6(처리방침 6번) 로 바로 열기
   ========================================================================== */
(function () {
  'use strict';

  var TITLES = { terms: '이용약관', privacy: '개인정보처리방침' };

  // 탭 하나를 보여 주고 나머지는 숨깁니다
  function showTab(name) {
    var tabs = document.querySelectorAll('[data-tab]');
    var panes = document.querySelectorAll('[data-pane]');
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle('on', tabs[i].getAttribute('data-tab') === name);
    for (var j = 0; j < panes.length; j++) panes[j].hidden = panes[j].getAttribute('data-pane') !== name;
    document.getElementById('polTitle').textContent = TITLES[name];
    document.title = TITLES[name] + ' — USUL 우슬';
  }

  // 주소의 # 뒤 글자를 보고 어떤 탭을 열지 정합니다
  function openFromHash() {
    var h = (location.hash || '').replace('#', '');
    var name = 'terms';
    if (h === 'privacy' || /^p\d+$/.test(h)) name = 'privacy';
    showTab(name);
    var target = /^[tp]\d+$/.test(h) ? document.getElementById(h) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var tabs = document.querySelectorAll('[data-tab]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        var name = this.getAttribute('data-tab');
        history.replaceState(null, '', '#' + name);
        showTab(name);
        window.scrollTo(0, 0);
      });
    }
    window.addEventListener('hashchange', openFromHash);
    openFromHash();
  });
})();
