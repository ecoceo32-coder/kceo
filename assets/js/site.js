/* K-컬처 최고경영자 과정 — 인터랙션 */
(function () {
  "use strict";

  /* ---------- header ---------- */
  var header = document.getElementById("siteHeader");
  var mobileCta = document.querySelector(".mobile-cta");
  function onScroll() {
    var y = window.scrollY;
    if (header) {
      if (y > 24) header.classList.add("is-stuck");
      else header.classList.remove("is-stuck");
    }
    if (mobileCta) {
      if (y > 680) mobileCta.classList.add("is-on");
      else mobileCta.classList.remove("is-on");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById("navToggle");
  var mobileNav = document.getElementById("mobileNav");
  function closeNav() {
    document.body.classList.remove("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  if (mobileNav) {
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  /* ---------- curriculum accordion ---------- */
  var heads = document.querySelectorAll(".stage__head");
  Array.prototype.forEach.call(heads, function (head) {
    head.addEventListener("click", function () {
      var body = document.getElementById(head.getAttribute("aria-controls"));
      var open = head.getAttribute("aria-expanded") === "true";
      // 아코디언: 하나만 열림
      Array.prototype.forEach.call(heads, function (h) {
        h.setAttribute("aria-expanded", "false");
        var b = document.getElementById(h.getAttribute("aria-controls"));
        if (b) b.classList.remove("is-open");
      });
      if (!open) {
        head.setAttribute("aria-expanded", "true");
        if (body) body.classList.add("is-open");
      }
    });
  });

  /* ---------- faculty data ---------- */
  var FAC = {
    p1: {
      no: "1회 · 2027. 3. 18(목)",
      name: "개막 특강",
      mono: "개막",
      title: "문화체육관광부 장관 또는 국회 문화체육관광위원회 위원 (섭외 중)",
      topic: "입학식 및 오리엔테이션 — 개막 특강",
      bio: [
        "제1기의 문을 여는 특강은 K-컬처 정책과 산업의 접점에서 이야기를 나눌 연사를 섭외하고 있습니다. 문화체육관광부 장관 또는 국회 문화체육관광위원회 위원 가운데 확정되는 분으로 진행합니다."
      ],
      points: [
        "정책과 산업 사이에서 K-컬처를 보는 시각",
        "콘텐츠 산업 육성과 지원의 방향",
        "14주 과정의 목표와 원우 네트워크 안내"
      ],
      meta: "연사와 직함은 섭외가 확정되는 대로 이 페이지에서 공개합니다."
    },
    f2: {
      no: "2회 · 2027. 3. 25(목)",
      name: "김난도",
      img: "assets/img/faculty/kim-nando.jpg",
      title: "서울대학교 소비자학과 교수",
      topic: "트렌드 코리아로 읽는 K-컬처의 미래",
      bio: [
        "서울대학교 소비자학과 교수로, 2009년부터 매년 『트렌드 코리아』 시리즈를 이끌어 온 대표 저자입니다. 소비자의 행동 변화를 사회 구조와 연결해 읽는 방식으로 기업과 공공기관의 전략 수립에 자문해 왔습니다.",
        "강연에서는 한 해의 소비 트렌드를 K-컬처 수요의 관점에서 다시 읽고, 콘텐츠가 어떤 산업으로 번지는지 경영자의 언어로 정리합니다."
      ],
      points: [
        "2027년 소비 트렌드와 K-컬처 수요의 구조",
        "콘텐츠 소비가 뷰티·푸드·관광으로 번지는 경로",
        "우리 사업의 다음 고객을 읽는 방법"
      ],
      meta: "『트렌드 코리아』 시리즈 대표 저자."
    },
    f3: {
      no: "3회 · 2027. 4. 1(목)",
      name: "박진영",
      img: "assets/img/faculty/park-jinyoung.jpg",
      title: "JYP엔터테인먼트 창립자·CCO",
      topic: "K-POP 크리에이티브와 아티스트 브랜딩",
      bio: [
        "1994년 가수로 데뷔한 뒤 1997년 JYP엔터테인먼트를 세웠습니다. 작곡가와 프로듀서로 활동하며 god, 비, 원더걸스, 2PM, TWICE, Stray Kids 등 세대를 잇는 팀을 만들었고, 지금은 창립자 겸 CCO(최고창의책임자)로 크리에이티브의 방향을 잡고 있습니다.",
        "강연에서는 아티스트를 브랜드로 만드는 과정과, 팬덤이 형성되고 유지되는 구조를 K-POP 현장의 사례에서 풀어냅니다."
      ],
      points: [
        "아티스트 브랜딩과 크리에이티브의 역할",
        "팬덤이 만들어지고 확장되는 방식",
        "제작 시스템과 기획의 힘"
      ],
      meta: "JYP엔터테인먼트 창립자 겸 CCO."
    },
    f4: {
      no: "4회 · 2027. 4. 8(목)",
      name: "장항준",
      img: "assets/img/faculty/jang-hangjun.jpg",
      title: "영화감독",
      topic: "흥행하는 이야기는 어떻게 만들어지는가",
      bio: [
        "영화 「라이터를 켜라」로 장편 연출을 시작해 「이상한 나라의 수학자」 등을 연출한 감독이자 시나리오 작가입니다. 방송과 강연에서 이야기가 만들어지는 과정을 대중의 언어로 풀어 왔습니다.",
        "강연에서는 관객이 반응하는 이야기의 구조를 제작자의 시선에서 짚고, 기업과 브랜드가 이야기를 다루는 방식에 옮겨 봅니다."
      ],
      points: [
        "이야기의 구조와 캐릭터가 서는 순간",
        "흥행하는 시나리오의 조건",
        "제작 현장에서 내리는 판단"
      ],
      meta: "영화 「라이터를 켜라」, 「이상한 나라의 수학자」 연출."
    },
    f5: {
      no: "5회 · 2027. 4. 15(목)",
      name: "한재림",
      img: "assets/img/faculty/han-jaerim.jpg",
      title: "영화 ‘관상’ 감독",
      topic: "‘관상’에서 OTT까지, 한국 영화·시리즈의 힘",
      bio: [
        "「연애의 목적」, 「우아한 세계」, 「관상」, 「더 킹」, 「비상선언」을 연출했습니다. 「관상」은 900만 관객을 넘어서며 한국 사극 흥행의 기준이 되었고, 이후 한국 영화와 시리즈는 OTT를 통해 세계 시장으로 나아갔습니다.",
        "강연에서는 기획에서 개봉까지 이어지는 판단과, 한국 콘텐츠가 해외에서 통하게 된 이유를 연출가의 시선으로 이야기합니다."
      ],
      points: [
        "사극에서 OTT까지, 콘텐츠가 넘어간 경로",
        "기획과 연출, 흥행의 관계",
        "한국 영화·시리즈의 세계 시장 진입"
      ],
      meta: "「관상」, 「더 킹」, 「비상선언」 등 연출."
    },
    f6: {
      no: "6회 · 2027. 4. 22(목)",
      name: "김준구",
      img: "assets/img/faculty/kim-jungu.jpg",
      title: "웹툰엔터테인먼트 CEO · 네이버웹툰 창업자",
      topic: "K-웹툰과 IP 비즈니스의 확장",
      bio: [
        "2004년 네이버에 개발자로 입사해 웹툰 서비스를 맡았고, 2017년 네이버웹툰 대표를 거쳐 2020년 미국 법인 웹툰엔터테인먼트를 세워 창업자 겸 CEO를 지냈습니다. 2024년 웹툰엔터테인먼트의 나스닥 상장을 이끌었고, 지금은 이사회 의장으로 회사의 장기 성장을 맡고 있습니다.",
        "강연에서는 웹툰이 영상·게임·굿즈로 확장되는 IP 사업의 구조와, 창작자와 플랫폼이 함께 성장하는 생태계를 이야기합니다."
      ],
      points: [
        "웹툰 IP가 영상·게임으로 확장되는 구조",
        "창작자 생태계와 수익 배분",
        "글로벌 플랫폼을 만드는 전략"
      ],
      meta: "2024년 웹툰엔터테인먼트 나스닥 상장. 2026년 10월부터 이사회 의장 겸 CEO."
    },
    f7: {
      no: "7회 · 2027. 4. 29(목)",
      name: "천주혁",
      img: "assets/img/faculty/chun-juhyuk.jpg",
      title: "구다이글로벌(조선미녀) 대표",
      topic: "조선미녀, 한국 전통으로 세계 뷰티 시장을 열다",
      bio: [
        "2016년 화장품 해외 유통사 구다이글로벌을 세웠고, 2019년 거래처였던 브랜드 조선미녀를 인수해 ‘모던 한방 화장품’으로 다시 세웠습니다. 조선미녀는 미국과 유럽에서 먼저 알려지며 2023년 매출 1,400억 원을 기록했습니다.",
        "이후 여러 K-뷰티 브랜드를 잇달아 인수하며 브랜드 포트폴리오를 만드는 회사로 성장했습니다. 강연에서는 전통을 세계 시장의 상품으로 바꾼 과정과 해외 유통의 감각을 나눕니다."
      ],
      points: [
        "브랜드 리포지셔닝: 한방을 모던하게",
        "K-뷰티의 해외 시장 진입과 유통",
        "인수로 만드는 브랜드 포트폴리오"
      ],
      meta: "조선미녀를 인수해 2023년 매출 1,400억 원 규모로 성장시켰습니다."
    },
    f8: {
      no: "8회 · 2027. 5. 6(목)",
      name: "김정수",
      img: "assets/img/faculty/kim-jungsoo.jpg",
      title: "삼양식품 부회장 · 삼양라운드스퀘어 대표이사",
      topic: "K-푸드 세계화: 불닭은 어떻게 글로벌 브랜드가 되었나",
      bio: [
        "1998년 삼양식품에 입사해 영업본부장, 부사장, 총괄 사장을 거쳐 부회장을 맡고 있습니다. 2012년 출시한 ‘불닭볶음면’을 기획한 인물로, 매운맛을 세계 시장의 언어로 바꾼 K-푸드 수출의 주역입니다.",
        "강연에서는 히트 제품이 만들어지는 과정과, 처음부터 해외를 겨눈 제품 설계, 그리고 현지화와 유통의 실제를 이야기합니다."
      ],
      points: [
        "불닭볶음면은 어떻게 기획되었나",
        "해외를 먼저 겨눈 제품 설계",
        "K-푸드의 글로벌 유통과 현지화"
      ],
      meta: "‘불닭볶음면’을 기획한 삼양식품 부회장."
    },
    f9: {
      no: "9회 · 2027. 5. 20(목)",
      name: "권오중",
      img: "assets/img/faculty/kwon-ohjoong.jpg",
      title: "배우",
      topic: "배우의 시선으로 본 K-드라마 현장",
      bio: [
        "드라마와 영화, 예능을 오가며 활동해 온 배우입니다. 작품마다 캐릭터를 세우고 시나리오를 읽는 일을 현장에서 해 왔습니다.",
        "강연에서는 배우가 대본과 인물을 이해하는 방식, 제작 현장에서 의사결정이 오가는 과정을 안쪽에서 이야기합니다. K-드라마가 만들어지는 시간을 경영의 언어로 옮겨 봅니다."
      ],
      points: [
        "배우가 시나리오와 캐릭터를 읽는 방식",
        "제작 현장의 의사결정 구조",
        "K-드라마 제작 환경의 변화"
      ],
      meta: "드라마·영화·예능에서 활동하는 배우."
    },
    f10: {
      no: "10회 · 2027. 5. 27(목)",
      name: "정현경",
      img: "assets/img/faculty/jung-hyunkyung.jpg",
      title: "뮤직카우 대표",
      topic: "음악 저작권 투자와 K-콘텐츠 IP 금융",
      bio: [
        "1999년 온라인 교육기업 중앙ICS를 창업했고, 대중가요 작사가로도 활동하며 음악 저작권이 만들어 내는 수익 구조를 직접 확인했습니다. 2016년 뮤직카우를 세워 세계 최초로 음악 저작권 조각투자 플랫폼을 만들고 대표를 맡고 있습니다.",
        "강연에서는 저작권이 자산이 되는 과정과, IP를 금융 상품으로 다루는 구조와 위험을 이야기합니다."
      ],
      points: [
        "음악 저작권은 어떻게 자산이 되는가",
        "IP 금융의 구조와 수익 배분",
        "창작자와 투자자가 함께 가는 생태계"
      ],
      meta: "세계 최초 음악 저작권 투자 플랫폼 뮤직카우 창업자."
    },
    f11: {
      no: "11회 · 2027. 6. 3(목)",
      name: "차인표",
      img: "assets/img/faculty/cha-inpyo.jpg",
      title: "배우·작가",
      topic: "배우에서 작가로, 나눔과 이야기의 힘",
      bio: [
        "드라마 「사랑이 뭐길래」로 대중에게 이름을 알린 배우로, 이후 드라마와 영화에서 활동하며 저서를 통해 나눔과 삶의 이야기를 전해 왔습니다.",
        "강연에서는 배우에서 작가로 활동의 폭을 넓힌 경험과, 오래 사람에게 닿는 이야기가 무엇인지 이야기합니다."
      ],
      points: [
        "배우에서 작가로: 표현의 확장",
        "나눔이 브랜드가 되는 방식",
        "오래 사랑받는 이야기의 조건"
      ],
      meta: "배우이자 저자로 활동하고 있습니다."
    },
    f13: {
      no: "13회 · 2027. 6. 17(목)",
      name: "이재경",
      img: "assets/img/faculty/lee-jaekyung.jpg",
      title: "건국대학교 법학전문대학원·상허교양대학 교수 · 한국엔터테인먼트법학회 제8대 회장",
      topic: "K-콘텐츠 IP·저작권과 엔터테인먼트 법률 실무",
      bio: [
        "건국대학교 법학전문대학원·상허교양대학 교수이자 변호사(사법연수원 25기)입니다. 서울대학교 법과대학에서 학사·석사·박사 학위를 받고 미국 컬럼비아 로스쿨과 영국 런던 시티대학교에서 수학했습니다. 법무법인 광장·율촌 변호사를 거쳐 지금은 건국대에서 엔터테인먼트법과 문화콘텐츠 법률을 가르치고 연구합니다.",
        "2024년부터 2026년까지 사단법인 한국엔터테인먼트법학회 제8대 회장을 지냈습니다. 무신사 지식재산권보호위원회 위원, 한국콘텐츠진흥원 콘텐츠분쟁조정위원회 위원, 대한상사중재원 중재인(패션산업분쟁자문위원회 위원장), TBS 시청자위원회 위원장, 국립현대미술관 운영위원, 대한민국엔터테인먼트협회 법률자문위원 등으로 활동하며 K-팝 매니지먼트 계약, 저작권·실연권, 패션·미술 등 문화콘텐츠 전반의 법률 실무와 분쟁 해결을 다뤄 왔습니다.",
        "강연에서는 K-콘텐츠 계약에서 반드시 확인해야 할 조항과 권리 구조, 음원·안무·AI 활용을 둘러싼 최근 쟁점, 그리고 실제 분쟁 사례에서 읽는 IP 사업의 기회와 위험을 경영자의 언어로 정리합니다."
      ],
      points: [
        "K-팝·드라마 계약에서 반드시 확인할 조항 — 전속·매니지먼트, 출연, 저작권 귀속",
        "음원·안무·AI 활용을 둘러싼 저작권과 실연권의 경계",
        "분쟁 사례로 보는 IP 2차 사업의 기회와 위험 관리"
      ],
      meta: "서울대 법학 학사·석사·박사 · 사법연수원 25기 · 한국엔터테인먼트법학회 제8대 회장 · 전) 법무법인 광장·율촌 · 대한민국엔터테인먼트협회 법률자문위원."
    },
    i1: {
      no: "초청 예정 · 강연 일정 협의 중",
      name: "박창우",
      img: "assets/img/faculty/park-changwoo.jpg",
      title: "(주)순이엔티 대표",
      topic: "글로벌 숏폼과 크리에이터 IP — 조회수 1위 크리에이터를 만드는 구조 (가제)",
      bio: [
        "2016년 설립한 크리에이터 이코노미 기업 (주)순이엔티의 대표입니다. 공연 기획자 출신으로, 2017년 틱톡이 국내에 들어오면서 숏폼 시장에 뛰어들어 국내 첫 틱톡 공식 MCN 파트너·미디어렙사로 자리 잡았습니다.",
        "2025년 11월에는 유튜브 구독자 1억 2,500만 명을 보유한 글로벌 크리에이터 '김프로'와 전속 계약을 체결하며 크리에이터 매니지먼트를 넘어 글로벌 IP 사업을 본격화했습니다. 숏폼 콘텐츠 기획·제작, 음원 퍼블리싱, 캐릭터 IP, 커머스(순샵) 등으로 사업 영역을 넓히고 있습니다.",
        "초청이 확정되면 숏폼 콘텐츠가 IP로 확장되는 과정과 글로벌 크리에이터 산업의 구조를 K-컬처 경영의 관점에서 들려드릴 예정입니다."
      ],
      points: [
        "숏폼 시장의 시작과 글로벌 조회수 1위 크리에이터의 탄생",
        "크리에이터 매니지먼트에서 IP·커머스·글로벌 사업으로 확장하는 방법",
        "언어와 국경을 넘어 전 연령에 닿는 콘텐츠 설계"
      ],
      meta: "초청 예정 연사입니다. 최종 확정 시 회차·일정과 강연 주제를 이 페이지에서 안내합니다."
    },
    i2: {
      no: "초청 예정 · 강연 일정 협의 중",
      name: "김민석",
      img: "assets/img/faculty/kim-minseok.jpg",
      title: "더핑크퐁컴퍼니 대표이사",
      topic: "아기상어를 세계 1위 캐릭터로 — 글로벌 IP의 탄생과 확장 (가제)",
      bio: [
        "더핑크퐁컴퍼니의 창업주이자 대표이사입니다. 2010년 스마트스터디로 회사를 세워 '핑크퐁', '아기상어', '베베핀', '씰룩' 등 전 세계 가족이 함께 즐기는 캐릭터 IP를 만들었습니다.",
        "2015년 공개한 '핑크퐁 아기상어 체조'는 유튜브 단일 영상 조회수 1위(170억 뷰 이상)를 기록했고, 회사는 244개국·25개 언어로 콘텐츠를 서비스하며 2025년 11월 코스닥에 상장했습니다. 연세대학교에서 화학공학과 경영학을 공부하고 넥슨·NHN을 거쳐, 게임과 IT의 데이터 중심 제작 방식을 캐릭터 사업에 적용했습니다.",
        "초청이 확정되면 하나의 캐릭터 IP가 음원·영상·공연·상품·라이선스로 확장되는 원소스 멀티유즈(OSMU) 전략과 글로벌 시장 공략을 나눌 예정입니다."
      ],
      points: [
        "아기상어·베베핀 — 글로벌 캐릭터 IP가 탄생하고 확장되는 과정",
        "유튜브·플랫폼을 축으로 한 콘텐츠 제작과 데이터 활용",
        "캐릭터 IP 사업의 수익 구조 — 콘텐츠·라이선스·머천다이즈·공연"
      ],
      meta: "초청 예정 연사입니다. 최종 확정 시 회차·일정과 강연 주제를 이 페이지에서 안내합니다."
    },
    i3: {
      no: "초청 예정 · 강연 일정 협의 중",
      name: "반성연",
      img: "assets/img/faculty/ban-seongyeon.jpg",
      title: "달바글로벌 대표이사",
      topic: "K-뷰티 프리미엄 브랜드를 세계로 — 달바의 글로벌 성장 전략 (가제)",
      bio: [
        "프리미엄 비건 뷰티 브랜드 '달바(d'Alba)'를 운영하는 달바글로벌의 창업자이자 대표이사입니다. 서울대학교 산업공학과를 졸업하고 NHN 개발자, 아서디리틀·AT커니 컨설턴트를 거쳐 2016년 회사를 설립했습니다.",
        "'화이트 트러플 퍼스트 스프레이 세럼(일명 승무원 미스트)'을 대표 제품으로 단일 브랜드 연 매출 3,000억 원을 돌파했고, 2025년 코스피에 상장했습니다. 2025년 기준 해외 매출 비중은 63%로, 일본·북미·유럽·러시아·아세안 시장에서 성장을 이어가고 있습니다.",
        "초청이 확정되면 제품 하나를 세계 시장의 카테고리로 키우는 방법과 K-뷰티 브랜드의 글로벌 유통 전략을 나눌 예정입니다."
      ],
      points: [
        "미스트 세럼이라는 새 카테고리를 연 제품 혁신과 리뉴얼",
        "해외 매출 비중 63% — 글로벌 유통과 시장 개척 전략",
        "K-뷰티 브랜드가 글로벌 슈퍼 브랜드로 가는 길"
      ],
      meta: "초청 예정 연사입니다. 최종 확정 시 회차·일정과 강연 주제를 이 페이지에서 안내합니다."
    },
    i4: {
      no: "초청 예정 · 강연 일정 협의 중",
      name: "전미영",
      img: "assets/img/faculty/jeon-miyoung.jpg",
      title: "서울대학교 소비트렌드분석센터 연구위원",
      topic: "《트렌드 코리아 2027》로 읽는 소비 트렌드와 K-컬처의 내일 (가제)",
      bio: [
        "서울대학교 소비트렌드분석센터 연구위원으로, 2008년부터 《트렌드 코리아》 시리즈를 함께 써 온 공저자입니다. 서울대학교 소비자학과에서 학사·석사·박사 학위를 받았고, 삼성경제연구소 리서치 애널리스트와 서울대학교 소비자학과 연구교수를 거쳤습니다.",
        "소비자 행복과 소비자 심리를 바탕으로 여러 기업의 신제품 개발과 미래 전략 수립을 자문해 왔으며, LG유플러스 MZ세대 자문단 위원장, 국토교통부 정책홍보 자문위원, 교보문고 북멘토 등으로 활동하고 있습니다.",
        "초청이 확정되면 《트렌드 코리아 2027》이 전망한 소비 트렌드를 K-컬처와 콘텐츠 산업의 관점에서 풀어낼 예정입니다."
      ],
      points: [
        "《트렌드 코리아 2027》이 전망한 대한민국 소비 트렌드",
        "소비자의 감정과 심리가 콘텐츠·브랜드 선택을 바꾸는 방식",
        "K-컬처 산업이 읽어야 할 2027년의 기회"
      ],
      meta: "초청 예정 연사입니다. 최종 확정 시 회차·일정과 강연 주제를 이 페이지에서 안내합니다."
    }
  };

  /* ---------- modal ---------- */
  var modal = document.getElementById("facModal");
  var mNo = document.getElementById("facModalNo");
  var mName = document.getElementById("facModalName");
  var mTitle = document.getElementById("facModalTitle");
  var mTopic = document.getElementById("facModalTopic");
  var mBody = document.getElementById("facModalBody");
  var mMeta = document.getElementById("facModalMeta");
  var mImg = document.getElementById("facModalImg");
  var mMono = document.getElementById("facModalMono");
  var lastFocus = null;

  function openFac(key) {
    var d = FAC[key];
    if (!d || !modal) return;
    lastFocus = document.activeElement;
    if (mImg && mMono) {
      if (d.img) {
        mImg.src = d.img;
        mImg.alt = d.name + " 프로필 사진";
        mImg.hidden = false;
        mMono.hidden = true;
      } else {
        mImg.hidden = true;
        mImg.removeAttribute("src");
        mImg.alt = "";
        mMono.textContent = d.mono || "?";
        mMono.hidden = false;
      }
    }
    mNo.textContent = d.no;
    mName.textContent = d.name;
    mTitle.textContent = d.title;
    mTopic.textContent = d.topic;
    var html = "";
    (d.bio || []).forEach(function (p) {
      html += '<p class="bio">' + p + "</p>";
    });
    if (d.points && d.points.length) {
      var ptsHead = (d.no || "").indexOf("초청") === 0 ? "이런 이야기를 다룰 예정" : "이 회차에서 다루는 것";
      html += '<h4>' + ptsHead + '</h4><ul class="bullets">';
      d.points.forEach(function (p) {
        html += "<li>" + p + "</li>";
      });
      html += "</ul>";
    }
    mBody.innerHTML = html;
    mMeta.textContent = d.meta || "";
    modal.hidden = false;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    var close = modal.querySelector(".fac-modal__close");
    if (close) close.focus();
  }
  function closeFac() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-fac]");
    if (trigger) {
      openFac(trigger.getAttribute("data-fac"));
      return;
    }
    if (e.target.closest("[data-close]")) closeFac();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && !modal.hidden) closeFac();
  });

  /* ---------- apply form ---------- */
  var form = document.getElementById("applyForm");
  var status = document.getElementById("formStatus");
  var success = document.getElementById("formSuccess");
  var submitBtn = document.getElementById("applySubmit");

  if (form) {
    var pageField = form.querySelector("[data-page-field]");
    if (pageField) pageField.value = window.location.href;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (status) {
        status.textContent = "";
        status.classList.remove("is-error");
      }
      if (!form.reportValidity()) return;

      var kind = form.getAttribute("data-kind") || "입학 신청";
      if (!window.Intake) {
        if (status) {
          status.textContent = "전송 모듈을 불러오지 못했습니다. 잠시 후 다시 시도해 주시거나 info@kceoamp.kr로 보내 주세요.";
          status.classList.add("is-error");
        }
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "보내는 중입니다…";
      if (status) status.textContent = "";

      window.Intake.sendForm("kceo", kind, form).then(function (ok) {
        submitBtn.disabled = false;
        submitBtn.textContent = "입학 신청서 보내기";
        if (ok) {
          var email = form.querySelector('input[name="이메일"]');
          var msg = document.getElementById("formSuccessMsg");
          if (msg && email && email.value) {
            msg.textContent = "접수 확인 메일을 " + email.value + " 으로 보내드렸습니다. 담당자가 내용을 검토한 뒤 면담 일정을 안내드리겠습니다.";
          }
          form.hidden = true;
          if (success) {
            success.hidden = false;
            success.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        } else {
          if (status) {
            status.textContent = "전송에 실패했습니다. 잠시 후 다시 시도해 주시거나 info@kceoamp.kr로 보내 주세요.";
            status.classList.add("is-error");
          }
        }
      });
    });
  }
})();
