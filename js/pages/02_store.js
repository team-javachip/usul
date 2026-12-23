/* ==========================================================================
   02_store.js — 02 시향 스토어 전용 스크립트  (12/17 3안 리메이크 · 김준민)
   --------------------------------------------------------------------------
   * js/data.js, js/common.js 다음에 불러옵니다. 공용 파일은 건드리지 않습니다.
   * 하는 일
     ① 선착순 남은 수량 : 숫자 · 막대 (HTML 의 data-left · data-total 만 바꾸면 됨)
     ② 08 향으로 선물 고르기에서 왔을 때(?scent=tomato|pepper|carrot) 관심 향 미리 선택 + 안내
     ③ 신청 버튼 : 검사는 common.js(handleForm)가 그대로 하고,
        빈칸이 있으면 위쪽 안내 띠, 통과하면 '신청 완료' 화면으로 바꿈 (시안용 — 실제 전송 없음)
     ④ 매장 사진 넘김 (화살표 · 점 · 5초 자동 · 마우스 올리면 멈춤)
     ⑤ 휴대폰 : 화면 아래 고정 신청 바 (키트 버튼을 지나면 나타나고, 신청 폼에 오면 숨음)
     ⑥ (추가) 선착순 숫자 카운트업 · 세 향 카드 노트 순서 강조 · 연락처 자동 하이픈 · 신청 완료 연출
   ========================================================================== */
(function () {
  'use strict';

  function lang() { try { return localStorage.getItem('usul_lang') === 'en' ? 'en' : 'ko'; } catch (e) { return 'ko'; } }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function comma(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  var SCENT = {
    all: { ko: '세 향 모두', en: 'All three' },
    tomato: { ko: '야생토마토', en: 'Wild Tomato', type: { ko: '아침 정원형', en: 'Morning Garden' } },
    pepper: { ko: '그린페퍼', en: 'Green Pepper', type: { ko: '한낮 초록형', en: 'Midday Green' } },
    carrot: { ko: '캐롯블로썸', en: 'Carrot Blossom', type: { ko: '노을 정원형', en: 'Sunset Garden' } }
  };

  /* ---------- ① 선착순 남은 수량 ---------- */
  function paintRemain() {
    var box = $('.st-remain');
    if (!box) return;
    var left = +box.getAttribute('data-left') || 0, total = +box.getAttribute('data-total') || 1;
    var ko = lang() === 'ko';
    $$('.st-left').forEach(function (el) { el.textContent = comma(left); });
    $$('.st-left-txt').forEach(function (el) {
      var pre = el.closest('.st-table') ? (ko ? '지금 ' : 'now ') : '';
      el.textContent = pre + comma(left) + (ko ? '명\u00A0남음' : ' left');
    });
    return Math.round((1 - left / total) * 100);
  }
  function animateBar(pct) {
    var bar = $('.st-bar i');
    if (!bar) return;
    if (!('IntersectionObserver' in window)) { bar.style.width = pct + '%'; return; }
    var io = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { bar.style.width = pct + '%'; countUp(); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(bar);
  }

  /* 키트 구역의 남은 숫자 : 0 → 실제 숫자로 1.4초 동안 올라감 (막대와 같이) */
  function countUp() {
    var el = $('.st-kit .st-left'), box = $('.st-remain');
    if (!el || !box) return;
    var to = +box.getAttribute('data-left') || 0;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = comma(to); return; }
    var t0 = null, dur = 1400;
    function step(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = comma(Math.round(to * e));
      if (k < 1) requestAnimationFrame(step);
    }
    el.textContent = '0';
    requestAnimationFrame(step);
  }

  /* ③ 세 향 카드 : 마우스를 올리면 노트가 차례로 진해짐. 마우스가 없는 휴대폰은 화면에 보일 때 한 번 */
  function noteFocus() {
    var cards = $$('.st-scents article');
    var hover = window.matchMedia && matchMedia('(hover: hover)').matches;
    if (hover) {
      cards.forEach(function (c) {
        c.addEventListener('mouseenter', function () { c.classList.add('go'); });
        c.addEventListener('mouseleave', function () { c.classList.remove('go'); });
      });
    } else if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('go'); io.unobserve(x.target); } });
      }, { threshold: 0.6 });
      cards.forEach(function (c) { io.observe(c); });
    } else cards.forEach(function (c) { c.classList.add('go'); });
  }

  /* ④ 연락처 자동 하이픈 : 01012340655 → 010-1234-0655 */
  function telHyphen(input) {
    input.addEventListener('input', function () {
      var d = input.value.replace(/[^0-9]/g, '').slice(0, 11), v;
      if (d.length < 4) v = d;
      else if (d.length < 8) v = d.slice(0, 3) + '-' + d.slice(3);
      else if (d.length < 11) v = d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
      else v = d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
      if (input.value !== v) input.value = v;
    });
  }

  /* ---------- ② 08 에서 온 관심 향 ---------- */
  function preselect() {
    var m = location.search.match(/[?&]scent=(tomato|pepper|carrot)/);
    if (!m) return;
    var key = m[1], input = $('.st-pick input[value="' + key + '"]');
    if (input) input.checked = true;
    var note = $('.st-from');
    if (note) {
      var s = SCENT[key], ko = lang() === 'ko';
      note.textContent = ko ? '향으로 선물 고르기 결과 “' + s.type.ko + ' · ' + s.ko + '”가 선택되어 있어요'
                            : 'Your Gift Finder result “' + s.type.en + ' · ' + s.en + '” is selected';
      note.hidden = false;
    }
  }

  /* ---------- ③ 신청 버튼 뒤처리 ---------- */
  function afterSubmit(form) {
    var ko = lang() === 'ko';
    var bad = $$('.field.bad', form).length;
    var agree = $('[name="agree"]', form);
    if (agree && !agree.checked) bad++;
    var alertBox = $('.st-alert', form);
    if (bad) {
      alertBox.textContent = ko ? '빨간색으로 표시된 칸을 확인해 주세요.' : 'Please check the fields marked in red.';
      alertBox.hidden = false;
      return;
    }
    alertBox.hidden = true;
    var picked = ($('.st-pick input:checked', form) || {}).value || 'all';
    var name = $('[name="name"]', form).value.trim();
    var masked = name.length > 1 ? name[0] + '*' + name.slice(2) : name;
    var tel = $('[name="tel"]', form).value.replace(/[^0-9]/g, '');
    var telMasked = tel.length >= 8 ? tel.slice(0, 3) + '-****-' + tel.slice(-4) : tel;
    var d = new Date(), add = (8 - d.getDay()) % 7 || 7; d.setDate(d.getDate() + add); /* 다음 월요일 */
    var md = (d.getMonth() + 1) + '/' + d.getDate();
    var done = $('.st-done');
    $('.st-to', done).textContent = masked + ' · ' + telMasked;
    $('.st-sc', done).textContent = SCENT[picked][ko ? 'ko' : 'en'];
    $('.st-ship', done).textContent = ko ? md + '(월) 발송 · 3–4일 소요' : 'Mailed ' + md + ' (Mon) · 3–4 days';
    $('.st-no', done).textContent = 'USL-' + ('0' + (new Date().getMonth() + 1)).slice(-2) + ('0' + new Date().getDate()).slice(-2) + '-' + ('000' + Math.floor(Math.random() * 9000 + 1000)).slice(-4);
    form.hidden = true;
    done.hidden = false;
    done.classList.remove('go'); void done.offsetWidth;
    setTimeout(function () { done.classList.add('go'); }, 50);
    var t = $('#toast');
    if (t) { setTimeout(function () { t.textContent = ko ? '시향지 신청이 완료되었어요' : 'Request complete'; }, 0); }
    var top = $('#apply').getBoundingClientRect().top + window.pageYOffset - 100;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }

  /* ---------- ④ 매장 사진 넘김 ---------- */
  function slider() {
    var root = $('.st-slider');
    if (!root) return;
    var slides = $$('.st-slides li', root), dots = $$('.st-dots button', root), i = 0, timer;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('on', k === i); });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === i); d.setAttribute('aria-pressed', k === i); });
    }
    function play() { if (reduce) return; clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 5000); }
    root.addEventListener('click', function (e) {
      if (e.target.closest('.prev')) { go(i - 1); play(); }
      else if (e.target.closest('.next')) { go(i + 1); play(); }
      else { var d = e.target.closest('.st-dots button'); if (d) { go(dots.indexOf(d)); play(); } }
    });
    root.addEventListener('mouseenter', function () { clearInterval(timer); });
    root.addEventListener('mouseleave', play);
    play();
  }

  /* ---------- ⑤ 휴대폰 고정 신청 바 ---------- */
  function sticky() {
    var bar = $('.st-sticky'), cta = $('.st-cta'), apply = $('#apply');
    if (!bar || !cta || !apply || !('IntersectionObserver' in window)) return;
    var passed = false, inApply = false;
    function paint() { var on = passed && !inApply; bar.classList.toggle('on', on); bar.setAttribute('aria-hidden', !on); document.body.classList.toggle('st-has-sticky', on); $('a', bar).tabIndex = on ? 0 : -1; }
    new IntersectionObserver(function (en) { passed = !en[0].isIntersecting && en[0].boundingClientRect.top < 0; paint(); }).observe(cta);
    new IntersectionObserver(function (en) { inApply = en[0].isIntersecting; paint(); }, { rootMargin: '0px 0px -30% 0px' }).observe(apply);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var pct = paintRemain();
    animateBar(pct);
    preselect();
    slider();
    sticky();
    noteFocus();
    var tel = $('#s-tel'); if (tel) telHyphen(tel);

    var form = $('form[data-form="scent"]');
    if (form) {
      /* common.js 가 먼저 칸을 검사하도록 한 박자 뒤에 확인 */
      form.addEventListener('click', function (e) {
        if (e.target.closest('button[type="submit"]')) setTimeout(function () { afterSubmit(form); }, 0);
      });
      form.addEventListener('input', function () { var a = $('.st-alert', form); if (a && !a.hidden && !$$('.field.bad', form).length) a.hidden = true; });
    }

    /* KO / EN 을 바꾸면 자바스크립트가 쓴 글자도 다시 */
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-lang]')) setTimeout(function () { paintRemain(); var n = $('.st-from'); if (n && !n.hidden) preselect(); }, 0);
    });
  });
})();
