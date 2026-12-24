/* ==========================================================================
   js/data.js — 〈우슬 USUL〉 v0.4 · 문구 · 사진 · 제품 · 향 노트 · FAQ
   --------------------------------------------------------------------------
   이 파일은 "화면에 보이는 내용"만 담습니다. 디자인은 css/style.css,
   화면을 그리는 규칙은 js/app.js 가 담당합니다.

   ■ 보는 순서
     1) brand     회사 기본 정보 (주소 · 연락처 · 운영 시간)
     2) ui        공통 문구 (메뉴 · 버튼 · 인트로 · 장바구니 등)  ko / en
     3) nav       주메뉴 4개와 그 아래 서브페이지 · 메가 메뉴 사진
     4) scents    향 3종의 노트 (TOP / MIDDLE / BASE)
     5) products  제품 (오 드 퍼퓸 · 핸드 세럼 크림 · 디퓨저 · 세트)
     6) season    시즌라인 · 기획 중인 센서리 목록
     7) gifts     기프트 세트 구성과 포장 안내
     8) quiz      향으로 선물 고르기 4문항(선택지 3개씩)과 결과 규칙
     9) faq       FAQ (배송 · 교환 · 시향 · 포장)
    10) benefits  베네핏 (쿠폰 · 시향지 · 멤버십 · 이벤트)

   ■ 문구를 고칠 때
     { ko:'…', en:'…' } 는 언어 전환(KO/EN) 대상입니다.
     낱개 글자("…")는 언어와 상관없이 그대로 나옵니다.

   ■ 주의
     쉼표(,) · 따옴표(") · 중괄호({ })를 지우면 화면이 통째로 안 나옵니다.
     사진은 assets/img/usul/ 폴더에 있고 경로만 적으면 됩니다.
     가격 · 용량은 기획서 [확인 필요] 항목이라 시안용 예시값입니다.
   ========================================================================== */
window.USUL = {
  brand: {
    ko: '우슬',
    en: 'USUL',
    tagline: { ko: '감각은 연결되고 흐릅니다', en: 'Sensation connects and flows' },
    phone: '02-457-0709',
    email: 'hello@usul.kr',
    address: { ko: '서울특별시 광진구 천호대로 666, #201', en: '666 Cheonho-daero, Gwangjin-gu, Seoul, #201' },
    hours: { ko: '평일 10:00 – 17:00', en: 'Mon–Fri 10:00 – 17:00' },
    since: '2026'
  },

  /* ---------------------------------------------------------------- 공통 문구 */
  ui: {
    ko: {
      'nav.brand': '브랜드', 'nav.collection': '상품', 'nav.gift': '기프트', 'nav.contact': '문의',
      'nav.benefit': '베네핏', 'nav.home': '홈', 'nav.reserve': '시향 예약', 'search.ph': '향, 제품, 페이지 검색...', 'search.empty': '검색 결과가 없습니다.',
      'coupon': '신규 회원 10% 쿠폰 · 시향지 3종 무료 · 5만 원 이상 무료 배송',
      'coupon.link': '베네핏 보기',
      'intro.skip': '건너뛰기',
      'cta.buy': '바로 구매', 'cta.scent': '무료 시향', 'cta.cart': '장바구니 담기',
      'cta.buyNow': '바로 구매하기', 'cta.more': '자세히 보기', 'cta.all': '전체 보기',
      'mega.title': '메뉴', 'mega.close': '닫기',
      'menu.open': '메뉴 열기', 'menu.close': '메뉴 닫기',
      'cart.title': '장바구니', 'cart.empty': '장바구니가 비어 있습니다.',
      'cart.emptySub': '향을 고르고 담아보세요.', 'cart.subtotal': '상품 합계',
      'cart.ship': '배송비', 'cart.free': '무료', 'cart.total': '결제 예정 금액',
      'cart.order': '주문하기', 'cart.note': '',
      'cart.done': '주문이 완료되었습니다', 'cart.doneSub': '주문번호', 'cart.continue': '계속 둘러보기',
      'cart.count': '개', 'cart.remove': '삭제', 'cart.qty': '수량',
      'drop.label': '무료 시향', 'drop.hint': '한 번 누르면 시향 스토어로 이동합니다',
      'ft.shop': 'SHOP', 'ft.brand': 'BRAND', 'ft.help': 'HELP', 'ft.contact': 'CONTACT',
      'ft.note': '포트폴리오용으로 리뉴얼한 웹사이트입니다.',   /* 푸터 안내 문구 */
      'sitemap': '사이트 맵', 'sitemap.title': '페이지 목록', 'sitemap.sub': '00 – 11 · 12페이지',
      'lang': '언어', 'toast.cart': '장바구니에 담았습니다',
      'toast.soon': '준비 중입니다',
      'footer.rights': '© 2026 USUL. ALL RIGHTS RESERVED.',
      'price.note': '',
      'back': '뒤로', 'next': '다음', 'prev': '이전', 'close': '닫기', 'required': '필수',
      'form.consent': '개인정보 수집 · 이용에 동의합니다. (필수)',
      'form.submit': '신청하기', 'form.sending': '보내는 중…',
      'lang.ko': 'KO', 'lang.en': 'EN'
    },
    en: {
      'nav.brand': 'BRAND', 'nav.collection': 'SHOP', 'nav.gift': 'GIFT', 'nav.contact': 'CONTACT',
      'nav.benefit': 'BENEFIT', 'nav.home': 'HOME', 'nav.reserve': 'SCENT BOOKING', 'search.ph': 'Search scents, products, pages...', 'search.empty': 'No matching results.',
      'coupon': '10% WELCOME COUPON · 3 FREE SCENT CARDS · FREE SHIPPING',
      'coupon.link': 'SEE BENEFITS',
      'intro.skip': 'SKIP',
      'cta.buy': 'BUY NOW', 'cta.scent': 'FREE SCENT', 'cta.cart': 'ADD TO BAG',
      'cta.buyNow': 'BUY NOW', 'cta.more': 'VIEW MORE', 'cta.all': 'VIEW ALL',
      'mega.title': 'MENU', 'mega.close': 'CLOSE',
      'menu.open': 'OPEN MENU', 'menu.close': 'CLOSE MENU',
      'cart.title': 'BAG', 'cart.empty': 'Your bag is empty.',
      'cart.emptySub': 'Find a scent and add it to your bag.', 'cart.subtotal': 'SUBTOTAL',
      'cart.ship': 'SHIPPING', 'cart.free': 'FREE', 'cart.total': 'TOTAL',
      'cart.order': 'CHECKOUT', 'cart.note': '',
      'cart.done': 'ORDER COMPLETE', 'cart.doneSub': 'ORDER NO.', 'cart.continue': 'CONTINUE SHOPPING',
      'cart.count': '', 'cart.remove': 'REMOVE', 'cart.qty': 'QTY',
      'drop.label': 'FREE SCENT', 'drop.hint': 'One tap to the scent store',
      'ft.shop': 'SHOP', 'ft.brand': 'BRAND', 'ft.help': 'HELP', 'ft.contact': 'CONTACT',
      'ft.note': 'This website was redesigned for portfolio purposes.',
      'sitemap': 'SITEMAP', 'sitemap.title': 'PAGES', 'sitemap.sub': '00 – 11 · 12 pages',
      'lang': 'LANGUAGE', 'toast.cart': 'Added to bag',
      'toast.soon': 'Coming soon',
      'footer.rights': '© 2026 USUL. ALL RIGHTS RESERVED.',
      'price.note': '',
      'back': 'BACK', 'next': 'NEXT', 'prev': 'PREV', 'close': 'CLOSE', 'required': 'required',
      'form.consent': 'I agree to the collection and use of my personal data. (required)',
      'form.submit': 'SEND', 'form.sending': 'SENDING…',
      'lang.ko': 'KO', 'lang.en': 'EN'
    }
  },

  /* ------------------------------------------------------------- 주메뉴 · 메가 */
  nav: [
    {
      id: 'brand', ko: '브랜드', en: 'BRAND', to: '#/brand',
      items: [
        { no: '01', ko: '브랜드 스토리', en: 'BRAND STORY', to: '#/brand', desc: { ko: '근원 · 디자인 · 테크놀로지', en: 'Origin · Design · Technology' } },
        { no: '02', ko: '시향 스토어', en: 'SCENT STORE', to: '#/store', desc: { ko: '무료 시향지 3종 신청', en: 'Free scent card request' } }
      ],
      /* 12/18 v41: 카드 = 서브 메뉴 항목 1:1 (번호 순서대로). regen:true = 항목과 안 맞아 사진 재생성 필요 → 카드에 '재생성' 표시
         (이전 카드: BRAND STORY · SENSORY LAB(lab_woo) · FREE SCENT CARD(discovery)) */
      cards: [
        { no: '01', en: 'BRAND STORY', ko: '브랜드 스토리', img: 'assets/img/usul/model_tomato_tile.jpg', to: '#/brand' },
        { no: '02', en: 'SCENT STORE', ko: '시향 스토어', img: 'assets/img/usul/st_kit.jpg', to: '#/store' }
      ],
      img: 'assets/img/usul/vine.jpg',
      imgCap: { ko: 'ORIGIN OF USUL', en: 'ORIGIN OF USUL' }
    },
    {
      id: 'collection', ko: '상품', en: 'SHOP', to: '#/signature',
      items: [
        { no: '03', ko: '컬렉션', en: 'COLLECTION', to: '#/signature', desc: { ko: '야생토마토 · 그린페퍼 · 캐롯블로썸', en: 'Wild Tomato · Green Pepper · Carrot Blossom' } },
        { no: '04', ko: '시즌라인', en: 'SEASON LINE', to: '#/season', desc: { ko: '시즌 한정 향과 기획 중인 센서리', en: 'Seasonal editions and the Sensory line in planning' } },
        { no: '05', ko: '센서리 세트', en: 'SENSORY SET', to: '#/hand', desc: { ko: '향수 · 핸드 · 디퓨저 전체 보기', en: 'Perfume · hand · diffuser' } }
      ],
      /* 12/18 v41: 서브 메뉴 03·04·05 와 1:1 (이전: 향수 3종 + HAND & DIFFUSER 카드) */
      cards: [
        { no: '03', en: 'COLLECTION', ko: '컬렉션', img: 'assets/img/usul/grid.jpg', to: '#/signature' },
        { no: '04', en: 'SEASON LINE', ko: '시즌라인', img: 'assets/img/usul/seaseon.png', to: '#/season' },
        { no: '05', en: 'SENSORY SET', ko: '센서리 세트', img: 'assets/img/usul/tomato_set.jpg', to: '#/hand',}
      ],
      img: 'assets/img/usul/grid.jpg',
      imgCap: { ko: 'THE VEGETABLE COLLECTION', en: 'THE VEGETABLE COLLECTION' }
    },
    {
      id: 'gift', ko: '기프트', en: 'GIFT', to: '#/gift-finder',
      items: [
        { no: '07', ko: '향으로 선물 고르기', en: 'GIFT FINDER', to: '#/gift-finder', desc: { ko: '4문항 · 1분', en: '4 questions · 1 minute' } },
        { no: '08', ko: '기프트 세트', en: 'GIFT SETS', to: '#/gift', desc: { ko: '디스커버리 · 핸드 트리오 · 리추얼', en: 'Discovery · Hand Trio · Ritual' } }
      ],
      /* 12/18 v41: 서브 메뉴 07·08 과 1:1 (이전: GIFT SET · 토트백 · 쇼핑백 카드) */
      cards: [
        { no: '07', en: 'GIFT FINDER', ko: '향으로 선물 고르기', img: 'assets/img/usul/gift.png', to: '#/gift-finder' },
        { no: '08', en: 'GIFT SETS', ko: '기프트 세트', img: 'assets/img/usul/gf_q4_set.jpg', to: '#/gift' }
      ],
      img: 'assets/img/usul/trio.jpg',
      imgCap: { ko: 'GIFT, BY SCENT', en: 'GIFT, BY SCENT' }
    },
    {
      id: 'contact', ko: '문의', en: 'CONTACT', to: '#/contact',
      items: [
        { no: '09', ko: '1:1 문의', en: '1:1 CONTACT', to: '#/contact', desc: { ko: '배송 · 포장 · 교환 · 협업', en: 'Shipping · Gifting · Exchange · Partnership' } },
        { no: '10', ko: 'FAQ', en: 'FAQ', to: '#/faq', desc: { ko: '자주 묻는 질문', en: 'Frequently asked' } }
      ],
      /* 12/18 v41: 서브 메뉴 09·10 과 1:1 (이전: 1:1 문의 · FAQ · PARTNERSHIP 카드). 두 사진 모두 항목과 안 맞아 재생성 표시 */
      cards: [
        { no: '09', en: '1:1 CONTACT', ko: '1:1 문의', img: 'assets/img/usul/conact.png', to: '#/contact', },
        { no: '10', en: 'FAQ', ko: '자주 묻는 질문', img: 'assets/img/usul/f&q.png', to: '#/faq', }
      ],
      img: 'assets/img/usul/texture.jpg',
      imgCap: { ko: 'SCIENCE FOR SENSORY RESET', en: 'SCIENCE FOR SENSORY RESET' }
    }
  ],

  /* -------------------------------------------------------------------- 향 3종 */
  scents: {
    tomato: {
      ko: '야생토마토', en: 'WILD TOMATO', short: { ko: '토마토', en: 'TOMATO' },
      line: { ko: '줄기 초록 · 붉은 과육 · 젖은 흙', en: 'Green stem · Ripe flesh · Wet earth' },
      color: '#C8352A',
      notes: {
        top: { ko: '줄기 초록, 찬 이슬', en: 'Green stem, cold dew' },
        middle: { ko: '붉게 익은 과육, 야생 허브', en: 'Ripe flesh, wild herbs' },
        base: { ko: '젖은 흙, 머스크', en: 'Wet earth, musk' }
      },
      img: 'vine.jpg'
    },
    pepper: {
      ko: '그린페퍼', en: 'GREEN PEPPER', short: { ko: '그린페퍼', en: 'PEPPER' },
      line: { ko: '피망 · 허브 · 화이트 플로럴 · 머스크', en: 'Bell pepper · Herb · White floral · Musk' },
      color: '#4E7D32',
      notes: {
        top: { ko: '피망의 청량함, 베르가못', en: 'Crisp bell pepper, bergamot' },
        middle: { ko: '허브, 화이트 플로럴', en: 'Herbs, white floral' },
        base: { ko: '머스크, 시더우드', en: 'Musk, cedarwood' }
      },
      img: 'texture.jpg'
    },
    carrot: {
      ko: '캐롯블로썸', en: 'CARROT BLOSSOM', short: { ko: '캐롯블로썸', en: 'CARROT' },
      line: { ko: '시트러스 · 투명한 플로럴', en: 'Citrus · Transparent floral' },
      color: '#C8352A',
      notes: {
        top: { ko: '시트러스, 당근꽃', en: 'Citrus, carrot blossom' },
        middle: { ko: '투명한 플로럴', en: 'Transparent floral' },
        base: { ko: '소프트 우드, 앰버', en: 'Soft wood, amber' }
      },
      img: 'grid.jpg'
    }
  },

  /* -------------------------------------------------------------------- 제품 */
  products: [
    {
      id: 'wild-tomato', type: 'edp', scent: 'tomato',
      name: { ko: '야생토마토 오 드 퍼퓸', en: 'WILD TOMATO EAU DE PARFUM' },
      short: { ko: '야생토마토', en: 'WILD TOMATO' },
      price: 89000, size: '30 mL',  /* 12/21 05·03 HTML 과 맞춤 */
      img: 'tomato_edp.jpg', hover: 'tomato_edp_b.jpg',
      desc: { ko: '덜 익은 줄기의 초록에서 붉게 익은 과육으로, 마지막에는 젖은 흙이 남습니다. 채소를 향으로 옮긴 첫 번째 향.', en: 'From the green of an unripe stem to ripe flesh, closing on wet earth. The first scent made from a vegetable.' },
      badge: null
    },
    {
      id: 'green-pepper', type: 'edp', scent: 'pepper',
      name: { ko: '그린페퍼 오 드 퍼퓸', en: 'GREEN PEPPER EAU DE PARFUM' },
      short: { ko: '그린페퍼', en: 'GREEN PEPPER' },
      price: 89000, size: '30 mL',  /* 12/21 05·03 HTML 과 맞춤 */
      img: 'pepper_edp.jpg', hover: 'pepper_edp_b.jpg',
      desc: { ko: '피망을 씹었을 때의 청량함에 허브와 화이트 플로럴을 얹고, 머스크로 조용히 닫습니다.', en: 'The crispness of biting into a bell pepper, lifted with herbs and white florals, closed quietly with musk.' },
      badge: null
    },
    {
      id: 'carrot-blossom', type: 'edp', scent: 'carrot',
      name: { ko: '캐롯블로썸 오 드 퍼퓸', en: 'CARROT BLOSSOM EAU DE PARFUM' },
      short: { ko: '캐롯블로썸', en: 'CARROT BLOSSOM' },
      price: 89000, size: '30 mL',  /* 12/21 05·03 HTML 과 맞춤 */
      img: 'carrot_edp.jpg', hover: 'carrot_edp_b.jpg',
      desc: { ko: '당근꽃의 시트러스함과 투명한 플로럴. 세 향 중 가장 밝고 가볍게 흐릅니다.', en: 'Citrus of carrot blossom with a transparent floral heart. The lightest of the three.' },
      badge: null
    },
    {
      id: 'wild-tomato-hand', type: 'hand', scent: 'tomato',
      name: { ko: '야생토마토 퍼퓸 핸드 세럼 크림', en: 'WILD TOMATO PERFUMED HAND SERUM CREAM' },
      short: { ko: '야생토마토 핸드', en: 'WILD TOMATO HAND' },
      price: 28000, size: '25 g',  /* 12/21 05·03 HTML 과 맞춤 */
      img: 'tomato_hand.jpg', hover: 'tomato_hand_b.jpg',
      desc: { ko: '같은 향으로 손끝까지. 끈적임 없이 흡수되는 세럼 타입 크림입니다.', en: 'The same scent, down to your fingertips. A serum-type cream that absorbs without stickiness.' },
      badge: null
    },
    {
      id: 'green-pepper-hand', type: 'hand', scent: 'pepper',
      name: { ko: '그린페퍼 퍼퓸 핸드 세럼 크림', en: 'GREEN PEPPER PERFUMED HAND SERUM CREAM' },
      short: { ko: '그린페퍼 핸드', en: 'GREEN PEPPER HAND' },
      price: 28000, size: '25 g',  /* 12/21 05·03 HTML 과 맞춤 */
      img: 'pepper_hand.jpg', hover: 'pepper_hand_b.jpg',
      desc: { ko: '손을 씻은 뒤에도 남는 초록. 데스크 위에 두고 자주 바르는 제형입니다.', en: 'Green that lasts past washing your hands. Made for the desk drawer.' },
      badge: null
    },
    {
      id: 'carrot-blossom-hand', type: 'hand', scent: 'carrot',
      name: { ko: '캐롯블로썸 퍼퓸 핸드 세럼 크림', en: 'CARROT BLOSSOM PERFUMED HAND SERUM CREAM' },
      short: { ko: '캐롯블로썸 핸드', en: 'CARROT BLOSSOM HAND' },
      price: 28000, size: '25 g',  /* 12/21 05·03 HTML 과 맞춤 */
      img: 'carrot_hand.jpg', hover: 'carrot_hand_b.jpg',
      desc: { ko: '가장 밝은 향의 핸드 크림. 낮에 손끝에서 가볍게 흐릅니다.', en: 'The brightest of the hand creams — a light trail through the day.' },
      badge: null
    },
    {
      id: 'wild-tomato-diffuser', type: 'diffuser', scent: 'tomato',
      name: { ko: '야생토마토 디퓨저', en: 'WILD TOMATO DIFFUSER' },
      short: { ko: '야생토마토 디퓨저', en: 'WILD TOMATO DIFFUSER' },
      price: 68000, size: '200 mL',  /* 12/21 05·03 HTML 과 맞춤(이전 78,000) */
      img: 'tomato_diffuser.jpg', hover: 'tomato_diffuser_b.jpg',
      desc: { ko: '공간에 향을 두는 방법. 리드 디퓨저로 준비하고 있습니다.', en: 'Scent for a room. A reed diffuser, in preparation.' },
      badge: { ko: '출시 예정', en: 'COMING SOON' }
    },
    {
      id: 'green-pepper-diffuser', type: 'diffuser', scent: 'pepper',
      name: { ko: '그린페퍼 디퓨저', en: 'GREEN PEPPER DIFFUSER' },
      short: { ko: '그린페퍼 디퓨저', en: 'GREEN PEPPER DIFFUSER' },
      price: 68000, size: '200 mL',  /* 12/21 05·03 HTML 과 맞춤(이전 78,000) */
      img: 'pepper_diffuser.jpg', hover: 'pepper_diffuser_b.jpg',
      desc: { ko: '공간에 향을 두는 방법. 리드 디퓨저로 준비하고 있습니다.', en: 'Scent for a room. A reed diffuser, in preparation.' },
      badge: { ko: '출시 예정', en: 'COMING SOON' }
    },
    {
      id: 'carrot-blossom-diffuser', type: 'diffuser', scent: 'carrot',
      name: { ko: '캐롯블로썸 디퓨저', en: 'CARROT BLOSSOM DIFFUSER' },
      short: { ko: '캐롯블로썸 디퓨저', en: 'CARROT BLOSSOM DIFFUSER' },
      price: 68000, size: '200 mL',  /* 12/21 05·03 HTML 과 맞춤(이전 78,000) */
      img: 'carrot_diffuser.jpg', hover: 'carrot_diffuser_b.jpg',
      desc: { ko: '공간에 향을 두는 방법. 리드 디퓨저로 준비하고 있습니다.', en: 'Scent for a room. A reed diffuser, in preparation.' },
      badge: { ko: '출시 예정', en: 'COMING SOON' }
    },
    {
      id: 'discovery-set', type: 'set', scent: 'all',
      name: { ko: '디스커버리 세트', en: 'DISCOVERY SET' },
      short: { ko: '디스커버리 세트', en: 'DISCOVERY SET' },
      price: 62000, size: '10 mL × 3',
      img: 'discovery.jpg', hover: 'discovery_b.jpg',
      items: { ko: '야생토마토 · 그린페퍼 · 캐롯블로썸 10 mL', en: 'Wild Tomato · Green Pepper · Carrot Blossom, 10 mL each' },
      desc: { ko: '세 향을 나란히 맡아보고 하나를 고르는 세트. 처음 USUL을 만나는 사람에게.', en: 'Try all three side by side and choose one. For a first meeting with USUL.' },
      badge: null
    },
    {
      id: 'hand-trio', type: 'set', scent: 'all',
      name: { ko: '핸드 트리오', en: 'HAND TRIO' },
      short: { ko: '핸드 트리오', en: 'HAND TRIO' },
      price: 84000, size: '25 g × 3',
      img: 'trio_b.jpg', hover: 'trio.jpg',
      items: { ko: '핸드 세럼 크림 3종 25 g', en: 'Hand serum cream, three scents, 25 g each' },
      desc: { ko: '세 향의 핸드 케어를 한 번에. 같은 향의 퍼퓸과 레이어링하기 좋습니다.', en: 'All three hand care scents at once. Layers well with the matching perfume.' },
      badge: null
    },
    {
      id: 'ritual-set', type: 'set', scent: 'tomato',
      name: { ko: '리추얼 세트', en: 'RITUAL SET' },
      short: { ko: '리추얼 세트', en: 'RITUAL SET' },
      price: 117000, size: '30 mL + 25 g',
      img: 'tomato_set.jpg', hover: 'tomato_set_b.jpg',
      items: { ko: '오 드 퍼퓸 30 mL + 핸드 세럼 크림 25 g', en: 'Eau de parfum 30 mL + hand serum cream 25 g' },
      desc: { ko: '향수와 핸드 크림을 같은 향으로. 가장 완성된 형태의 리추얼.', en: 'Perfume and hand cream in one scent — the ritual, complete.' },
      badge: null
    },
    /* 기프트 라인: 쇼핑백 (usul.kr 쇼핑백 카테고리의 상품명·가격 그대로). 사진은 자리용 합성 이미지 */
    {
      id: 'shopping-bag-s', type: 'bag', scent: 'all',
      name: { ko: '우슬 쇼핑백 (S)', en: 'USUL SHOPPING BAG (S)' },
      short: { ko: '쇼핑백 (S)', en: 'SHOPPING BAG (S)' },
      price: 2000, size: 'S',
      img: 'shopping_bag_s.jpg', hover: null,
      desc: { ko: '단품 · 핸드 크림 선물에 맞는 작은 쇼핑백.', en: 'A small bag for a single item or hand cream.' },
      badge: null
    },
    {
      id: 'shopping-bag-l', type: 'bag', scent: 'all',
      name: { ko: '우슬 쇼핑백 (L)', en: 'USUL SHOPPING BAG (L)' },
      short: { ko: '쇼핑백 (L)', en: 'SHOPPING BAG (L)' },
      price: 3000, size: 'L',
      img: 'shopping_bag_l.jpg', hover: null,
      desc: { ko: '세트나 여러 제품을 함께 담는 큰 쇼핑백.', en: 'A larger bag for sets or several items together.' },
      badge: null
    }
  ],

  /* ------------------------------------------------------------------ 시즌라인 */
  season: {
    current: {
      no: { ko: 'SEASON 01', en: 'SEASON 01' },
      name: { ko: 'PALE BLOOM', en: 'PALE BLOOM' },
      status: { ko: '준비 중', en: 'IN PREPARATION' },
      note: { ko: '조용히 피어, 은은하게 오래 머뭅니다. 2027년 봄에 공개합니다.', en: 'A quiet bloom, lingering softly. Unveiled in spring 2027.' }
    },
    /* 센서리: 2026년 9월 론칭 브랜드라 지난 시즌 없음 → 앞으로 기획 중인 향 (가칭, 바뀔 수 있음) */
    sensory: [
      { when: { ko: '2027 여름', en: '2027 SUMMER' }, name: { ko: 'BIRD IN GREEN', en: 'BIRD IN GREEN' }, line: { ko: '버드나무 · 녹차 · 부드러운 머스크', en: 'Willow · green tea · soft musk' }, state: { ko: '기획 중', en: 'PLANNED' } },
      { when: { ko: '2027 가을', en: '2027 AUTUMN' }, name: { ko: 'AMBER TEA', en: 'AMBER TEA' }, line: { ko: '얼그레이 · 베르가못 껍질 · 시더우드', en: 'Earl grey · bergamot peel · cedarwood' }, state: { ko: '기획 중', en: 'PLANNED' } },
      { when: { ko: '2027 겨울', en: '2027 WINTER' }, name: { ko: 'ROOT AT TWILIGHT', en: 'ROOT AT TWILIGHT' }, line: { ko: '우베 · 아이리스 · 샌들우드', en: 'Ube · iris · sandalwood' }, state: { ko: '기획 중', en: 'PLANNED' } }
    ]
  },

  /* ------------------------------------------------------------------- 기프트 */
  gifts: {
    sets: ['discovery-set', 'hand-trio', 'ritual-set'],
    pack: [
      { icon: 'box', title: { ko: '기본 포장', en: 'STANDARD PACKAGING' }, text: { ko: '모든 주문은 USUL 패턴 박스에 담아 보냅니다. 추가 비용이 없습니다.', en: 'Every order ships in a USUL pattern box. No extra cost.' } },
      { icon: 'card', title: { ko: '메시지 카드', en: 'MESSAGE CARD' }, text: { ko: '주문 시 남긴 문장을 손으로 옮겨 적어 넣습니다. 30자 이내.', en: 'Your message, written by hand on a card. Up to 30 characters.' } },
      { icon: 'ribbon', title: { ko: '리본 · 각인', en: 'RIBBON · ENGRAVING' }, text: { ko: '리본 색과 병 각인은 1:1 문의로 요청해 주세요.', en: 'Request ribbon colour and bottle engraving via 1:1 contact.' } }
    ]
  },

  /* --------------------------------------------------------- 향으로 선물 고르기 */
  quiz: [   /* 2026-12-16 회의록 반영: 4문항 · 문항마다 선택지 3개 */
    {
      key: 'who',
      q: { ko: '누구에게 선물하나요?', en: 'Who is the gift for?' },
      opts: [
        { v: 'lover', label: { ko: '연인 · 배우자', en: 'Partner' }, sub: { ko: '가까운 사이', en: 'Close to you' } },
        { v: 'friend', label: { ko: '친구 · 동료', en: 'Friend · Colleague' }, sub: { ko: '부담 없는 선물', en: 'Light and easy' } },
        { v: 'family', label: { ko: '가족 · 나에게', en: 'Family · Myself' }, sub: { ko: '매일 곁에 두는 사람', en: 'Someone close every day' } }
      ]
    },
    {
      key: 'moment',
      q: { ko: '어떤 순간에 쓰면 좋을까요?', en: 'For what moment?' },
      opts: [
        { v: 'daily', label: { ko: '출근 · 데일리', en: 'Daily · Work' }, sub: { ko: '가볍게, 매일', en: 'Light, every day' } },
        { v: 'rest', label: { ko: '주말 · 휴식', en: 'Weekend · Rest' }, sub: { ko: '천천히, 조용히', en: 'Slowly, quietly' } },
        { v: 'special', label: { ko: '특별한 날', en: 'A special day' }, sub: { ko: '기억에 남게', en: 'To remember' } }
      ]
    },
    {
      key: 'taste',
      q: { ko: '어떤 느낌을 좋아하나요?', en: 'Which feeling appeals?' },
      opts: [
        { v: 'fruit', label: { ko: '싱그러운 과즙', en: 'Fresh · Juicy' }, sub: { ko: '야생토마토', en: 'Wild Tomato' } },
        { v: 'green', label: { ko: '청량한 초록', en: 'Cool · Green' }, sub: { ko: '그린페퍼', en: 'Green Pepper' } },
        { v: 'flower', label: { ko: '포근한 꽃', en: 'Soft · Floral' }, sub: { ko: '캐롯블로썸', en: 'Carrot Blossom' } }
      ]
    },
    {
      key: 'size',
      q: { ko: '선물은 어느 정도로 준비할까요?', en: 'How big a gift?' },
      opts: [
        { v: 'light', label: { ko: '가볍게', en: 'Light' }, sub: { ko: '세 향을 조금씩 · 디스커버리 세트', en: 'A little of all three · Discovery Set' } },
        { v: 'hand', label: { ko: '매일 쓰는 것으로', en: 'Everyday' }, sub: { ko: '핸드 크림 세 가지 · 핸드 트리오', en: 'Three hand creams · Hand Trio' } },
        { v: 'full', label: { ko: '제대로', en: 'Full ritual' }, sub: { ko: '향수 + 핸드 크림 · 리추얼 세트', en: 'Perfume + hand cream · Ritual Set' } }
      ]
    }
  ],

  /* --------------------------------------------------------------------- FAQ */
  faq: [
    {
      cat: { ko: '배송', en: 'SHIPPING' },
      items: [
        { q: { ko: '배송은 얼마나 걸리나요?', en: 'How long does delivery take?' }, a: { ko: '평일 오후 2시 이전 결제 건은 당일 출고되며, 출고 후 1–2일 안에 받아보실 수 있습니다. 도서산간은 하루 더 걸릴 수 있습니다.', en: 'Orders placed before 2pm on weekdays ship the same day and arrive in 1–2 days. Islands may take one more day.' } },
        { q: { ko: '배송비가 있나요?', en: 'Is there a shipping fee?' }, a: { ko: '5만 원 이상 구매 시 무료 배송(미만 3,000원)이며, 무료 시향지 3종은 배송비 없이 무료로 발송됩니다.', en: 'Orders over 50,000 KRW ship free (3,000 KRW under 50,000 KRW). Free scent cards ship at no charge.' } },
        { q: { ko: '주문한 향을 바꿀 수 있나요?', en: 'Can I change the scent I ordered?' }, a: { ko: '출고 전이라면 1:1 문의로 알려주세요. 출고 후에는 교환 절차를 따릅니다.', en: 'If it has not shipped, tell us via 1:1 contact. After shipping, the exchange process applies.' } }
      ]
    },
    {
      cat: { ko: '교환 · 환불', en: 'EXCHANGE' },
      items: [
        { q: { ko: '교환 · 환불은 어떻게 하나요?', en: 'How do I exchange or return?' }, a: { ko: '받은 날부터 7일 안에 1:1 문의로 접수해 주세요. 개봉하지 않은 제품에 한해 교환 · 환불이 가능합니다.', en: 'Contact us within 7 days of delivery. Unopened products can be exchanged or refunded.' } },
        { q: { ko: '시향지도 교환되나요?', en: 'Can scent cards be exchanged?' }, a: { ko: '시향지는 무료로 보내드리는 체험용이라 교환 대상이 아닙니다. 파손된 경우 다시 보내드립니다.', en: 'Scent cards are a free trial item and not exchangeable. Damaged cards are re-sent.' } }
      ]
    },
    {
      cat: { ko: '시향', en: 'SCENT' },
      items: [
        { q: { ko: '무료 시향지는 무엇인가요?', en: 'What is a free scent card?' }, a: { ko: '야생토마토 · 그린페퍼 · 캐롯블로썸 세 향을 종이에 적셔 보내드리는 시향지입니다. 02 시향 스토어에서 배송비 없이 무료로 신청할 수 있고, 선착순 3,000명 · 1인 1회로 운영합니다.', en: 'Paper cards scented with all three fragrances. Request them free of charge, shipping included, at 02 Scent Store — first 3,000 people, one per person.' } },
        { q: { ko: '매장에서 직접 맡아볼 수 있나요?', en: 'Can I smell them in store?' }, a: { ko: '네. 서울 광진구 쇼룸에서 평일 10:00–17:00 사이에 시향할 수 있습니다. 예약 없이 방문하셔도 됩니다.', en: 'Yes. Our Seoul showroom is open weekdays 10:00–17:00, no reservation needed.' } },
        { q: { ko: '향은 얼마나 지속되나요?', en: 'How long does the scent last?' }, a: { ko: '오 드 퍼퓸은 피부에서 4–6시간 정도, 핸드 세럼 크림은 2–3시간 정도 은은하게 남습니다. 개인차가 있습니다.', en: 'The eau de parfum lasts about 4–6 hours on skin; the hand cream 2–3 hours. It varies by person.' } }
      ]
    },
    {
      cat: { ko: '포장', en: 'GIFTING' },
      items: [
        { q: { ko: '선물 포장이 되나요?', en: 'Do you gift wrap?' }, a: { ko: '모든 주문이 USUL 패턴 박스에 담겨 오며, 메시지 카드와 리본을 무료로 추가할 수 있습니다.', en: 'Every order comes in a USUL pattern box, with a free message card and ribbon on request.' } },
        { q: { ko: '메시지 카드는 어떻게 남기나요?', en: 'How do I leave a message?' }, a: { ko: '주문 단계의 요청 사항에 30자 이내로 적어주시면 손으로 옮겨 적어 넣습니다.', en: 'Add up to 30 characters in the order notes and we will hand-write it on the card.' } }
      ]
    }
  ],

  /* ------------------------------------------------------------------ 베네핏 */
  benefits: [
    { k: 'coupon', num: '10%', title: { ko: '신규 회원 쿠폰', en: 'WELCOME COUPON' }, text: { ko: '첫 구매에 바로 쓸 수 있는 10% 쿠폰. 가입 즉시 발급됩니다.', en: '10% off your first order, issued at sign-up.' } },
    { k: 'scent', num: '3', title: { ko: '무료 시향지 3종', en: '3 FREE SCENT CARDS' }, text: { ko: '세 향을 종이에 적셔 보내드립니다. 선착순 3,000명 · 배송비 무료 · 1인 1회.', en: 'All three scents on paper. First 3,000 people · free shipping · one per person.' } },
    { k: 'ship', num: '5만+', title: { ko: '5만 원 이상 무료 배송', en: 'FREE SHIPPING 50,000+' }, text: { ko: '5만 원 이상 구매 시 모든 주문의 배송비가 무료입니다. (미만 3,000원)', en: 'Free shipping on orders over 50,000 KRW (3,000 KRW otherwise).' } },
    { k: 'ritual', num: '2', title: { ko: '리추얼 멤버십 · 이벤트', en: 'RITUAL MEMBERSHIP · EVENTS' }, text: { ko: '구매할 때마다 향 노트와 리추얼 카드를 보내고, 시즌 이벤트를 가장 먼저 알려드립니다.', en: 'Scent notes and a ritual card with every order — and first word on seasonal events.' } }
  ],

  /* ---------------------------------------------------------- 브랜드 스토리 글 */
  brandStory: {
    origin: {
      ko: [
        'USUL은 근원과 기원, 그리고 비와 이슬을 뜻합니다.',
        '비가 메마른 땅을 깨우고, 이슬이 작은 생명을 반짝이게 하듯 — 생각에서 몸으로 이어지는 감각의 시작점을 이야기합니다.'
      ],
      en: [
        'USUL means origin and beginning — and the rain and dew that come with them.',
        'As rain wakes dry soil and dew makes small life glisten, USUL speaks of the point where sensation begins, before thought.'
      ]
    },
    design: {
      ko: '향을 담는 용기를 넘어, 감각을 담는 오브제를 만듭니다. 이슬을 닮은 캡, 유기적으로 흐르는 곡선, 충분한 여백, 손에 쥔 무게와 빛을 통과하는 투명함.',
      en: 'Beyond a vessel for scent, we make objects for sensation: a cap like a drop of dew, curves that flow, generous space, the weight in the hand and light through glass.'
    },
    science: [
      {
        key: 'hydrosol',
        title: 'Hydrosol Hybrid Base™',
        sub: { ko: '식물성 하이드로졸 + 천연 발효주정', en: 'Plant hydrosol + naturally fermented alcohol' },
        body: { ko: '증류한 식물성 하이드로졸에 천연 발효주정을 결합한 독자 베이스입니다. 알코올이 먼저 튀지 않고, 향이 피부에 천천히 내려앉습니다.', en: 'A base that combines distilled plant hydrosol with naturally fermented alcohol. The alcohol does not spike; the scent settles slowly on skin.' }
      },
      {
        key: 'far',
        title: 'Far Infrared Energy Perfume™',
        sub: { ko: '향과 몸의 감각을 잇는 특허 기술', en: 'Patented link between scent and body' },
        body: { ko: '원적외선 에너지를 활용해 향이 피부에 머무는 방식을 연구한 특허 기술입니다. 화려한 효과 대신, 오래 남는 조용한 기반을 만듭니다.', en: 'A patented approach using far-infrared energy to study how scent stays on skin. Not an effect, but a quiet foundation that lasts.' }
      }
    ]
  }
};
