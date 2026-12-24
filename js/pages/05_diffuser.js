/* ==========================================================================
   05_diffuser.js — 05 센서리 세트 전용 스크립트  (담당: 담당 F)
   --------------------------------------------------------------------------
   * js/data.js, js/common.js 실행 이후에 로드됩니다.
   * 이 페이지 전용 기능(카테고리 탭 전환(전체/디퓨저/핸드/향별))이나 추가 인터랙션을 여기에 작성하면
     팀원 간 파일 충돌 없이 안전하게 작업할 수 있습니다.
   ========================================================================== */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    // 05 센서리 세트 페이지 준비 완료
  });
})();

/* (12/17 v17r) 메인 '이 향 만나 보기' 연결
   주소 끝이 #scent-tomato / #scent-pepper / #scent-carrot 이면
   '향별 SCENT' 탭을 고른 상태로 열고, 그 채소 향 묶음이 보이는 위치로 내려감.
   (#scent 만 있으면 탭만 고름) — 탭 동작은 common.js 그대로 사용(버튼 클릭) */
(function () {
  'use strict';
  function run() {
    /* (2026-12-24) 주소 끝이 #perfume · #hand · #diffuser · #scent 이면 그 탭을 고른 채로 맨 위부터 보여 줌
       (메인 배너 · 기프트 세트의 '핸드 크림 구경하기' · '향 구경하기' 에서 옴) */
    var kind = { '#perfume': 'edp', '#hand': 'hand', '#diffuser': 'diffuser', '#scent': 'scent' }[location.hash];
    if (kind) {
      var kindTab = document.querySelector('.tab[data-tab="' + kind + '"]');
      if (kindTab) { kindTab.click(); window.scrollTo(0, 0); }
      return;
    }
    var m = /^#scent(?:-(tomato|pepper|carrot))?$/.exec(location.hash || '');
    if (!m) return;
    var tab = document.querySelector('.tab[data-tab="scent"]');
    if (!tab) return;
    tab.click();
    var grid = document.getElementById('handGrid'); if (!grid) return;
    ['tomato', 'pepper', 'carrot'].forEach(function (k, i) {
      var g = grid.children[i]; if (g) { g.id = 'scent-' + k; g.style.scrollMarginTop = '150px'; }
    });
    var target = m[1] ? document.getElementById('scent-' + m[1]) : tab;
    if (target) requestAnimationFrame(function () { target.scrollIntoView({ block: 'start' }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(run, 0); });
  else setTimeout(run, 0);
  window.addEventListener('hashchange', run);
})();
