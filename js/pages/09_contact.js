/* ==========================================================================
   09_contact.js — 09 1:1 문의 전용 스크립트  (담당: 담당 D)
   --------------------------------------------------------------------------
   * js/data.js, js/common.js 실행 이후에 로드됩니다.
   * (12/18) '향 상담 요청'을 고르면 '연락받을 시간' 칸이 나타납니다.
   * (12/18 A안) '협업 · 입점 · 제휴'를 고르면 협업 칸 4개(#c-partner)가 나타나고 문의 내용 안내가 바뀝니다.
   * (12/18) 주소 끝이 #scent 이면 '향 상담 요청'을 미리 골라 둡니다 (1:1 TALK 창의 '향 상담 요청하기').
   ========================================================================== */
(function () {
  'use strict';
  function init() {
    var type = document.getElementById('c-type');
    var timeField = document.getElementById('c-time-field');
    if (!type || !timeField) return;
    var partner = document.getElementById('c-partner');
    var msg = document.getElementById('c-msg');
    var MSG = { ko: msg ? msg.getAttribute('placeholder') : '', en: msg ? msg.getAttribute('data-en-placeholder') : '' };
    var MSG_P = { ko: '함께하고 싶은 내용, 일정, 규모를 자유롭게 적어 주세요.', en: 'Tell us what you have in mind: idea, timing and scale.' };
    function sync() {
      timeField.hidden = type.value !== '향 상담 요청';
      /* (12/18 A안) 협업 · 입점 · 제휴 → 브랜드 · 회사명 / 협업 분야 / 웹사이트 · SNS / 제안서 첨부 칸 + 문의 내용 안내 문구 바꿈 */
      var isP = type.value === '협업 · 입점 · 제휴';
      if (partner) partner.hidden = !isP;
      if (msg) {
        var en = document.documentElement.lang === 'en';
        var m = isP ? MSG_P : MSG;
        msg.setAttribute('data-en-placeholder', m.en);
        msg.setAttribute('placeholder', en ? m.en : m.ko);
      }
    }
    type.addEventListener('change', sync);
    var file = document.getElementById('c-file'), fileName = document.getElementById('c-file-name');
    if (file && fileName) file.addEventListener('change', function () { if (file.files[0]) { fileName.textContent = file.files[0].name; fileName.removeAttribute('data-en'); } });
    if (location.hash === '#scent') {
      type.value = '향 상담 요청';
      var w = document.getElementById('write');
      if (w) setTimeout(function () { w.scrollIntoView(); }, 60);
    }
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
