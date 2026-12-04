export interface PresentationNavItem {
  readonly id: string;
  readonly badge: string;
  readonly label: string;
}

export interface DemoSlideItem {
  readonly number: number;
  readonly clip: string;
  readonly title: string;
  readonly problem: string;
  readonly solution: string;
  /** 오른쪽에 함께 보여 줄 기능 설명 (예전 핵심 기능·감자 연결·감자 변화 섹션 문장, 최대 4개) */
  readonly details?: readonly string[];
  /** 기능 설명 대신/함께 보여 줄 작은 감자 얼굴 줄 */
  readonly faces?: readonly DemoSlideFace[];
}

export interface DemoSlideFace {
  readonly src: string;
  readonly label: string;
  readonly caption: string;
}

export const PRESENTATION_NAV_ITEMS: readonly PresentationNavItem[] = [
  { id: 'stay', badge: '①', label: '오프닝' },
  { id: 'revolving', badge: '②', label: '춘천 회전문' },
  { id: 'interview', badge: '③-1', label: '인터뷰' },
  { id: 'survey', badge: '③-2', label: '설문' },
  { id: 'pov', badge: '④', label: '문제 정의' },
  { id: 'idea', badge: '⑤', label: '아이디어' },
  { id: 'intro-video', badge: '⑥', label: '감자 키우기 (영상 · 시연)' },
  { id: 'test', badge: '⑦', label: '테스트하고 바꾼 것' },
  { id: 'next', badge: '⑧', label: '한계 · 다음 단계 · 마무리' },
] as const;

export const DEMO_SLIDES: readonly DemoSlideItem[] = [
  {
    number: 1,
    clip: '1-welcome',
    title: '첫 화면',
    problem: '커리어 앱은 열기부터 부담스럽다',
    solution: '감자가 먼저 인사하고, 누르면 말랑하게 반응한다',
  },
  {
    number: 2,
    clip: '8-quiz',
    title: '감자 유형 테스트',
    problem: '내가 뭘 좋아하는지 아직 모른다',
    solution: '8문항으로 내 감자 유형과 잘 맞는 기회를 찾는다',
  },
  {
    number: 3,
    clip: '2-opps',
    title: '기회 찾기',
    problem: '정보가 흩어져 있고 내 직무 공고가 안 보인다',
    solution: '춘천·온라인 기회 51개를 24개 직무, 내 학년에 맞춰 보여 준다',
    details: [
      '마감 지난 공고는 자동 숨김, 마감 임박 → 모집 중 → 곧 열려요 → 수시·정기 순으로 자동 정리',
      '유형별 필터, 키워드 검색, 온라인·우리 학교 전용 기회 구분',
      '관심 기회를 스크랩하면 마감 3일 전·하루 전, 정기 모집 시작 달 1일에 알림 발송',
      "스크랩 뒤 '지원했어요' 버튼으로 지원·합격 여부까지 기록",
    ],
  },
  {
    number: 4,
    clip: '3-roadmap',
    title: '학년별 로드맵',
    problem: '뭘 해야 할지 몰라 미룬다',
    solution:
      '학년마다 할 일 3개, 한 줄 기록이 감자 기록장에 쌓여 이력서 재료가 된다',
    details: [
      '12개 계열·24개 직무 중 내가 고른 관심 직무에 맞춰 1학년부터 4학년까지 안내',
      '학년마다 할 일 3개(내 직무 1 + 공통 2). 할 일을 한 만큼 길이 초록으로 칠해져요',
      '끝낸 일에 한 줄씩 남기면 이력서 초안으로 바로 복사',
    ],
  },
  {
    number: 5,
    clip: '4-care',
    title: '감자 돌보기',
    problem: '커리어 앱을 계속 열 이유가 없다',
    solution: '물·햇빛·거름은 앱 열기, 기회 스크랩, 한 줄 기록으로만 생긴다',
    details: [
      "앱 열기 → 물: 하루 한 번 앱을 열어 내 진로를 확인하면 감자에게 '물'을 줘요",
      "기회 탐색·스크랩 → 햇빛: 기회 원문을 처음 열거나 스크랩하면 '햇빛'이 들어가요",
      "한 줄 기록 · 기회 지원 → 거름: 할 일을 마치고 기록하거나 지원하면 '거름'을 줘요",
      '기록 3개마다 싹이 한 단계씩: 씨감자 → 새싹 → 잎 → 꽃봉오리 → 꽃 핀 감자',
    ],
  },
  {
    number: 6,
    clip: '10-sky',
    title: '춘천 날씨·시간',
    problem: '매일 같은 화면이면 금방 질린다',
    solution:
      '홈 배경이 춘천의 지금 날씨와 시각을 따라 바뀐다 (비 오면 우산, 밤엔 잠)',
  },
  {
    number: 7,
    clip: '5-away',
    title: '미접속 표정',
    problem: '안 들어오면 잊힌다',
    solution: '이틀이면 무표정, 나흘이면 짜증, 일주일이면 화를 낸다',
    faces: [
      { src: '/mascot/happy.webp', label: '웃음', caption: '0~1일' },
      { src: '/mascot/neutral.webp', label: '무표정', caption: '2~3일' },
      { src: '/mascot/annoyed.webp', label: '짜증', caption: '4~6일' },
      { src: '/mascot/angry.webp', label: '분노', caption: '7일 이상' },
    ],
    details: [
      '이틀째 첫 알림, 일주일이 넘으면 주 1회만 알림을 보내요',
    ],
  },
  {
    number: 8,
    clip: '6-nag',
    title: '마감 조르기',
    problem: '스크랩만 하고 지원은 안 한다',
    solution:
      '마감 일주일 전부터 감자가 기회 이름을 집어 조르고, 지원하면 거름을 준다',
    details: [
      "오늘 마감: “'춘천여행 SNS 공모전' 오늘 마감이야! 지금 내면 돼.”",
      "1일 전: “'…' 내일 마감! 지원서 5분이면 써.”",
      "‘지원했어요’를 누르면 더 이상 조르지 않고 마감 알림에서도 빠져요",
    ],
  },
  {
    number: 9,
    clip: '9-community',
    title: '익명 커뮤니티',
    problem: '물어볼 선배가 없다',
    solution:
      '학교·계열·학년만 보이는 익명 감자로 묻고 답하고, 공감은 도장으로',
    details: [
      '게시판 4개: 선배 조언 · 질문 · 후기 · 자유. 최신순·공감순, 우리 계열만 보기',
      '이름 대신 "익명 감자 · 한림대 · 미디어 · 2학년"처럼 학교·계열·학년만 보여요',
      '신고가 3번 쌓이면 글이 자동으로 숨겨져요. 읽기는 누구나, 쓰기는 로그인한 사람만',
    ],
  },
  {
    number: 10,
    clip: '11-me',
    title: '나 · 일정 · 설정',
    problem: '마감과 기록이 흩어져 있다',
    solution:
      '달력에 마감·모집 열림·기록을 모으고, 알림 시간과 어둡게 모드를 고른다',
  },
  {
    number: 11,
    clip: '7-grad',
    title: '학사모',
    problem: '졸업 전에 직접 확인해 봤는지 남지 않는다',
    solution: '로드맵 할 일 12개를 다 마치면 감자가 학사모를 쓴다',
  },
] as const;

export const DEMO_SLIDES_BEFORE_WATCH = DEMO_SLIDES.slice(0, 7);
export const DEMO_SLIDES_AFTER_WATCH = DEMO_SLIDES.slice(7);

export type SlideDirection = 'next' | 'prev';

export interface SlideKeyEventInput {
  readonly key: string;
  readonly ctrlKey?: boolean;
  readonly metaKey?: boolean;
  readonly altKey?: boolean;
  readonly shiftKey?: boolean;
  readonly targetTagName?: string | null;
  readonly targetRole?: string | null;
  readonly isContentEditable?: boolean;
}

const INTERACTIVE_TAGS = new Set([
  'INPUT',
  'TEXTAREA',
  'SELECT',
  'BUTTON',
  'A',
  'SUMMARY',
  'VIDEO',
]);

const INTERACTIVE_ROLES = new Set([
  'button',
  'tab',
  'slider',
  'menuitem',
  'checkbox',
  'radio',
  'switch',
  'textbox',
]);

/**
 * 키보드 단축키가 발표 슬라이드 이동에 해당하는지 판별합니다.
 * 입력창·버튼·링크·슬라이더에 포커스가 있거나 조합 키가 눌린 경우 null을 반환합니다.
 */
export function resolveSlideKeyDirection(
  input: SlideKeyEventInput
): SlideDirection | null {
  if (input.ctrlKey || input.metaKey || input.altKey || input.shiftKey) {
    return null;
  }

  if (input.isContentEditable) {
    return null;
  }

  const tag = input.targetTagName?.toUpperCase() ?? '';
  if (INTERACTIVE_TAGS.has(tag)) {
    return null;
  }

  const role = input.targetRole?.toLowerCase() ?? '';
  if (INTERACTIVE_ROLES.has(role)) {
    return null;
  }

  if (input.key === 'ArrowDown' || input.key === 'PageDown' || input.key === ' ') {
    return 'next';
  }

  if (input.key === 'ArrowUp' || input.key === 'PageUp') {
    return 'prev';
  }

  return null;
}

/**
 * 현재 스크롤 위치에서 다음/이전 슬라이드 인덱스를 계산합니다.
 */
export function getAdjacentSlideIndex(
  sectionTops: readonly number[],
  currentScrollY: number,
  direction: SlideDirection,
  tolerancePx = 28
): number | null {
  if (sectionTops.length === 0) return null;

  if (direction === 'next') {
    const nextIdx = sectionTops.findIndex(
      (top) => top > currentScrollY + tolerancePx
    );
    return nextIdx === -1 ? null : nextIdx;
  }

  for (let i = sectionTops.length - 1; i >= 0; i -= 1) {
    if (sectionTops[i] < currentScrollY - tolerancePx) {
      return i;
    }
  }
  return null;
}

/**
 * URL 해시를 변경하지 않고 지정 섹션으로 부드럽게 이동합니다.
 */
export function scrollToSectionById(id: string): boolean {
  if (typeof document === 'undefined') return false;
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return true;
}
