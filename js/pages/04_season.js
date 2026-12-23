/* ==========================================================================
   04_season.js — 04 시즌 컬렉션 전용 스크립트  (담당: 담당 E)
   --------------------------------------------------------------------------
   * js/data.js, js/common.js 실행 이후에 로드됩니다.
   * 이 페이지 전용 기능(시즌 컬렉션 · 디스커버리·듀오 세트)이나 추가 인터랙션을 여기에 작성하면
     팀원 간 파일 충돌 없이 안전하게 작업할 수 있습니다.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 컨셉 모달 (2026-12-23) ----------
     data-concept="향이름" 버튼을 누르면 열리고, 닫기 · ESC · 바깥(어두운 곳) · 뒤로 가기로 닫힙니다.
     주소 뒤에 #concept-bloom 을 붙이면 바로 열린 채로 공유할 수 있습니다. */
  document.addEventListener('DOMContentLoaded', function () {
    var modal = document.getElementById('cp');
    if (!modal) return;
    var sheet = modal.querySelector('.cp-sheet');
    var lastButton = null;      // 닫은 뒤 돌아갈 버튼
    var addedHistory = false;   // 뒤로 가기로 닫기 위해 기록을 하나 넣었는지

    function isOpen() { return modal.classList.contains('is-open'); }

    // 작은 사진을 누르면 왼쪽 큰 사진을 그 사진으로 바꾸기
    function setPhoto(page, kind) {
      var button = page.querySelector('[data-cp-photo="' + kind + '"]');
      var box = page.querySelector('.cp-photo');
      box.querySelector('img').src = button.querySelector('img').src;
      box.classList.remove('is-temp', 'is-change');
      void box.offsetWidth;                         // 부드러운 전환을 매번 처음부터 재생
      box.classList.add('is-change');
      page.querySelectorAll('[data-cp-photo]').forEach(function (b) {
        b.classList.toggle('on', b === button);
        b.setAttribute('aria-pressed', b === button ? 'true' : 'false');
      });
    }
    // 모달이 열렸을 때 처음 보여 줄 사진 : 모델 사진. ('model' 을 'perfume' 으로 바꾸면 향수 패키지가 먼저)
    // 모델 사진 파일이 없으면 향수 패키지 → 그것도 없으면 분위기 사진
    function firstPhoto(page) {
      var list = ['model', 'perfume', 'mood'];
      for (var i = 0; i < list.length; i++) {
        var button = page.querySelector('[data-cp-photo="' + list[i] + '"]');
        if (button && !button.hidden) { setPhoto(page, list[i]); return; }
      }
    }
    // 아직 없는 사진은 작은 버튼 숨기기
    modal.querySelectorAll('[data-cp-photo]').forEach(function (button) {
      var img = button.querySelector('img');
      function hideButton() {
        var page = button.closest('.cp-page');
        button.hidden = true;
        button.parentNode.classList.toggle('is-single', page.querySelectorAll('[data-cp-photo]:not([hidden])').length < 2);
        firstPhoto(page);
      }
      if (img.complete && !img.naturalWidth) hideButton();
      else img.addEventListener('error', hideButton);
    });

    function show(name) {       // 해당 향만 보이기
      modal.querySelectorAll('.cp-page').forEach(function (page) {
        page.hidden = page.getAttribute('data-cp-page') !== name;
        if (!page.hidden) {
          firstPhoto(page);
          modal.setAttribute('aria-label', page.getAttribute('data-name'));
        }
      });
      sheet.scrollTop = 0;
    }
    function open(name) {
      show(name);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lock');        // 뒤 화면 스크롤 막기
      modal.querySelector('.cp-close').focus({ preventScroll: true });
    }
    function hide() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lock');
      if (lastButton) lastButton.focus({ preventScroll: true });
    }
    function close() {
      if (!isOpen()) return;
      if (addedHistory) { history.back(); return; }   // 아래 popstate 에서 닫힘
      history.replaceState(null, '', location.pathname + location.search);
      hide();
    }
    function nameFromUrl() {
      var name = location.hash.replace('#concept-', '');
      return modal.querySelector('[data-cp-page="' + name.replace(/[^a-z]/g, '') + '"]') ? name : '';
    }

    document.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-concept]');
      var photo = e.target.closest('[data-cp-photo]');
      if (opener) {
        lastButton = opener;
        history.pushState(null, '', '#concept-' + opener.getAttribute('data-concept'));
        addedHistory = true;
        open(opener.getAttribute('data-concept'));
      } else if (photo) {
        setPhoto(photo.closest('.cp-page'), photo.getAttribute('data-cp-photo'));
      } else if (e.target.closest('[data-cp-close]')) {
        close();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {                        // 탭 키가 모달 밖으로 나가지 않게
        var list = Array.prototype.filter.call(modal.querySelectorAll('button, a[href]'), function (el) { return el.offsetParent; });
        var first = list[0], last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('popstate', function () {
      addedHistory = false;
      if (nameFromUrl()) open(nameFromUrl()); else if (isOpen()) hide();
    });
    if (nameFromUrl()) open(nameFromUrl());          // 공유 주소로 들어왔을 때
  });

  document.addEventListener('DOMContentLoaded', function () {
    // 04 시즌 컬렉션 페이지 준비 완료
    // 동작 줄이기 설정이거나 지원하지 않는 브라우저면 그대로 보여 줍니다.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    // 잎/꽃잎 한 조각: (x, y)에서 (dx, dy)만큼 날아가며 사라집니다.
    function bit(stage, x, y, dx, dy, time, mist) {
      if (!stage.animate) return;
      var s = document.createElement('span');
      s.className = 'pk-bit' + (mist ? ' pk-mist' : '');
      s.setAttribute('aria-hidden', 'true');
      stage.appendChild(s);
      var turn = Math.random() * 720 - 360;
      s.animate([
        { transform: 'translate(' + x + 'px,' + y + 'px) rotate(0deg) scale(.4)', opacity: 0 },
        { opacity: 0.95, offset: 0.15 },
        { transform: 'translate(' + (x + dx) + 'px,' + (y + dy) + 'px) rotate(' + turn + 'deg) scale(' + (mist ? 3 : 1) + ')', opacity: 0 }
      ], { duration: time, easing: 'cubic-bezier(.2,.6,.4,1)' }).onfinish = function () { s.remove(); };
    }
    function shower(stage) {               // 위에서 흩날리기
      for (var i = 0; i < 24; i++) {
        bit(stage, Math.random() * stage.clientWidth, -30, Math.random() * 160 - 80,
            stage.clientHeight * (0.5 + Math.random() * 0.5), 2200 + Math.random() * 1800);
      }
    }
    function spray(stage, x, y) {          // 향 분사
      for (var i = 0; i < 46; i++) {
        var angle = Math.random() * Math.PI * 2, far = 80 + Math.random() * 280;
        bit(stage, x, y, Math.cos(angle) * far, Math.sin(angle) * far + 60, 1100 + Math.random() * 1100, i < 8);
      }
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var on = e.target.classList.contains('is-in');
        if (e.intersectionRatio >= 0.3 && !on) {
          e.target.classList.add('is-in');
          shower(e.target.querySelector('.pk-stage'));
        } else if (!e.isIntersecting) {
          e.target.classList.remove('is-in');   // 벗어나면 초기화 → 다시 오면 또 재생
        }
      });
    }, { threshold: [0, 0.3] });

    document.querySelectorAll('.pk').forEach(function (el) {
      var stage = el.querySelector('.pk-stage');
      var main = el.querySelector('.pk-main');
      var img = main.querySelector('img');
      var last = 0;
      function at(e) { var r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }

      main.addEventListener('pointermove', function (e) {
        var r = main.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        img.style.transform = 'scale(1.05) translate(' + -x * 14 + 'px,' + -y * 10 + 'px)';   // 꽉 찬 사진이라 기울이지 않고 살짝만 따라 움직임
        if (Date.now() - last > 90) {
          last = Date.now();
          var p = at(e);
          bit(stage, p.x, p.y, Math.random() * 120 - 60, 90 + Math.random() * 90, 1400);
        }
      });
      main.addEventListener('pointerleave', function () { img.style.transform = ''; });
      main.addEventListener('click', function (e) { var p = at(e); spray(stage, p.x, p.y); });

      el.classList.add('is-anim');
      io.observe(el);
    });
  });
})();