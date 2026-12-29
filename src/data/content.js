// 화면 문구는 docs/02-wireframe.md 그대로 씁니다. 새 문구를 지어 넣지 않습니다.

// 아직 받지 못한 링크·파일은 null로 둡니다. null이면 버튼이 눌리지 않습니다.
// 이메일 · GitHub 주소는 피그마 포트폴리오 Contact와 같게 씁니다.
export const LINKS = {
  email: 'beryls1201@gmail.com',
  github: 'https://github.com/beryls1201-ux',
  portfolioPdf: null,
  resume: null,
}

export const STATIONS = [
  { id: 'work', label: '작업' },
  { id: 'about', label: '소개' },
  { id: 'process', label: '일하는 방식' },
  { id: 'contact', label: '연락' },
]

export const HERO = {
  lines: ['Find,', 'Fix,', 'Finish'],
  intro: [
    '한 번 설계한 흐름은 막히는 곳이 없어지도록 끝까지 고민합니다.',
    '처음 온 사람도 헤매지 않는 화면을 만드는 신입 UI/UX 디자이너입니다.',
  ],
  cta: '작업 보기',
}

export const ABOUT = {
  name: '홍정민 · 신입 UI/UX 디자이너',
  statement: '처음 마주하는 문제도 주저하지 않고 끝까지 완수합니다.',
  interests: '정보 구조(IA) · 인터랙션 · 접근성',
  tools: [
    ['Design', 'Figma · Photoshop · Illustrator'],
    ['Video', 'Premiere Pro · After Effects'],
    ['Vibe Coding', 'Claude · Antigravity · GitHub'],
  ],
}

export const FLOORS = [
  { floor: '1F', name: 'Find' },
  { floor: '2F', name: 'Fix' },
  { floor: '3F', name: 'Finish' },
]

export const PROCESS = [
  { no: '01', floor: '1F', title: '불편 발견', text: '직접 써 보며 막히는 곳을 찾습니다.' },
  { no: '02', floor: '2F', title: '기준 정리', text: '가설을 세우고, 만들 기준을 기획 문서(PRD)로 정리합니다.' },
  { no: '03', floor: '2F', title: '화면 설계', text: '와이어프레임과 디자인 시스템으로 화면 규칙을 정합니다.' },
  { no: '04', floor: '2F', title: '직접 구현', text: '작업 기준을 먼저 정하고, AI와 단계별로 구현해 배포합니다.' },
  { no: '05', floor: '3F', title: '테스트·개선', text: '막힌 곳이 풀렸는지 확인하고, 다음에 고칠 점까지 기록합니다.' },
]

export const CONTACT = {
  small: '3F · Find, Fix, Finish',
  big: '처음 온 사람도 헤매지 않는 화면을, 잘 만들겠습니다.',
}

// 단계 공통 정보
export const STEPS = [
  { no: '01', floor: '1F', floorName: 'Find', title: '불편 발견' },
  { no: '02', floor: '2F', floorName: 'Fix', title: '기준 정리' },
  { no: '03', floor: '2F', floorName: 'Fix', title: '화면 설계' },
  { no: '04', floor: '2F', floorName: 'Fix', title: '직접 구현' },
  { no: '05', floor: '3F', floorName: 'Finish', title: '테스트·개선' },
]

/*
  블록 종류
  - lead: 단계 첫 줄(소제목)
  - p: 본문
  - list: 목록 { title?, items }
  - labeled: 이름표 + 본문 { label, text }
  - hypo: 가설(크게) { if, then }
  - big: 크게 쓰는 목록 { title, items }
  - pair: 개선 전후 한 쌍 { caption }
  - frames: 와이어프레임 여러 장 { items }
  - shots: 완성 화면 { caption }
  - small: 작은 글씨
*/
export const CASES = {
  suwon: {
    slug: 'suwon',
    no: '01',
    side: 'left',
    kind: '다국어 웹 정보 구조 개선',
    name: '수원시립미술관',
    goal: '외국인 방문객도 교육·단체관람 정보를 2~3번 클릭으로 찾을 수 있게',
    role: '1인 · 기획부터 배포까지',
    tools: 'Figma · Claude · Antigravity · GitHub · Premiere Pro · After Effects',
    period: '2026.11.06 ~ 11.10 (주말 제외 3일)',
    hero: 'suwon-hero.webp',
    links: {
      figma: 'https://www.figma.com/design/HKx6w77ABG3uVcxjyoshsa',
      github: 'https://github.com/beryls1201-ux/figma-practice',
      site: 'https://beryls1201-ux.github.io/figma-practice/en',
    },
    steps: [
      [
        { t: 'lead', text: '같은 미술관인데, 영문 사이트만 메뉴가 달랐습니다' },
        { t: 'p', text: '외국인이 국내 사이트를 불편 없이 쓸 수 있을지 궁금해, 영문판을 직접 열어 봤습니다.' },
        {
          t: 'list',
          title: '직접 찾은 문제 3가지',
          items: [
            '① 메뉴 구조: 영문 상위 메뉴는 국문 7개 중 4개뿐이고 하위 메뉴 6개도 없어, 교육·단체관람 정보를 찾을 수 없습니다.',
            '② 언어 선택창: 선택한 뒤에도 닫히지 않습니다.',
            '③ 모바일 메뉴: 열면 닫히지 않아 빠져나오기 어렵습니다.',
          ],
        },
        { t: 'small', text: '참고한 기준 WCAG 2.1 · 디지털 정부서비스 UI/UX 가이드라인 · 닐슨의 사용성 원칙' },
      ],
      [
        { t: 'labeled', label: '우선순위', text: '메뉴가 없으면 정보를 찾을 수 없어, ① 메뉴 구조를 1순위로 두었습니다.' },
        {
          t: 'labeled',
          label: '기준 인물(가상)',
          text: '외국인 친구에게 미술관 이용을 안내하는 박서연(33세). 한국어판을 보고 알려 준 메뉴가 영어판에 없으면 안내가 통하지 않습니다. 이 사이트를 주로 쓰는 한국인이 공감할 수 있게 정했습니다.',
        },
        {
          t: 'hypo',
          if: '영문 상위·하위 메뉴를 국문과 같은 7개 구조로 맞추면',
          then: '영어판을 쓰는 친구도 알려 준 경로 그대로 단체관람 예약까지 찾아갑니다.',
        },
        { t: 'labeled', label: '목표', text: '국·영문 메뉴 차이 0건 · 평가자 모두 단체관람 예약 완료 · 교육·단체관람 정보까지 2~3번 클릭' },
      ],
      [
        {
          t: 'pair',
          before: 'suwon-asis.webp',
          after: 'suwon-tobe.webp',
          alt: ['영문 상위 메뉴 4개', '영문 상위 메뉴 7개'],
          caption: '영문 상위 메뉴 4개 → 7개 / 국문과 같은 순서의 7개 구조로 맞췄습니다.',
        },
        {
          t: 'frames',
          tall: true,
          items: [
            ['메인', 'suwon-wf1.webp'],
            ['상위 메뉴 추가', 'suwon-wf2.webp'],
            ['하위 메뉴 추가', 'suwon-wf3.webp'],
            ['단체관람 예약', 'suwon-wf4.webp'],
          ],
        },
        { t: 'labeled', label: '화면 규칙', text: 'Tab으로 열고 Esc로 닫힘 · 본문 17px 이상 · 터치 44px 이상' },
        { t: 'pair', caption: '회색 글자 대비 3.6:1 → 6.5:1' },
        { t: 'p', text: '메뉴 글자를 한국어·영어 두 모드의 변수로 등록해, 언어를 바꿔도 같은 자리에 같은 메뉴가 오게 했습니다.' },
        {
          t: 'shots',
          caption: '완성 화면: 메뉴(위쪽 닫기 X · 상위 메뉴 7개) · 단체관람 예약(PC · 모바일)',
          rows: [
            [
              ['suwon-shot-menu-m.webp', '모바일 전체 메뉴, 위쪽 닫기 X'],
              ['suwon-shot-menu-pc.webp', 'PC 펼침 메뉴, 상위 메뉴 7개'],
            ],
            [
              ['suwon-shot-book-pc.webp', 'PC 단체관람 예약'],
              ['suwon-shot-book-m.webp', '모바일 단체관람 예약'],
            ],
          ],
        },
      ],
      [
        { t: 'p', text: 'React와 React Router로 만들고 GitHub Pages로 배포했습니다.' },
        { t: 'p', text: 'AI에게는 기획 문서(PRD), 작업 규칙(CLAUDE.md), 디자인 기준(Design.md), Figma 시안을 먼저 넘겼습니다.' },
        { t: 'p', text: '규칙에는 기술을 임의로 바꾸지 않기, 애매하면 먼저 묻기, 실패도 그대로 보고하기를 적어 두었습니다.' },
        { t: 'p', text: '문제 발견부터 테스트 설계, 디자인, 최종 판단까지는 직접 했습니다.' },
        { t: 'small', text: '예약 폼은 입력 확인까지만 만들었습니다.' },
      ],
      [
        { t: 'p', text: '동료 5명에게 모바일 영문 Figma 화면으로 과업 3개를 맡겼습니다.' },
        { t: 'labeled', label: '결과', text: '예약 화면 찾기 5명 중 4명 · 날짜·시간 입력 5명 중 3명 · 예약 완료 확인 5명 중 4명' },
        { t: 'p', text: '평가자가 페르소나가 아닌 동료라, 4명 성공은 방향이 맞다는 신호로만 봤습니다.' },
        { t: 'labeled', label: '다음에 고칠 점', text: '날짜·시간 입력 안내 보강(2명이 막힘) · 메뉴 이름을 더 알기 쉽게 · 예약 버튼을 더 분명하게' },
        { t: 'p', text: '보는 사람마다 기준이 달라, 더 알아보기 쉽고 명확하게 만들어야 한다는 것을 배웠습니다.' },
        { t: 'small', text: '한계: 동료 5명 · Figma 화면 테스트 · 개선 전 미측정 · 구현한 메뉴가 한정적' },
      ],
    ],
    end: { label: '다음 케이스', to: 'onsum', line: '이번에는 처음부터 만들었습니다.' },
  },
  onsum: {
    slug: 'onsum',
    no: '02',
    side: 'right',
    kind: '장면으로 고르는 향 찾기 웹',
    name: '온숨(ONSUM)',
    goal: '향을 잘 모르는 사람도 장면 4개를 골라 나에게 맞는 향을 찾을 수 있게',
    role: '1인 · 기획부터 배포까지',
    tools: 'Figma · Claude · Antigravity · GitHub · Premiere Pro · Illustrator · After Effects',
    period: '2026.11.12 ~ 11.17 (주말 제외 4일)',
    hero: 'onsum-hero.webp',
    links: {
      figma: 'https://www.figma.com/design/zFu9WgqZNCjyWiAM8oDvrc/ONSUM',
      github: 'https://github.com/beryls1201-ux/ONSUM',
      site: 'https://beryls1201-ux.github.io/ONSUM/',
    },
    steps: [
      [
        { t: 'lead', text: '향료 이름만으로는 향을 고르기 어려웠습니다' },
        { t: 'p', text: '국내외 향 추천·쇼핑몰 화면을 직접 비교해 보니, 장면으로 향을 고르는 국내 서비스는 없었습니다.' },
        {
          t: 'list',
          title: '문제 3가지',
          items: [
            "① 향료 이름: '베르가못', '통카빈' 같은 이름으로만 소개해 어떤 향인지 떠오르지 않습니다.",
            '② 구매 망설임: 맡아 보지 못하고 사면 방에 안 어울릴까 봐 망설일 것이라고 봤습니다.',
            '③ 가입 부담: 개인정보 유출이 걱정되어 가입 단계에서 그만둘 것이라고 봤습니다.',
          ],
        },
      ],
      [
        { t: 'p', text: '향료 이름은 몰라도 일상 장면과 분위기는 누구나 고를 수 있어, 장면으로 묻기로 했습니다.' },
        {
          t: 'labeled',
          label: '기준 인물(가상)',
          text: '회사 근처 원룸에 혼자 사는 김서윤(28세). 방에 둘 디퓨저를 찾지만 향을 잘 몰라 무엇을 기준으로 골라야 할지 모릅니다. 선물하려는 사람은 보조 인물로 두고 "선물 모드"를 따로 설계했습니다.',
        },
        {
          t: 'hypo',
          if: '향료 이름 대신 일상 장면 카드로 묻고, 고르는 순간 반응하며 진행 막대로 남은 단계를 보여 주면',
          then: '향을 잘 모르는 사람도 부담 없이 끝까지 고르고 주문까지 이어 갑니다.',
        },
        { t: 'labeled', label: '추천 규칙', text: '고른 장면마다 어울리는 향에 4·3·2·1점을 더해, 1~3위가 겹치지 않게 나오도록 했습니다.' },
        { t: 'labeled', label: '목표', text: '향을 몰라도 테스트를 끝까지 마치기 · 맞는 향 3가지 찾기 · 회원가입 없이 최소한의 정보로 주문' },
      ],
      [
        { t: 'labeled', label: '사이트맵', text: '6개 페이지, 주요 동선 메인 → 향 찾기 → 향 소개 → 장바구니·주문' },
        {
          t: 'frames',
          items: [
            ['메인(나/선물 선택)', 'onsum-wf1.webp'],
            ['향 찾기(장면 카드 4개 중 하나)', 'onsum-wf2.webp'],
            ['향 소개(계절 탭 4개)', 'onsum-wf3.webp'],
            ['장바구니(선택한 향만 주문)', 'onsum-wf4.webp'],
          ],
        },
        { t: 'p', text: '방문자가 끝까지 마쳐야 할 곳이 향 찾기 테스트라, 움직임을 질문과 선택에 먼저 모았습니다.' },
        {
          t: 'big',
          title: '인터랙션 3가지',
          items: [
            '① 고르면 테두리·체크와 함께 살구빛 물결이 0.8초 퍼집니다. "향이 퍼진다"는 뜻을 담았습니다.',
            '② 질문마다 진행 막대가 25%씩 채워지고 "질문 1 / 4"로 남은 단계를 보여 줍니다.',
            '③ 1.5초 쉼 뒤 나의 향 이야기 → 1위 → 2위 → 3위 순으로 떠오릅니다.',
          ],
        },
        { t: 'labeled', label: '화면 규칙', text: 'Tab · Enter만으로 끝까지 · 고른 카드는 색만이 아니라 테두리·체크로도 표시 · 동작 줄이기를 켜면 움직임 생략' },
        {
          t: 'shots',
          caption: '완성 화면: 향 찾기 질문(PC · 모바일) · 추천 결과(PC 1~3위 · 모바일 1위)',
          rows: [
            [
              ['onsum-shot-q-pc.webp', 'PC 향 찾기 질문'],
              ['onsum-shot-q-m.webp', '모바일 향 찾기 질문'],
            ],
            [
              ['onsum-shot-r-pc.webp', 'PC 추천 결과 1~3위'],
              ['onsum-shot-r-m.webp', '모바일 추천 결과 1위'],
            ],
          ],
        },
        { t: 'small', text: '개선 전후 한 쌍은 없습니다(새로 만든 사이트).' },
      ],
      [
        { t: 'p', text: 'React와 React Router로 만들고 GitHub Pages로 배포했습니다. 사용할 기술은 직접 정해 구현 설명서에 적어 두었습니다.' },
        { t: 'p', text: 'AI에게는 가장 먼저 읽을 구현 설명서(PROJECT_CONTEXT.md)와 기획 문서 5개, 디자인 시스템·인터랙션 문서를 넘겼습니다.' },
        { t: 'p', text: '작업은 7단계로 나눠, 단계마다 결과를 확인하고 승인한 뒤에만 다음으로 넘어갔습니다.' },
        { t: 'p', text: '사이트 목적, 향 12종 구성, 페이지 구조, 시안·글꼴·문구는 직접 정했습니다.' },
        { t: 'small', text: '결제·주문 조회는 서버 없이 모의로 만들었습니다.' },
      ],
      [
        { t: 'p', text: '요구사항 19개를 테스트 케이스 38개로 옮기고, 동료 1명이 실제 기기에서 안내 없이 직접 해 봤습니다.' },
        {
          t: 'labeled',
          label: '결과',
          text: '1차 38개 중 35개 통과. 실패한 3개는 기능이 아니라 테스트 설명 문구 문제였고, 문구를 고친 2차에서 38개 모두 통과',
        },
        { t: 'p', text: '1명만 해 본 테스트라, 가설이 맞았다기보다 끝까지 갈 수 있음을 확인한 단계로 봤습니다.' },
        { t: 'labeled', label: '다음에 고칠 점', text: '테스트 문구도 처음 보는 사람 기준으로 쓰고 미리 읽혀 확인 · 실제 서버와 연결된 주문까지' },
        { t: 'p', text: '바이브코딩도 기획부터 시작해야 AI가 추측하지 않고 의도대로 만든다는 것을 배웠습니다.' },
        { t: 'small', text: '한계: 동료 1명만 참여 · 정해진 절차를 따른 테스트라 스스로 끝까지 가는 비율은 재지 않음' },
      ],
    ],
    end: { label: '이전 케이스', to: 'suwon', line: '있는 사이트를 고친 작업입니다.' },
  },
}
