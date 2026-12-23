/* ==========================================================================
   08_gift_finder.js — 08 향으로 선물 고르기 (피그마 시안 버전)
   --------------------------------------------------------------------------
   * js/data.js, js/common.js 다음에 불러옵니다.
   * 공용 파일(data.js · common.js)은 건드리지 않습니다.
     이 페이지의 질문 · 결과 화면은 모두 이 파일에서 그립니다.
   * 그리는 곳: 08_gift_finder.html 의 <div id="gfBox">
     (예전 #quizBox 를 쓰지 않으므로 common.js 의 옛 퀴즈와 겹치지 않습니다)

   ■ 흐름
     Q1 누구에게 → Q2 언제(아침 · 오후 · 저녁) → Q3 끌리는 장면 → Q4 선물 종류 → 결과
   ■ 결과 정하는 규칙 (모두 15가지)
     향   : Q3 장면으로 정함. Q3 에서 "잘 모르겠어요"면 Q2 시간대로 정함.
            아침/흙과 줄기 = 야생토마토, 오후/초록 잎 = 그린페퍼, 저녁/하얀 꽃 = 캐롯블로썸
     선물 : Q4 로 정함. "세트"일 때만 Q1 을 봄
            친구 · 가족 → 핸드 트리오 / 연인 · 나에게 → 리추얼 세트
   ■ 결과 화면 추가 (12/17)
     · 노트 : 06 상세와 같은 문구 · 같은 단계 이름(CRUSH · VEIN · GROUND) · 이럴 때 · 지속 4~6시간
     · ⑤ 메시지 카드 문구 추천 : 누구에게나 쓰는 고정 문구 3개 + 직접 쓰기 칸, 30자 이내 (고른 문구가 위 카드 미리보기에 보임)
     · ⑥ 결과 공유하기 : 08_gift_finder.html?who=friend&time=evening&scene=unsure&gift=set
       이 주소로 열면 질문 없이 같은 결과가 바로 보임. 결과를 보는 동안 주소창에도 같은 주소가 남음
   ========================================================================== */
(function () {
  'use strict';

  var IMG = '../assets/img/usul/';

  /* ---------------------------------------------------------------- 언어 */
  function lang() {
    try { return localStorage.getItem('usul_lang') === 'en' ? 'en' : 'ko'; } catch (e) { return 'ko'; }
  }
  function L(v) { return (v && typeof v === 'object') ? (v[lang()] || v.ko) : v; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------------------------------------------------------------- 질문 */
  var QUIZ = [
    {
      key: 'who', shape: 'sq',
      q: { ko: '누구에게 선물하나요?', en: 'Who is the gift for?' },
      opts: [
        { v: 'lover', img: 'gf_q1_lover.jpg', label: { ko: '연인 · 배우자', en: 'Partner' }, sub: { ko: '가까운 사이', en: 'Close to you' } },
        { v: 'friend', img: 'gf_q1_friend.jpg', label: { ko: '친구 · 동료', en: 'Friend · Colleague' }, sub: { ko: '부담 없는 선물', en: 'Light and easy' } },
        { v: 'family', img: 'gf_q1_family.jpg', label: { ko: '가족', en: 'Family' }, sub: { ko: '매일 쓰는 사람', en: 'Every day' } },
        { v: 'me', img: 'gf_q1_me.jpg', label: { ko: '나에게', en: 'For myself' }, sub: { ko: '이유가 필요 없죠', en: 'No reason needed' } }
      ]
    },
    {
      key: 'time', shape: 'tall',
      q: { ko: '언제 향을 쓸까요?', en: 'When will the scent be worn?' },
      hint: { ko: '그 사람이 향을 가장 자주 쓸 시간을 골라주세요.', en: 'Pick the time they would wear it most.' },
      opts: [
        { v: 'morning', scent: 'tomato', img: 'gf_q2_morning.jpg', label: { ko: '아침', en: 'Morning' }, sub: { ko: '이슬 맺힌 아침 정원', en: 'A dewy morning garden' } },
        { v: 'afternoon', scent: 'pepper', img: 'gf_q2_afternoon.jpg', label: { ko: '오후', en: 'Afternoon' }, sub: { ko: '볕이 좋은 한낮', en: 'A bright midday' } },
        { v: 'evening', scent: 'carrot', img: 'gf_q2_evening.jpg', label: { ko: '저녁', en: 'Evening' }, sub: { ko: '노을이 지는 저녁', en: 'An evening at sunset' } }
      ]
    },
    {
      key: 'scene', shape: 'sq',
      q: { ko: '어떤 장면이 끌리나요?', en: 'Which scene draws you in?' },
      hint: { ko: '향 이름은 몰라도 괜찮아요. 마음이 가는 장면을 골라주세요.', en: 'No need to know any names. Pick the scene you like.' },
      opts: [
        { v: 'soil', scent: 'tomato', img: 'gf_q3_soil.jpg', label: { ko: '비 온 뒤 흙과 줄기', en: 'Stems after rain' }, sub: { ko: '촉촉하고 싱그러운', en: 'Moist and fresh' } },
        { v: 'leaf', scent: 'pepper', img: 'gf_q3_leaf.jpg', label: { ko: '갓 딴 초록 잎', en: 'Fresh green leaves' }, sub: { ko: '청량하고 깨끗한', en: 'Crisp and clean' } },
        { v: 'flower', scent: 'carrot', img: 'gf_q3_flower.jpg', label: { ko: '투명한 하얀 꽃', en: 'Clear white blossoms' }, sub: { ko: '밝고 가벼운', en: 'Bright and light' } },
        { v: 'unsure', scent: null, img: 'gf_q3_unsure.jpg', label: { ko: '잘 모르겠어요', en: 'Not sure yet' }, sub: { ko: '시간대로 골라드릴게요', en: 'We will go by the time' } }
      ]
    },
    {
      key: 'gift', shape: 'sq',
      q: { ko: '어떤 선물이 좋을까요?', en: 'What kind of gift?' },
      opts: [
        { v: 'hand', img: 'gf_q4_hand.jpg', label: { ko: '핸드크림', en: 'Hand cream' }, sub: { ko: '가볍게 건네는 선물', en: 'An easy little gift' } },
        { v: 'edp', img: 'gf_q4_edp.jpg', label: { ko: '향수', en: 'Perfume' }, sub: { ko: '오래 기억되는 선물', en: 'A gift to remember' } },
        { v: 'diffuser', img: 'gf_q4_diffuser.jpg', label: { ko: '디퓨저', en: 'Diffuser' }, sub: { ko: '공간을 채우는 선물', en: 'Fills a room' } },
        { v: 'set', img: 'gf_q4_set.jpg', label: { ko: '세트', en: 'Gift set' }, sub: { ko: '고민될 땐 이걸로', en: 'When in doubt' } }
      ]
    }
  ];

  /* ---------------------------------------------------------------- 결과 (향) */
  var SCENTS = {
    tomato: {
      type: { ko: '아침 정원형', en: 'Morning Garden' },
      name: { ko: 'WILD TOMATO · 야생토마토', en: 'WILD TOMATO' },
      color: 'red', img: 'gf_res_tomato.jpg', detail: '06_detail.html',
      desc: {
        ko: '이슬이 채 마르지 않은 아침, 토마토밭을 걷는 것 같은 향이에요. 덜 익은 줄기의 싱그러운 초록으로 시작해 붉게 익은 과육과 야생 허브로 이어지고, 마지막에는 비 온 뒤 젖은 흙 내음이 남아요. 하루를 상쾌하게 시작하고 싶은 분께 어울려요.',
        en: 'Like walking through a tomato field before the dew dries. It opens with green stems, moves into ripe flesh and wild herbs, and closes on the smell of wet earth after rain.'
      },
      notes: [
        { ko: '갓 딴 토마토의 푸른 꼭지와 붉은 과육', en: 'Crushed tomato leaf, green stem sap' },
        { ko: '비 내린 흙과 미네랄, 과실의 산뜻한 긴장감', en: 'Sun-warmed tomato flesh, tart cassis, earthy galbanum' },
        { ko: '나무의 깊이 위로 남는 따뜻한 잔향', en: 'Mineral soil, vetiver root, resinous olibanum, musk haze' }
      ],
      when: { ko: '생각이 너무 많아지는 날', en: 'On days when you are thinking too much' },
      short: { ko: '야생토마토', en: 'Wild Tomato' }, store: '야생토마토 / WILD TOMATO'
    },
    pepper: {
      type: { ko: '한낮 초록형', en: 'Midday Green' },
      name: { ko: 'GREEN PEPPER · 그린페퍼', en: 'GREEN PEPPER' },
      color: 'green', img: 'gf_res_pepper.jpg', detail: '06_detail_pepper.html',
      desc: {
        ko: '햇살이 가장 밝은 한낮, 갓 딴 피망을 한입 베어 문 것처럼 청량한 향이에요. 피망의 시원함과 베르가못으로 시작해 허브와 하얀 꽃향기로 이어지고, 머스크와 시더우드가 조용히 마무리해요. 깔끔하고 단정한 향을 좋아하는 분께 어울려요.',
        en: 'As crisp as biting into a freshly picked bell pepper at noon. Bell pepper and bergamot lead into herbs and white florals, closed quietly with musk and cedarwood.'
      },
      notes: [
        { ko: '초록 열매와 씨앗이 터지는 청량한 첫인상', en: 'Crisp green pepper, cool eucalyptus, green herbal air' },
        { ko: '맑은 꽃과 허브가 더하는 신비로운 조화', en: 'Fresh-cut mint leaves, delicate white blossoms' },
        { ko: '화이트 머스크와 앰버가 남기는 부드러운 살내음', en: 'Sheer skin musk, soft amber, gentle cedarwood' }
      ],
      when: { ko: '머리를 맑게 비우고 싶은 날', en: 'On days you want a clear head' },
      short: { ko: '그린페퍼', en: 'Green Pepper' }, store: '그린페퍼 / GREEN PEPPER'
    },
    carrot: {
      type: { ko: '노을 정원형', en: 'Sunset Garden' },
      name: { ko: 'CARROT BLOSSOM · 캐롯블로썸', en: 'CARROT BLOSSOM' },
      color: 'red', img: 'gf_res_carrot.jpg', detail: '06_detail_carrot.html',
      desc: {
        ko: '하루를 정리하는 저녁, 해 질 녘 꽃밭을 걷는 것 같은 향이에요. 당근꽃의 상큼한 시트러스로 시작해 투명한 꽃향기로 이어지고, 부드러운 나무 향이 은은하게 남습니다. 세 향 중 가장 밝고 가벼워서 향수가 처음인 분께도 부담이 없어요.',
        en: 'Like a walk through a flower field at sunset. Carrot blossom citrus opens into a clear floral heart and settles on soft wood. The lightest of the three.'
      },
      notes: [
        { ko: '자몽과 오렌지, 레몬이 터뜨리는 환한 시트러스', en: 'Zesty grapefruit peel, refreshing orange, lemon citrus zest' },
        { ko: '장미와 제라늄, 당근꽃이 빚어내는 섬세한 꽃결', en: 'Leafy geranium, dewy rose petals, powdery carrot blossom' },
        { ko: '암브레트 머스크와 패츌리, 샌달우드의 부드러운 여운', en: 'Ambrette musk, gentle patchouli, warm sandalwood' }
      ],
      when: { ko: '기분을 가볍게 환기하고 싶은 날', en: 'On days you want a lighter mood' },
      short: { ko: '캐롯블로썸', en: 'Carrot Blossom' }, store: '캐롯블로썸 / CARROT BLOSSOM'
    }
  };

  /* ---------------------------------------------------------------- 결과 (선물) */
  function giftOf(kind, scentKey, s) {
    var sh = s.short;
    if (kind === 'edp') return {
      tag: { ko: '향수', en: 'Perfume' }, img: 'gf_p_' + scentKey + '_edp.jpg', link: s.detail,
      name: { ko: sh.ko + ' 오 드 퍼퓸 30 mL', en: sh.en + ' Eau de Parfum 30 mL' },
      price: { ko: '89,000원 · 선물 포장 무료', en: '₩\u00A089,000 · Free gift wrap' }  /* 12/21 05 센서리 세트와 맞춤 */
    };
    if (kind === 'hand') return {
      tag: { ko: '핸드크림', en: 'Hand cream' }, img: 'gf_p_' + scentKey + '_hand.jpg', link: '05_diffuser.html',
      name: { ko: sh.ko + ' 퍼퓸 핸드 세럼 크림 25 g', en: sh.en + ' Hand Serum Cream 25 g' },
      price: { ko: '28,000원 · 선물 포장 무료', en: '₩\u00A028,000 · Free gift wrap' }  /* 12/21 05 센서리 세트와 맞춤 */
    };
    if (kind === 'diffuser') return {
      tag: { ko: '디퓨저', en: 'Diffuser' }, img: 'gf_p_' + scentKey + '_diffuser.jpg', link: '05_diffuser.html',
      name: { ko: sh.ko + ' 디퓨저 200 mL', en: sh.en + ' Diffuser 200 mL' },
      price: { ko: '68,000원 · 출시 예정', en: '₩\u00A068,000 · Coming soon' }  /* 12/21 05 센서리 세트와 맞춤 */
    };
    if (kind === 'trio') return {
      tag: { ko: '세트 (친구 · 가족)', en: 'Set (friend · family)' }, img: 'gf_p_trio.jpg', link: '07_gift.html',
      name: { ko: '핸드 트리오 (세 향 핸드크림)', en: 'Hand Trio (three hand creams)' },
      price: { ko: '25 g × 3 · 84,000원 · 선물 포장 무료', en: '25 g × 3 · ₩\u00A084,000 · Free gift wrap' }
    };
    return {
      tag: { ko: '세트 (연인 · 나에게)', en: 'Set (partner · myself)' }, img: 'gf_p_' + scentKey + '_ritual.jpg', link: '07_gift.html',
      name: { ko: '리추얼 세트 · ' + sh.ko, en: 'Ritual Set · ' + sh.en },
      price: { ko: '향수 30 mL + 핸드크림 25 g · 117,000원', en: 'Perfume 30 mL + hand cream 25 g · ₩\u00A0117,000' }
    };
  }

  /* ---------------------------------------------------------------- 상태 */
  var state = { step: 0, ans: {}, coupon: false, loading: false, msg: 0, custom: '', shared: false };

  function scentKeyOf(a) {
    var pick = function (qi, v) {
      var o = QUIZ[qi].opts.filter(function (x) { return x.v === v; })[0];
      return o ? o.scent : null;
    };
    return pick(2, a.scene) || pick(1, a.time) || 'carrot';
  }
  function giftKindOf(a) {
    if (a.gift !== 'set') return a.gift || 'edp';
    return (a.who === 'friend' || a.who === 'family') ? 'trio' : 'ritual';
  }

  /* ---------------------------------------------------------------- 그리기: 질문 */
  var CHECK = '<span class="gf-check" aria-hidden="true"><svg viewBox="0 0 14 14" width="14" height="14"><path d="M2.5 7.2l3 3 6-6.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';

  function questionHTML() {
    var q = QUIZ[state.step];
    var ans = state.ans[q.key];
    var pct = Math.round(((state.step + 1) / QUIZ.length) * 100);
    var ko = lang() === 'ko';

    var opts = q.opts.map(function (o, i) {
      return '<button class="opt gf-card' + (ans === o.v ? ' on' : '') + '" type="button" data-opt="' + o.v + '" aria-pressed="' + (ans === o.v) + '" style="--i:' + i + '">' +
        '<span class="gf-img"><img src="' + IMG + o.img + '" alt="" loading="lazy"></span>' +
        '<span class="gf-cap"><span class="t">' + esc(L(o.label)) + '</span><span class="s">' + esc(L(o.sub)) + '</span></span>' +
        CHECK + '</button>';
    }).join('');

    var last = state.step === QUIZ.length - 1;
    return '<div class="quiz gf-quiz">' +
      '<div class="quiz-meta"><span>QUESTION ' + (state.step + 1) + ' / ' + QUIZ.length + '</span><span>' + (ko ? '향으로 선물 고르기' : 'GIFT FINDER') + '</span></div>' +
      '<div class="quiz-bar"><i style="width:' + pct + '%"></i></div>' +
      '<h2 class="quiz-q">' + esc(L(q.q)) + '</h2>' +
      (q.hint ? '<p class="gf-hint">' + esc(L(q.hint)) + '</p>' : '') +
      '<div class="gf-opts gf-' + q.shape + ' n' + q.opts.length + '">' + opts + '</div>' +
      '<div class="quiz-nav">' +
      '<button class="btn line sm" type="button" data-gf-prev' + (state.step === 0 ? ' style="visibility:hidden"' : '') + '>← ' + (ko ? '이전' : 'PREV') + '</button>' +
      '<button class="btn sm" type="button" data-gf-next' + (ans ? '' : ' disabled') + '>' + (last ? (ko ? '결과 보기' : 'SEE RESULT') : (ko ? '다음' : 'NEXT')) + ' →</button>' +
      '</div></div>';
  }

  /* ---------------------------------------------------------------- 그리기: 고른 답 요약 */
  function pathHTML() {
    var ko = lang() === 'ko';
    var chips = QUIZ.map(function (q) {
      var o = q.opts.filter(function (x) { return x.v === state.ans[q.key]; })[0];
      return o ? '<span class="gf-chip">' + esc(L(o.label)) + '</span>' : '';
    }).filter(Boolean).join('<i aria-hidden="true">→</i>');
    return '<div class="gf-path"><span class="gf-path-lb">' + (ko ? '내가 고른 답' : 'Your answers') + '</span>' + chips + '</div>';
  }

  /* ---------------------------------------------------------------- 그리기: 향을 찾는 중 */
  function loadingHTML() {
    var ko = lang() === 'ko';
    var imgs = ['tomato', 'pepper', 'carrot'].map(function (k, i) {
      return '<img src="' + IMG + SCENTS[k].img + '" alt="" style="--i:' + i + '">';
    }).join('');
    return '<div class="quiz gf-quiz gf-loading">' +
      '<div class="quiz-meta"><span>FINDING YOUR SCENT</span><span>' + (ko ? '분석 중' : 'MATCHING') + '</span></div>' +
      '<div class="quiz-bar"><i class="gf-fill"></i></div>' +
      '<div class="gf-spin" aria-hidden="true">' + imgs + '</div>' +
      '<p class="gf-loading-t">' + (ko ? '당신의 향을 찾고 있어요' : 'Finding your scent') + '<span class="gf-dots"><i>.</i><i>.</i><i>.</i></span></p>' +
      '</div>';
  }

  /* ---------------------------------------------------------------- 그리기: 결과 */
  function resultHTML() {
    var ko = lang() === 'ko';
    var sk = scentKeyOf(state.ans);
    var s = SCENTS[sk];
    var g = giftOf(giftKindOf(state.ans), sk, s);
    /* 노트 단계 이름 : 사이트 전체와 같은 CRUSH · VEIN · GROUND (= TOP · MIDDLE · BASE) */
    var labels = ['CRUSH', 'VEIN', 'GROUND'];
    var stage = ko ? ['첫인상', '중심', '잔향'] : ['TOP', 'MIDDLE', 'BASE'];

    var notes = s.notes.map(function (n, i) {
      return '<li><b>' + labels[i] + '<small>' + stage[i] + '</small></b><span>' + esc(L(n)) + '</span></li>';
    }).join('');
    var meta = '<div class="gf-meta">' +
      '<p><b>' + (ko ? '이럴 때' : 'WHEN') + '</b><span>' + esc(L(s.when)) + '</span></p>' +
      '<p><b>' + (ko ? '지속' : 'LASTS') + '</b><span>' + (ko ? '살결 위에서 4~6시간' : '4 – 6 hours on skin') + '</span></p>' +
      '</div>';

    var coupon = '<div class="gf-coupon' + (state.coupon ? ' done' : '') + '">' +
      '<b class="gf-pct">10%</b>' +
      '<div class="gf-ctext">' +
      '<small>' + (ko ? '향 진단 완료 혜택' : 'Scent finder reward') + '</small>' +
      '<p>' + esc(ko ? s.short.ko + ' 전용 10% 할인 쿠폰' : '10% off ' + s.short.en) + '</p>' +
      '<small>' + (ko ? '로그인 후 발급 · 발급일로부터 14일 · 1인 1회' : 'After sign-in · 14 days · once per person') + '</small>' +
      '</div>' +
      '<button class="btn sm" type="button" data-gf-coupon' + (state.coupon ? ' disabled' : '') + '>' +
      (state.coupon ? (ko ? '발급 완료' : 'ISSUED') : (ko ? '쿠폰 받기' : 'GET COUPON')) + '</button>' +
      '</div>';

    return '<div class="quiz gf-quiz">' +
      '<div class="quiz-meta"><span>YOUR MATCH</span><span>' + (ko ? '추천 결과' : 'RESULT') + '</span></div>' +
      '<div class="quiz-bar"><i style="width:100%"></i></div>' +
      '<h2 class="quiz-q">' + (ko ? '이 향을 선물해 보세요' : 'We recommend this scent') + '</h2>' +
      (state.shared ? sharedHTML() : '') +
      pathHTML() +
      '<div class="gf-res">' +
      '<div class="gf-res-img"><img src="' + IMG + s.img + '" alt="' + esc(L(s.short)) + '"></div>' +
      '<div class="gf-res-info">' +
      '<p class="gf-lb">YOUR SCENT</p>' +
      '<h3 class="gf-type">' + esc(L(s.type)) + '</h3>' +
      '<p class="gf-sname ' + s.color + '">' + esc(L(s.name)) + '</p>' +
      '<p class="gf-desc">' + esc(L(s.desc)) + '</p>' +
      '<ul class="gf-notes">' + notes + '</ul>' +
      meta +
      '<div class="gf-prod">' +
      '<img src="' + IMG + g.img + '" alt="">' +
      '<div><small>' + (ko ? '추천 선물 · ' : 'Gift pick · ') + esc(L(g.tag)) + '</small>' +
      '<h4>' + esc(L(g.name)) + '</h4>' +
      '<p>' + esc(L(g.price)) + '</p></div>' +
      '</div>' +
      coupon +
      '<div class="btns">' +
      '<a class="btn red" href="02_store.html?scent=' + sk + '#apply">' + (ko ? '이 향 시향지 받기' : 'GET A SCENT CARD') + '</a>' +
      '<a class="btn line" href="' + g.link + '">' + (ko ? '제품 보러가기' : 'VIEW PRODUCT') + '</a>' +
      '</div>' +
      messageHTML(s) +
      shareHTML() +
      '<button class="gf-again" type="button" data-gf-reset>← ' + (ko ? '다시 고르기' : 'START AGAIN') + '</button>' +
      '</div></div></div>';
  }

  /* ---------------------------------------------------------------- ⑤ 메시지 카드 문구 추천 */
  var MSG_MAX = 30;   /* 06 상세 FAQ : 메시지 카드 30자 이내 무료 */
  /* 추천 문구 : 고른 답(향 · 받는 사람)과 상관없이 누구에게나 쓸 수 있는 3개로 고정.
     향 이름이나 장면이 들어간 문구는 넣지 않음 → 결과가 바뀌어도 문구가 그대로라 헷갈리지 않음 */
  var MSGS = [
    { ko: '늘 고마워요. 오늘도 좋은 하루 보내요', en: 'Thank you, always. Have a good day' },
    { ko: '수고한 오늘에게 작은 선물을', en: 'A small gift for a hard day' },
    { ko: '당신의 하루가 조금 더 향기롭기를', en: 'May your day smell a little sweeter' }
  ];
  function charLen(str) { return Array.from ? Array.from(str).length : str.length; }
  function messageHTML(s) {
    var ko = lang() === 'ko';
    var list = MSGS;
    var own = state.msg === 'c';
    var cur = own ? state.custom : L(list[state.msg] || list[0]);
    var rows = list.map(function (m, i) {
      var txt = L(m);
      return '<li' + (i === state.msg ? ' class="on"' : '') + '>' +
        '<button class="gf-msg-pick" type="button" data-gf-msg="' + i + '" aria-pressed="' + (i === state.msg) + '">' +
        '<span class="gf-msg-t">' + esc(txt) + '</span>' +
        '<small>' + charLen(txt) + (ko ? '자' : '') + '</small></button>' +
        '</li>';
    }).join('');
    return '<div class="gf-msg">' +
      '<div class="gf-box-head"><p class="gf-lb">MESSAGE CARD</p>' +
      '<h4>' + (ko ? '카드에 이렇게 적어 보세요' : 'Ideas for your message card') + '</h4>' +
      '<small>' + (ko ? '주문할 때 메시지 카드(' + MSG_MAX + '자 이내)를 무료로 넣을 수 있어요. 손글씨로 옮겨 담아 드려요.' : 'Add a free message card (up to ' + MSG_MAX + ' characters) to any order. We write it by hand.') + '</small></div>' +
      '<div class="gf-card-pv" aria-live="polite">' +
      '<span class="gf-pv-to">To.</span>' +
      '<p' + (cur ? '' : ' class="empty"') + '>' + esc(cur || (ko ? '전하고 싶은 말을 적어 보세요' : 'Write your own message')) + '</p>' +
      '<span class="gf-pv-from">USUL · ' + esc(L(s.short)) + '</span></div>' +
      '<ul class="gf-msg-list">' + rows +
      /* 직접 쓰기 — 30자까지, 쓰는 대로 위 카드에 바로 보임 */
      '<li class="gf-own' + (own ? ' on' : '') + '">' +
      '<button class="gf-msg-pick" type="button" data-gf-msg="c" aria-pressed="' + own + '" aria-label="' + (ko ? '직접 쓰기' : 'Write my own') + '"></button>' +
      '<input class="gf-own-in" type="text" maxlength="' + MSG_MAX + '" value="' + esc(state.custom) + '" placeholder="' + (ko ? '직접 쓰기 (' + MSG_MAX + '자 이내)' : 'Write your own (up to ' + MSG_MAX + ')') + '" aria-label="' + (ko ? '메시지 직접 쓰기' : 'Your message') + '">' +
      '<small class="gf-own-n">' + charLen(state.custom) + ' / ' + MSG_MAX + '</small>' +
      '</li></ul>' +
      '</div>';
  }

  /* 문구 고르기 (다시 그리지 않고 표시만 바꿈 — 입력 중인 글자가 지워지지 않게) */
  function selectMsg(v) {
    state.msg = v;
    [].forEach.call(box.querySelectorAll('.gf-msg-list li'), function (li) {
      var b = li.querySelector('[data-gf-msg]');
      var key = b.getAttribute('data-gf-msg');
      var on = String(v) === key;
      li.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
    });
    var ko = lang() === 'ko';
    var txt = v === 'c' ? state.custom : box.querySelector('[data-gf-msg="' + v + '"] .gf-msg-t').textContent;
    var pv = box.querySelector('.gf-card-pv p');
    if (!pv) return;
    pv.textContent = txt || (ko ? '전하고 싶은 말을 적어 보세요' : 'Write your own message');
    pv.classList.toggle('empty', !txt);
  }

  /* ---------------------------------------------------------------- ⑥ 결과 공유하기 */
  function resultQuery() {
    return '?' + QUIZ.map(function (q) { return q.key + '=' + encodeURIComponent(state.ans[q.key] || ''); }).join('&');
  }
  function shareURL() {
    return location.href.split('#')[0].split('?')[0] + resultQuery();
  }
  var SHARE_ICON = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M6.6 9.4a3 3 0 0 0 4.2 0l2.4-2.4a3 3 0 0 0-4.2-4.2l-.9.9M9.4 6.6a3 3 0 0 0-4.2 0L2.8 9a3 3 0 0 0 4.2 4.2l.9-.9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  function shareHTML() {
    var ko = lang() === 'ko';
    return '<div class="gf-share">' +
      '<div class="gf-box-head"><p class="gf-lb">SHARE</p>' +
      '<h4>' + (ko ? '이 결과 공유하기' : 'Share this result') + '</h4>' +
      '<small>' + (ko ? '같이 고르는 친구에게 보내면, 링크를 열자마자 같은 결과가 보여요.' : 'Send it to a friend. The link opens straight to this result.') + '</small></div>' +
      '<div class="gf-share-row">' +
      '<input class="gf-url" type="text" value="' + esc(shareURL()) + '" readonly aria-label="' + (ko ? '결과 링크' : 'Result link') + '">' +
      '<button class="btn sm" type="button" data-gf-share>' + SHARE_ICON + '<span>' + (ko ? '링크 복사' : 'COPY LINK') + '</span></button>' +
      (navigator.share ? '<button class="btn line sm" type="button" data-gf-native>' + (ko ? '공유하기' : 'SHARE') + '</button>' : '') +
      '</div></div>';
  }
  function sharedHTML() {
    var ko = lang() === 'ko';
    return '<div class="gf-shared"><p>' + (ko ? '누군가 공유한 향 진단 결과예요. 내 취향으로도 골라 볼까요?' : 'Someone shared this result with you. Want to find your own?') + '</p>' +
      '<button class="btn line sm" type="button" data-gf-reset>' + (ko ? '나도 해보기' : 'TRY IT') + '</button></div>';
  }
  /* 주소의 ?who=…&time=…&scene=…&gift=… 를 읽어 결과를 바로 보여줌 */
  function readShared() {
    var q = location.search;
    if (!q) return false;
    var ans = {};
    var ok = QUIZ.every(function (item) {
      var m = q.match(new RegExp('[?&]' + item.key + '=([^&#]*)'));
      var v = m ? decodeURIComponent(m[1]) : '';
      if (!item.opts.some(function (o) { return o.v === v; })) return false;
      ans[item.key] = v; return true;
    });
    if (!ok) return false;
    state.ans = ans; state.step = QUIZ.length; state.shared = true;
    return true;
  }
  /* 결과를 보는 동안 주소에도 결과를 남김 → 새로고침 · 즐겨찾기해도 그대로 */
  function syncURL(on) {
    if (!window.history || !history.replaceState) return;
    var base = location.href.split('#')[0].split('?')[0];
    try { history.replaceState(null, '', on ? base + resultQuery() : base); } catch (e) {}
  }

  /* ---------------------------------------------------------------- 복사 (클립보드) */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }
  function legacyCopy(text) {
    return new Promise(function (ok, fail) {
      var ta = document.createElement('input');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; ta.style.top = '0';
      document.body.appendChild(ta); ta.select();
      var done = false;
      try { done = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      done ? ok() : fail();
    });
  }
  function flashBtn(btn, label) {
    var span = btn.querySelector('span') || btn;
    var old = span.textContent;
    span.textContent = label; btn.classList.add('ok');
    clearTimeout(btn._t);
    btn._t = setTimeout(function () { span.textContent = old; btn.classList.remove('ok'); }, 1800);
  }

  /* ---------------------------------------------------------------- 화면 갱신 */
  var box;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var loadTimer;
  function paint(animate) {
    if (!box) return;
    box.innerHTML = state.loading ? loadingHTML() : (state.step >= QUIZ.length ? resultHTML() : questionHTML());
    box.classList.toggle('gf-anim', !!animate);
    if (animate) { void box.offsetWidth; }
    clearFloat();
    setTimeout(clearFloat, 750);
  }

  var PICK_AREAS = '.gf-opts, .quiz-nav, .gf-shared, .gf-coupon, .gf-res .btns, .gf-msg-list, .gf-share-row';
  function clearFloat() {
    if (!box) return;
    var gap = 8;
    var areas = [].map.call(box.querySelectorAll(PICK_AREAS), function (el) { return el.getBoundingClientRect(); });
    var hit = [].some.call(document.querySelectorAll('.upbtn, .drop, .talkbtn'), function (btn) {
      var b = btn.getBoundingClientRect();
      return areas.some(function (a) {
        return b.left < a.right + gap && b.right > a.left - gap && b.top < a.bottom + gap && b.bottom > a.top - gap;
      });
    });
    document.body.classList.toggle('gf-clear', hit);
  }
  /* 카드를 고를 때는 다시 그리지 않고 표시만 바꿈 (애니메이션이 다시 돌지 않게) */
  function markSelected(v) {
    [].forEach.call(box.querySelectorAll('[data-opt]'), function (b) {
      var on = b.getAttribute('data-opt') === v;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
    });
    var next = box.querySelector('[data-gf-next]');
    if (next) next.disabled = false;
  }

      var floatTick = false;
    function onMove() {
      if (floatTick) return;
      floatTick = true;
      requestAnimationFrame(function () { floatTick = false; clearFloat(); });
    }
    window.addEventListener('scroll', onMove, { passive: true });
    window.addEventListener('resize', onMove);
    window.addEventListener('load', onMove);
    
  function showResult() {
    state.loading = true;
    paint(true); toTop();
    clearTimeout(loadTimer);
    loadTimer = setTimeout(function () {
      state.loading = false;
      state.step = QUIZ.length;
      state.msg = 0;
      paint(true);
      syncURL(true);
    }, reduce ? 300 : 1500);
  }
    function toTop() {
    var phone = window.matchMedia && window.matchMedia('(max-width: 480px)').matches;
    var top = box.getBoundingClientRect().top + window.pageYOffset - (phone ? 92 : 120);
    if (phone || window.pageYOffset > top) window.scrollTo({ top: top, behavior: 'smooth' });
  }

  function showToast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }

  document.addEventListener('DOMContentLoaded', function () {
    box = document.getElementById('gfBox');
    if (!box) return;
    readShared();
    paint(true);

    box.addEventListener('click', function (e) {
      var opt = e.target.closest('[data-opt]');
      if (opt) {
        state.ans[QUIZ[state.step].key] = opt.getAttribute('data-opt');
        markSelected(opt.getAttribute('data-opt'));
        return;
      }
      if (e.target.closest('[data-gf-next]')) {
        if (state.step === QUIZ.length - 1) { showResult(); return; }
        state.step = Math.min(QUIZ.length, state.step + 1);
        paint(true); toTop();
        return;
      }
      if (e.target.closest('[data-gf-prev]')) {
        state.step = Math.max(0, state.step - 1);
        paint(true); toTop();
        return;
      }
      if (e.target.closest('[data-gf-reset]')) {
        clearTimeout(loadTimer);
        state = { step: 0, ans: {}, coupon: false, loading: false, msg: 0, custom: '', shared: false };
        syncURL(false);
        paint(true); toTop();
        return;
      }
      var pick = e.target.closest('[data-gf-msg]');
      if (pick) {
        var v = pick.getAttribute('data-gf-msg');
        selectMsg(v === 'c' ? 'c' : +v);
        var pvb = box.querySelector('.gf-card-pv');
        if (pvb) { pvb.classList.remove('pop'); void pvb.offsetWidth; pvb.classList.add('pop'); }
        if (v === 'c') box.querySelector('.gf-own-in').focus();
        return;
      }
      var sh = e.target.closest('[data-gf-share]');
      if (sh) {
        var ko2 = lang() === 'ko';
        var inp = box.querySelector('.gf-url');
        copyText(shareURL()).then(function () {
          flashBtn(sh, ko2 ? '복사됨' : 'COPIED');
          showToast(ko2 ? '결과 링크를 복사했어요.' : 'Result link copied.');
        }, function () { if (inp) inp.select(); showToast(ko2 ? '링크를 선택했어요. 직접 복사해 주세요.' : 'Link selected. Please copy it.'); });
        return;
      }
      if (e.target.closest('[data-gf-native]')) {
        var sk = SCENTS[scentKeyOf(state.ans)];
        navigator.share({ title: 'USUL ' + (lang() === 'ko' ? '향으로 선물 고르기' : 'Gift Finder'), text: L(sk.type) + ' · ' + L(sk.short), url: shareURL() }).catch(function () {});
        return;
      }
      if (e.target.closest('[data-gf-coupon]')) {
        state.coupon = true;
        paint();
        showToast(lang() === 'ko' ? '쿠폰이 발급되었습니다' : 'Coupon issued');
      }
    });

    box.addEventListener('focusin', function (e) {
      if (!e.target.classList) return;
      if (e.target.classList.contains('gf-url')) e.target.select();
      if (e.target.classList.contains('gf-own-in') && state.msg !== 'c') selectMsg('c');
    });
    /* 직접 쓰기 : 30자 넘으면 자르고, 위 카드 · 글자 수를 바로 바꿈 */
    box.addEventListener('input', function (e) {
      if (!e.target.classList || !e.target.classList.contains('gf-own-in')) return;
      var chars = Array.from ? Array.from(e.target.value) : e.target.value.split('');
      if (chars.length > MSG_MAX) e.target.value = chars.slice(0, MSG_MAX).join('');
      state.custom = e.target.value;
      var n = box.querySelector('.gf-own-n');
      if (n) { n.textContent = charLen(state.custom) + ' / ' + MSG_MAX; n.classList.toggle('full', charLen(state.custom) >= MSG_MAX); }
      selectMsg('c');
    });

    /* KO / EN 을 바꾸면 common.js 가 언어를 저장한 뒤 다시 그립니다 */
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-lang]')) setTimeout(function () { paint(false); }, 0);
    });
  });
})();
