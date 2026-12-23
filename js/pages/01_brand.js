/* ==========================================================================
   01_brand.js — 01 브랜드 스토리 전용 스크립트  (담당: 담당 B)
   --------------------------------------------------------------------------
   * js/data.js, js/common.js 실행 이후에 로드됩니다.
   * 이 페이지 전용 기능(브랜드 스토리 2단 · 4원칙 카드 · 로고 드로잉)이나 추가 인터랙션을 여기에 작성하면
     팀원 간 파일 충돌 없이 안전하게 작업할 수 있습니다.
   ========================================================================== */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    // 편집장 이름을 누르면 : 지금 리뷰는 위로 나가고, 고른 리뷰가 아래에서 올라옴
    var names = document.querySelectorAll('.press-name');
    names.forEach(function (button) {
      button.addEventListener('click', function () {
        var now = document.querySelector('.press-say.is-on');
        var next = document.getElementById(button.getAttribute('data-press'));
        if (now === next) return;                       // 이미 보이는 리뷰
        next.style.transition = 'none';                 // 움직임 없이 창 아래에 먼저 놓고
        next.classList.remove('is-up');
        void next.offsetWidth;
        next.style.transition = '';                     // 여기서부터 부드럽게 올라옴
        now.classList.remove('is-on');
        now.classList.add('is-up');
        next.classList.add('is-on');
        names.forEach(function (b) {
          b.classList.toggle('on', b === button);
          b.setAttribute('aria-pressed', b === button ? 'true' : 'false');
        });
      });
    });
  });
})();
