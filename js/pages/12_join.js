/* ==========================================================================
   12_join.js — 12 회원가입 (2026-12-17 추가 · 12/21 v48 타사 검수 반영)
   * 입력 검사: 이메일 형식 · 비밀번호(영문+숫자 8자 이상) · 비밀번호 확인 · 이름 · 휴대폰(선택) · 생일(선택)
     · 필수 약관 3개(만 14세 · 이용약관 · 개인정보) 동의. 틀린 칸은 빨간 테두리 + 안내 글, 첫 틀린 칸으로 이동.
   * (v48) 맞게 입력한 칸은 딥그린 밑줄 + ✓ / 비밀번호 조건 3개 실시간 체크 / 비밀번호 보기 버튼
     / 휴대폰 · 생일 자동 하이픈 / 마케팅 수신 = 이메일 · 문자 따로 (위 '소식 받기'와 같이 켜고 꺼짐)
     / 간편 가입(카카오 · 네이버 · Apple) 버튼은 시안이라 안내 토스트만.
   * '전체 동의' 체크는 아래 항목을 한 번에 켜고 끕니다.
   * 서버가 없어 실제 저장은 하지 않고, 완료 화면 + 로그인 상태(localStorage 'usul_user', 헤더 아이콘과 같은 값)만 만듭니다.
   ========================================================================== */
(function () {
  'use strict';
  var form = document.getElementById('joinForm'); if (!form) return;
  var isEn = function () { return document.documentElement.lang === 'en'; };
 
  /* 토스트 — common.js 와 같은 #toast 를 씀 */
  function toast(msg) {
    var t = document.getElementById('toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }
 
  /* ---------- 간편 가입 (시안) ---------- */
  Array.prototype.forEach.call(form.querySelectorAll('[data-sns]'), function (b) {
    b.addEventListener('click', function () {
      var n = b.getAttribute('data-sns');
      toast(isEn() ? n + ' sign-up will be connected when the site goes live.' : n + ' 간편 가입은 사이트 오픈 때 연결됩니다.');
    });
  });
 
  /* ---------- 약관 동의 ---------- */
  var all = document.getElementById('j-all');
  var mkt = document.getElementById('j-mkt');
  var subs = Array.prototype.slice.call(form.querySelectorAll('[data-mkt]'));
  var boxes = Array.prototype.slice.call(form.querySelectorAll('.join-agree input[type="checkbox"]:not(#j-all)'));
  var reqs = boxes.filter(function (b) { return b.hasAttribute('data-req'); });
  var agreeErr = form.querySelector('.agree-err');
 
  function syncAll() { all.checked = boxes.every(function (b) { return b.checked; }); }
  function clearAgree() { if (reqs.every(function (r) { return r.checked; })) { agreeErr.hidden = true; reqs.forEach(function (r) { r.closest('.check').classList.remove('bad'); }); } }
  all.addEventListener('change', function () { boxes.forEach(function (b) { b.checked = all.checked; }); clearAgree(); });
  /* '소식 받기' ↔ 이메일 · 문자 */
  mkt.addEventListener('change', function () { subs.forEach(function (s) { s.checked = mkt.checked; }); syncAll(); });
  subs.forEach(function (s) { s.addEventListener('change', function () { mkt.checked = subs.some(function (x) { return x.checked; }); syncAll(); }); });
  boxes.forEach(function (b) { b.addEventListener('change', function () { syncAll(); if (b.checked && b.closest('.check')) b.closest('.check').classList.remove('bad'); clearAgree(); }); });
 
  /* ---------- 비밀번호 보기 ---------- */
  Array.prototype.forEach.call(form.querySelectorAll('.pw-eye'), function (b) {
    b.addEventListener('click', function () {
      var inp = document.getElementById(b.getAttribute('aria-controls'));
      var show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      b.setAttribute('aria-pressed', show ? 'true' : 'false');
      b.textContent = isEn() ? (show ? 'HIDE' : 'SHOW') : (show ? '숨기기' : '보기');
    });
  });
 
  /* ---------- 자동 하이픈 ---------- */
  function fmtTel(v) {
    var d = v.replace(/[^0-9]/g, '').slice(0, 11);
    if (d.length < 4) return d;
    if (d.length < 8) return d.slice(0, 3) + '-' + d.slice(3);
    return d.slice(0, 3) + '-' + d.slice(3, d.length - 4) + '-' + d.slice(-4);
  }
  function fmtDay(v) {
    var d = v.replace(/[^0-9]/g, '').slice(0, 8);
    if (d.length <= 4) return d;
    if (d.length <= 6) return d.slice(0, 4) + '-' + d.slice(4);
    return d.slice(0, 4) + '-' + d.slice(4, 6) + '-' + d.slice(6);
  }
  form.elements.tel.addEventListener('input', function () { this.value = fmtTel(this.value); });
  form.elements.bday.addEventListener('input', function () { this.value = fmtDay(this.value); });
 
  /* ---------- 입력 검사 ---------- */
  var val = function (n) { return (form.elements[n].value || '').trim(); };
  var pwRules = {
    en: function (v) { return /[A-Za-z]/.test(v); },
    num: function (v) { return /[0-9]/.test(v); },
    len: function (v) { return v.length >= 8; }
  };
  var ruleLis = form.querySelectorAll('.pw-rules li');
  function paintPwRules() {
    var v = form.elements.pw.value;
    Array.prototype.forEach.call(ruleLis, function (li) { li.classList.toggle('on', pwRules[li.getAttribute('data-rule')](v)); });
  }
  function validDay(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var p = s.split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2]);
    return d.getFullYear() === p[0] && d.getMonth() === p[1] - 1 && d.getDate() === p[2] && d < new Date() && p[0] >= 1900;
  }
  var rules = {
    email: function () { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email')); },
    pw: function () { var v = form.elements.pw.value; return pwRules.en(v) && pwRules.num(v) && pwRules.len(v); },
    pw2: function () { return form.elements.pw2.value.length > 0 && form.elements.pw2.value === form.elements.pw.value; },
    name: function () { return val('name').length >= 1; },
    tel: function () { var d = val('tel').replace(/[^0-9]/g, ''); return !val('tel') || /^01[0-9]{8,9}$/.test(d); },
    bday: function () { return !val('bday') || validDay(val('bday')); }
  };
  function check(n) {
    var ok = rules[n](), f = form.elements[n].closest('.field');
    f.classList.toggle('bad', !ok);
    f.classList.toggle('ok', ok && !!val(n));
    return ok;
  }
  Object.keys(rules).forEach(function (n) {
    var el = form.elements[n], f = el.closest('.field');
    el.addEventListener('input', function () {
      if (n === 'pw') { paintPwRules(); if (form.elements.pw2.value) check('pw2'); }
      if (f.classList.contains('bad') || f.classList.contains('ok')) check(n);   /* 한 번 검사한 칸은 고치는 동안 바로 다시 */
    });
    el.addEventListener('blur', function () { if (el.value) check(n); });
  });
 
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).filter(function (n) { return !check(n); });
    var missing = reqs.filter(function (r) { return !r.checked; });
    reqs.forEach(function (r) { r.closest('.check').classList.toggle('bad', !r.checked); });
    agreeErr.hidden = !missing.length;
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    if (missing.length) { missing[0].focus(); return; }
 
    /* ▼ 저장 자리 — Supabase 를 연결하면 여기에서 가입 요청을 보내세요 (비밀번호는 절대 localStorage 에 두지 않음) */
    localStorage.setItem('usul_user', val('email'));
    document.getElementById('joinName').textContent = val('name');
    form.hidden = true;
    var done = document.getElementById('joinDone');
    done.hidden = false; done.focus();
    done.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
})();
 