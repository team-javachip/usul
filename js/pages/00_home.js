/* 00_home.js — 메인 전용 동작 (v8)
   1) 세 채소 패널: 마우스를 올리거나 누르면 펼쳐짐
   2) 한 문장: 스크롤에 따라 글자가 차례로 켜짐
   3) 대표 향 3종: 화면은 머물고 스크롤에 따라 한 향씩 바뀜 (아래 점 3개가 위치 표시) */
(function () {
  'use strict';
  var soils = document.querySelectorAll('.soil');
  function open(el) {
    soils.forEach(function (s) {
      s.classList.toggle('on', s === el);
      s.querySelector('.soil-name').setAttribute('aria-expanded', s === el);
    });
  }
  soils.forEach(function (s) {
    s.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') open(s); });
    s.querySelector('.soil-name').addEventListener('click', function () { open(s); });
    s.addEventListener('focusin', function () { open(s); });
  });

    function sayLines(html) { return /<br/i.test(html) ? html.replace(/\s*\n\s*/g, ' ') : html.replace(/\s*\n\s*/g, '<br>'); }
  var say0 = document.querySelector('.say p');
  if (say0) say0.innerHTML = sayLines(say0.innerHTML);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var say = document.querySelector('.say p');
  var notes = document.querySelector('.notes');  /* 12/18 v35: 메인에서 대표 향 3종(.notes) 삭제 → 없으면 넘김 계산 건너뜀 */
  var list = notes ? notes.querySelectorAll('.note') : [];
  var dots = notes ? notes.querySelectorAll('.notes-dots li') : [];
  if (notes) notes.classList.add('live');

  function words() {
    if (say.querySelector('i')) return;
    say.innerHTML = sayLines(say.innerHTML).split(/<br\s*\/?>/i).map(function (line) {
      return line.trim().split(/\s+/).filter(Boolean).map(function (w) { return '<i>' + w + '</i>'; }).join(' ');
    }).join('<br>');
  }
  var waiting = false;
  function update() {
    waiting = false;
    words();
    var vh = window.innerHeight;
    var p = (vh * 0.92 - say.getBoundingClientRect().top) / (vh * 0.62);   /* (12/23 회의록) 더 일찍(0.85→0.92) 시작하고 더 천천히(0.45→0.62) 채워짐 */
    var w = say.querySelectorAll('i');
    w.forEach(function (el, i) { el.classList.toggle('lit', i < p * w.length); });

    if (!notes) return;
    var r = notes.getBoundingClientRect();
    var q = Math.min(0.999, Math.max(0, (76 - r.top) / (r.height - curtainH - vh + 76)));
    var now = Math.floor(q * list.length);
    list.forEach(function (el, i) { el.classList.toggle('on', i === now); });
    dots.forEach(function (el, i) { el.classList.toggle('on', i === now); });
  }
    var curtainH = 0;
  function ask() { if (!waiting) { waiting = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  window.addEventListener('load', ask);
  document.addEventListener('click', function (e) { if (e.target.closest('[data-lang]')) setTimeout(update, 50); });
  update();
})();

/* ---------- [0] 첫 화면 슬라이드 : 필름 띠 세로 밀기 + z축 깊이감 (2026-12-17 v17q) ----------
   사진 3장이 세로 한 줄(필름 띠)로 붙어 있고, 띠 전체가 위로 밀려 올라가며 다음 사진이 나옴.
   v17q: 밀리는 동안 나가는 사진은 뒤로 물러나며(작아지고 윗부분이 살짝 눕고), 들어오는 사진은
   뒤에서 앞으로 다가오며 제 크기가 됨 → 3D 깊이감. 덮기·어두워짐 없음.
   ★ 깊이감 세기: css/pages/00_home.css 맨 끝 .hs.strip 의 --hs-z / --hs-tilt / --hs-persp
   ★ 속도: 아래 MOVE(넘어가는 시간), STAY(머무는 시간)
   마지막 사진 뒤 첫 사진 복제본 → 3 → 1 도 같은 방향(도착하면 전환 없이 맨 앞으로 되돌림).
   transform 만 움직임, 사진 미리 디코딩, will-change. 마우스 올려도 계속, 키보드 ← → · 손가락 좌우 밀기 */
(function () {
  'use strict';
  var box = document.querySelector('.hs'); if (!box) return;
  if ((box.getAttribute('data-fx') || 'roll') !== 'depth') return;   /* roll 은 아래 [0-c] 블록이 맡음 */
  var track = box.querySelector('.hs-track'); if (!track) return;
  var MOVE = 1300, STAY = 3800;
  var slides = Array.prototype.slice.call(track.querySelectorAll('.hs-slide'));
  var n = slides.length; if (n < 2) return;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pos = 0, busy = false, timer = null;
  box.classList.add('strip');
  box.style.setProperty('--hs-move', MOVE + 'ms');
  slides.forEach(function (s, i) {
    s.setAttribute('aria-hidden', i !== 0);
    s.querySelectorAll('img').forEach(function (im) {
      im.removeAttribute('loading'); im.decoding = 'async';
      if (im.decode) im.decode().catch(function () {});
    });
  });
  var clone = slides[0].cloneNode(true);
  clone.classList.add('hs-clone'); clone.setAttribute('aria-hidden', 'true'); clone.removeAttribute('aria-label');
  clone.querySelectorAll('img').forEach(function (im) { im.alt = ''; });
  track.appendChild(clone);
  var all = slides.concat(clone);           /* 0..n (n = 복제본) */
  function snap(fn) {                       /* 전환 없이 즉시 적용 */
    box.classList.add('snap'); fn(); void track.offsetHeight; box.classList.remove('snap');
  }
  function state(p) {                       /* p 번째만 제자리, 나머지는 '다가올' 자리 */
    all.forEach(function (s, i) { s.classList.toggle('is-on', i === p); s.classList.remove('is-out'); });
  }
  function place(p) { track.style.transform = 'translate3d(0,' + (-p * 100) + '%,0)'; }
  function label() { var k = pos % n; slides.forEach(function (s, i) { s.setAttribute('aria-hidden', i !== k); }); }
  function go(p) {
    if (busy) return;
    if (still) { pos = ((p % n) + n) % n; snap(function () { place(pos); state(pos); }); label(); return; }
    var from = pos;
    if (p < 0) { from = n; snap(function () { place(n); state(n); }); p = n - 1; }
    if (p < from) snap(function () { all[p].classList.add('is-out'); });   /* 뒤로: 위에서 내려옴 */
    busy = true; pos = p;
    var a = all[from], b = all[p];
    a.classList.remove('is-on'); if (p > from) a.classList.add('is-out');
    b.classList.remove('is-out'); b.classList.add('is-on');
    place(pos); label();
  }
  track.addEventListener('transitionend', function (e) {
    if (e.target !== track || e.propertyName !== 'transform') return;
    snap(function () { if (pos >= n) { pos = 0; place(0); } state(pos); });
    busy = false;
  });
  function next() { go(pos + 1); } function prev() { go(pos - 1); }
  function play() { stop(); if (!still) timer = setInterval(next, STAY + MOVE); }
  function stop() { clearInterval(timer); timer = null; }
  box.addEventListener('focusin', function () { if (box.matches(':focus-visible')) stop(); });
  box.addEventListener('focusout', play);
  box.tabIndex = 0;
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); prev(); play(); }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); next(); play(); }
  });
  var p0 = null;
  box.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') p0 = { x: e.clientX, y: e.clientY }; });
  box.addEventListener('pointerup', function (e) {
    if (!p0) return;
    var dx = e.clientX - p0.x, dy = e.clientY - p0.y; p0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { (dx < 0 ? next : prev)(); play(); }
  });
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : play(); });
  snap(function () { place(0); state(0); }); play();
})();

/* ---------- [0-c] 첫 화면 슬라이드 : roll (기본, v17s · cube 삭제 v17u) ----------
   ★ 효과 고르기: index.html <section class="hs" data-fx="roll"> (기본)  ·  data-fx="depth" = v17q 필름 띠 + z축 깊이감
   roll = 경계선이 아래에서 위로 올라가며 지금 사진은 위로 납작하게 눌려 사라지고, 다음 사진은 경계선에 붙어 밀려 올라옴.
   한 번에 두 장만 움직여서 3 → 1 도 같은 방향으로 이어짐(되감기 없음).
   ★ 속도: MOVE(넘어가는 시간) / STAY(머무는 시간) */
(function () {
  'use strict';
  var box = document.querySelector('.hs'); if (!box) return;
  var FX = box.getAttribute('data-fx') || 'roll';
  if (FX !== 'roll') return;
  var track = box.querySelector('.hs-track'); if (!track) return;
  var MOVE = 1100, STAY = 3800;
  var slides = Array.prototype.slice.call(track.querySelectorAll('.hs-slide'));
  var n = slides.length; if (n < 2) return;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var k = 0, busy = false, timer = null;
  box.setAttribute('data-fx', FX);
  box.classList.add('rollfx');
  box.style.setProperty('--hs-move', MOVE + 'ms');
  slides.forEach(function (s, i) {
    s.classList.toggle('on', i === 0); s.setAttribute('aria-hidden', i !== 0);
    s.querySelectorAll('img').forEach(function (im) {
      im.removeAttribute('loading'); im.decoding = 'async';
      if (im.decode) im.decode().catch(function () {});
    });
  });
  function go(nk, dir) {
    nk = (nk % n + n) % n;
    if (busy || nk === k) return;
    var a = slides[k], b = slides[nk];
    a.setAttribute('aria-hidden', 'true'); b.setAttribute('aria-hidden', 'false');
    if (still) { a.classList.remove('on'); b.classList.add('on'); k = nk; return; }
    busy = true;
    box.classList.toggle('back', dir < 0);
    a.classList.remove('on'); a.classList.add('c-out');
    b.classList.add('on', 'c-in');
    k = nk;
    b.addEventListener('animationend', function end(e) {
      if (e.target !== b) return;
      b.removeEventListener('animationend', end);
      a.classList.remove('c-out'); b.classList.remove('c-in');
      busy = false;
    });
  }
  function next() { go(k + 1, 1); } function prev() { go(k - 1, -1); }
  function play() { stop(); if (!still) timer = setInterval(next, STAY + MOVE); }
  function stop() { clearInterval(timer); timer = null; }
  box.addEventListener('focusin', function () { if (box.matches(':focus-visible')) stop(); });
  box.addEventListener('focusout', play);
  box.tabIndex = 0;
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); prev(); play(); }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); next(); play(); }
  });
  var p0 = null;
  box.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') p0 = { x: e.clientX, y: e.clientY }; });
  box.addEventListener('pointerup', function (e) {
    if (!p0) return;
    var dx = e.clientX - p0.x, dy = e.clientY - p0.y; p0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { (dx < 0 ? next : prev)(); play(); }
  });
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : play(); });
  play();
})();

/* ---------- [0-v] 첫 화면 배경 영상 (12/17 v17t 버전 A/B 공통) ----------
   화면이 좁으면(760px 이하) 가벼운 540p 영상으로 바꿔 끼움. '동작 줄이기' 설정이면 재생하지 않고 첫 장면(poster)만 보여 줌.
   화면 밖으로 나가면 잠시 멈춰 노트북 배터리·속도를 아낌 */
(function () {
  'use strict';
  var v = document.querySelector('.hs-bg, .gh-video'); if (!v) return;
  if (window.matchMedia('(max-width: 760px)').matches && v.getAttribute('data-src-sm')) {
    v.querySelector('source').src = v.getAttribute('data-src-sm'); v.load();
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); return; }
  v.muted = true;
  var tryPlay = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
  tryPlay();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? tryPlay() : v.pause(); }); }, { threshold: 0.05 }).observe(v);
  }
})();

/* ---------- [1.5] 우슬의 하루 : 1:1 영상 + 글 3장 자동 전환 (2026-12-17, 스크롤 트리거 없음) ---------- */
(function () {
  'use strict';
  var sec = document.querySelector('.fa'); if (!sec) return;
  var v = sec.querySelector('video'), items = sec.querySelectorAll('.fa-list li');
  var SPEED = 1.25; /* 영상 속도 — 1 = 원래 속도(장면당 5초), 1.25 = 장면당 약 4초 */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cur = -1;
  function num(li, k) { return parseFloat(li.getAttribute('data-' + k)); }
  function setActive(k) {
    if (k === cur) return; cur = k;
    items.forEach(function (li, i) { li.classList.toggle('on', i === k); });
    v.style.objectPosition = items[k].getAttribute('data-pos') + ' 50%';
  }
  function sync() {
    var t = v.currentTime;
    setActive(t >= num(items[2], 'start') ? 2 : t >= num(items[1], 'start') ? 1 : 0);
  }
  v.playbackRate = SPEED; v.defaultPlaybackRate = SPEED;
  v.addEventListener('loadedmetadata', function () { v.playbackRate = SPEED; });
  v.addEventListener('timeupdate', sync);
  v.addEventListener('seeked', sync);
  /* 제목을 누르면 영상이 그 장면으로 */
  items.forEach(function (li, i) {
    li.querySelector('.fa-h').addEventListener('click', function () {
      try { v.currentTime = num(li, 'start') + 0.05; } catch (e) {}
      setActive(i); if (!reduce) v.play().catch(function () {});
    });
  });
  setActive(0);
  if (reduce) { v.removeAttribute('autoplay'); v.pause(); return; }
  /* 화면 밖에서는 영상 멈춤 (배터리 · 데이터 아끼기)
     12/18 v29: 첫 화면 영상과 동시에 미리 받지 않도록 index.html 에서 autoplay 빼고 preload="metadata" → 화면에 들어오면 재생 */
  if (!('IntersectionObserver' in window)) v.play().catch(function () {});
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? v.play().catch(function () {}) : v.pause(); }); }, { threshold: 0.15 }).observe(sec.querySelector('.fa-media'));
  }
})();

/* [1] 슬로건 '생각보다, 감각으로.' 스크롤 채움 — 첫 줄 다음 둘째 줄 순서로 왼쪽→오른쪽 */
(function(){
  var h=document.querySelector('.story-h'); if(!h) return;
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  h.classList.add('fill');
  var ticking=false;
  function upd(){
    ticking=false;
    var r=h.getBoundingClientRect(), vh=window.innerHeight;
    /* (12/24) 모바일 · 태블릿(900px 이하) : 글자가 화면 아래쪽 92% 에 보일 때 시작해서 66% 에 오면 두 줄 다 채워짐 */
    var mo=window.innerWidth<=900, from=mo?0.92:0.73, range=mo?0.26:0.52;
    var p=(vh*from - r.top)/(vh*range);   /* (12/23) 글자 윗부분이 화면 높이 73% 지점까지 올라왔을 때부터 채우기 시작, 21% 지점에서 끝 (회의록: 더 천천히). 더 늦게 시작하려면 0.73 을 줄이기 */ p=Math.max(0,Math.min(1,p));
    h.style.setProperty('--f1',Math.min(1,p*2).toFixed(3));
    h.style.setProperty('--f2',Math.max(0,p*2-1).toFixed(3));
  }
  window.addEventListener('scroll',function(){ if(!ticking){ticking=true;requestAnimationFrame(upd);} },{passive:true});
  window.addEventListener('resize',upd); upd();
})();
