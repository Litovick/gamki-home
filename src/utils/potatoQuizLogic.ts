export type PotatoTypeId =
  | 'calm'
  | 'cheerful'
  | 'searching'
  | 'creative'
  | 'dependable';

export interface QuizChoice {
  readonly text: string;
  readonly type: PotatoTypeId;
}

export interface QuizQuestion {
  readonly id: number;
  readonly question: string;
  readonly choices: readonly QuizChoice[];
}

export interface PotatoResultProfile {
  readonly id: PotatoTypeId;
  readonly name: string;
  readonly imagePath: string;
  readonly oneLiner: string;
  readonly traits: readonly [string, string, string];
  readonly partnerId: PotatoTypeId;
  readonly partnerName: string;
  readonly badgeBg: string;
  readonly stageBg: string;
}

export type QuizRouteState =
  | { readonly view: 'home' }
  | { readonly view: 'quiz'; readonly resultType: PotatoTypeId | null };

export interface QuizScoreSummary {
  readonly winner: PotatoTypeId;
  readonly scores: Record<PotatoTypeId, number>;
}

export const POTATO_TYPE_ORDER: readonly PotatoTypeId[] = [
  'calm',
  'cheerful',
  'searching',
  'creative',
  'dependable',
] as const;

export const POINTS_PER_CHOICE = 2;

export const POTATO_RESULTS: Record<PotatoTypeId, PotatoResultProfile> = {
  calm: {
    id: 'calm',
    name: '차분한 감자',
    imagePath: '/calm%20potato.png',
    oneLiner: '신중하고 꼼꼼하게 생각한 뒤 움직이는 유형',
    traits: [
      '결정 전 조건과 디테일을 빠짐없이 체크함',
      '급한 상황에서도 중심을 잡아주는 팀의 브레이크',
      '나만의 페이스로 알짜 경험을 차곡차곡 쌓음',
    ],
    partnerId: 'cheerful',
    partnerName: '활발한 감자',
    badgeBg: '#E9F3DF',
    stageBg: '#F1F7EA',
  },
  cheerful: {
    id: 'cheerful',
    name: '활발한 감자',
    imagePath: '/cheerful%20potato.png',
    oneLiner: '에너지가 넘치고 사람들과 어울리는 걸 좋아하는 유형',
    traits: [
      '어색한 첫 조별과제 분위기를 5분 만에 녹임',
      '서포터즈·축제·대외활동 현장에서 에너지를 얻음',
      '사람들과 부딪히며 새로운 기회를 가장 먼저 발견함',
    ],
    partnerId: 'calm',
    partnerName: '차분한 감자',
    badgeBg: '#FFF2CC',
    stageBg: '#FFF9E6',
  },
  searching: {
    id: 'searching',
    name: '탐구하는 감자',
    imagePath: '/searching%20potato.png',
    oneLiner: '궁금한 걸 깊이 파고들고 새로운 지식을 찾는 유형',
    traits: [
      '관심 분야가 생기면 레퍼런스부터 끝까지 파고듦',
      '근거와 논리가 탄탄한 자료 조사 능력자',
      '숨겨진 공고나 알짜 정보를 남들보다 빠르게 찾아냄',
    ],
    partnerId: 'creative',
    partnerName: '창의적인 감자',
    badgeBg: '#E6F1F8',
    stageBg: '#F1F7FB',
  },
  creative: {
    id: 'creative',
    name: '창의적인 감자',
    imagePath: '/creative%20potato.png',
    oneLiner: '남다른 아이디어와 표현으로 새로운 걸 만드는 유형',
    traits: [
      '뻔한 과제 주제도 색다른 컨셉으로 뒤집어 버림',
      '발표 자료나 결과물에 자기만의 감각을 담아냄',
      '"없으면 만들지 뭐!" 실행력으로 새 프로젝트를 엶',
    ],
    partnerId: 'dependable',
    partnerName: '든든한 감자',
    badgeBg: '#F1EBFF',
    stageBg: '#F7F3FF',
  },
  dependable: {
    id: 'dependable',
    name: '든든한 감자',
    imagePath: '/dependable%20potato.png',
    oneLiner: '책임감 있고 꾸준하게 맡은 일을 해내는 유형',
    traits: [
      '마감일과 체크리스트는 절대 놓치지 않는 일정 마스터',
      '맡은 일은 끝까지 마무리해 팀원들의 신뢰 1순위',
      '학년별 할 일을 하나씩 채워 이력서를 완성하는 성실파',
    ],
    partnerId: 'creative',
    partnerName: '창의적인 감자',
    badgeBg: '#F8ECD8',
    stageBg: '#FDF6EA',
  },
};

/* 문항과 답: 앱(gamja-kiugi src/lib/potatoType.js)의 12/2 수정본과 같게. 답 다섯 개는 늘 차분·활발·탐구·창의·든든 순서 */
export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: 1,
    question: "처음 보는 사람들과 조별과제 첫 모임, 나는?",
    choices: [
      { text: "일단 분위기를 살피며 다른 사람 이야기를 먼저 듣는다", type: 'calm' },
      { text: "먼저 인사하고 농담도 던지며 어색함부터 깬다", type: 'cheerful' },
      { text: "과제가 정확히 뭘 묻는 건지 주제부터 파고든다", type: 'searching' },
      { text: "\"이렇게 해 보면 어때?\" 엉뚱한 아이디어부터 꺼낸다", type: 'creative' },
      { text: "누가 뭘 맡고 언제까지 할지부터 정해 둔다", type: 'dependable' },
    ],
  },
  {
    id: 2,
    question: "수업 사이 공강이 3시간이나 생겼다! 나의 선택은?",
    choices: [
      { text: "조용한 곳에서 이어폰 끼고 혼자만의 시간을 보낸다", type: 'calm' },
      { text: "공강 겹치는 친구를 찾아 같이 밥 먹고 수다 떤다", type: 'cheerful' },
      { text: "요즘 꽂힌 주제의 영상이나 글을 끝까지 찾아본다", type: 'searching' },
      { text: "노트에 끄적이거나 사진을 찍으며 뭔가를 만든다", type: 'creative' },
      { text: "다음 수업 과제를 미리 해 두고 할 일 목록을 지운다", type: 'dependable' },
    ],
  },
  {
    id: 3,
    question: "처음 가 보는 식당, 메뉴판 앞에서 나는?",
    choices: [
      { text: "천천히 끝까지 읽어 보고 마음이 가는 걸 고른다", type: 'calm' },
      { text: "\"나눠 먹자!\" 친구들이랑 여러 개 시켜서 같이 먹는다", type: 'cheerful' },
      { text: "리뷰와 인기 메뉴를 검색해서 평이 제일 좋은 걸 고른다", type: 'searching' },
      { text: "처음 보는 이름이나 특이한 조합의 메뉴에 도전한다", type: 'creative' },
      { text: "늘 먹던 익숙한 메뉴로 실패 없이 간다", type: 'dependable' },
    ],
  },
  {
    id: 4,
    question: "새 학기, 처음 들어간 동아리에서 나는?",
    choices: [
      { text: "한동안 지켜보며 분위기에 천천히 스며든다", type: 'calm' },
      { text: "첫날부터 사람들 이름 외우고 뒤풀이까지 함께한다", type: 'cheerful' },
      { text: "동아리가 지금까지 뭘 해 왔는지 기록부터 찾아본다", type: 'searching' },
      { text: "\"이런 활동도 해 보면 어때요?\" 새 판을 제안한다", type: 'creative' },
      { text: "맡은 일이 생기면 빠지지 않고 꼬박꼬박 나간다", type: 'dependable' },
    ],
  },
  {
    id: 5,
    question: "일이 꼬여서 스트레스가 확 쌓였을 때 나는?",
    choices: [
      { text: "혼자 걷거나 쉬면서 마음이 가라앉을 때까지 기다린다", type: 'calm' },
      { text: "친구를 만나 실컷 수다 떨고 웃으면서 털어낸다", type: 'cheerful' },
      { text: "왜 꼬였는지 원인을 찾아 해결 방법을 알아본다", type: 'searching' },
      { text: "그림, 음악, 글처럼 뭔가로 표현하면서 풀어낸다", type: 'creative' },
      { text: "할 일을 다시 정리하고 하나씩 처리하며 안정을 찾는다", type: 'dependable' },
    ],
  },
  {
    id: 6,
    question: "친구와 의견이 부딪혔을 때 나는?",
    choices: [
      { text: "바로 말하기보다 한 템포 쉬고 감정이 가라앉은 뒤 얘기한다", type: 'calm' },
      { text: "맛있는 거 먹으면서 웃으며 툭 털어놓고 푼다", type: 'cheerful' },
      { text: "서로 왜 그렇게 생각했는지 이유를 하나씩 들어 본다", type: 'searching' },
      { text: "둘 다 만족할 만한 제3의 방법을 새로 떠올린다", type: 'creative' },
      { text: "같은 일이 다시 안 생기게 서로 지킬 약속을 정한다", type: 'dependable' },
    ],
  },
  {
    id: 7,
    question: "친구들과 여행을 간다면 나는 어떤 스타일?",
    choices: [
      { text: "한 곳에 오래 머물며 풍경 보고 쉬는 느긋한 여행", type: 'calm' },
      { text: "북적이는 곳을 찾아다니며 현지 사람들과도 어울리는 여행", type: 'cheerful' },
      { text: "그 지역의 역사와 숨은 명소를 미리 공부해 가는 여행", type: 'searching' },
      { text: "발길 닿는 대로 골목을 걷다 사진과 기록을 남기는 여행", type: 'creative' },
      { text: "시간표와 예산을 짜고 일정대로 빠짐없이 도는 여행", type: 'dependable' },
    ],
  },
  {
    id: 8,
    question: "들었을 때 가장 기분 좋은 칭찬은?",
    choices: [
      { text: "\"너는 어떤 상황에서도 흔들리지 않더라\"", type: 'calm' },
      { text: "\"너랑 있으면 진짜 즐거워\"", type: 'cheerful' },
      { text: "\"어떻게 그런 것까지 알아?\"", type: 'searching' },
      { text: "\"그런 생각은 대체 어떻게 한 거야?\"", type: 'creative' },
      { text: "\"역시 너한테 맡기길 잘했어\"", type: 'dependable' },
    ],
  },
] as const;
export function isPotatoTypeId(value: string | null | undefined): value is PotatoTypeId {
  if (!value) return false;
  return (POTATO_TYPE_ORDER as readonly string[]).includes(value);
}

/**
 * 각 선택지에 +2점을 부여하고 최다 득점 유형을 반환합니다.
 * 동점일 경우 가장 마지막으로 선택한 동점 유형을 우선 선택합니다.
 */
export function calculateQuizResult(
  answers: readonly (PotatoTypeId | null | undefined)[]
): QuizScoreSummary {
  const scores: Record<PotatoTypeId, number> = {
    calm: 0,
    cheerful: 0,
    searching: 0,
    creative: 0,
    dependable: 0,
  };

  const lastPickedIndex: Record<PotatoTypeId, number> = {
    calm: -1,
    cheerful: -1,
    searching: -1,
    creative: -1,
    dependable: -1,
  };

  answers.forEach((answer, index) => {
    if (answer && isPotatoTypeId(answer)) {
      scores[answer] += POINTS_PER_CHOICE;
      lastPickedIndex[answer] = index;
    }
  });

  let winner: PotatoTypeId = POTATO_TYPE_ORDER[0];
  let maxScore = -1;
  let winnerLastIndex = -1;

  for (const type of POTATO_TYPE_ORDER) {
    const score = scores[type];
    const pickedIdx = lastPickedIndex[type];
    if (
      score > maxScore ||
      (score === maxScore && pickedIdx > winnerLastIndex)
    ) {
      maxScore = score;
      winnerLastIndex = pickedIdx;
      winner = type;
    }
  }

  return { winner, scores };
}

/**
 * 해시(`#quiz`, `#quiz/result=calm`) 또는 쿼리(`?view=quiz&result=calm`)에서 현재 화면 상태를 파싱합니다.
 */
export function parseQuizRoute(hash: string, search = ''): QuizRouteState {
  const normalizedHash = hash.trim().replace(/^#/, '');

  if (normalizedHash === 'quiz' || normalizedHash === 'quiz/') {
    return { view: 'quiz', resultType: null };
  }

  if (normalizedHash.startsWith('quiz/')) {
    const rest = normalizedHash.slice('quiz/'.length);
    const match = rest.match(/^result=([a-z]+)$/i);
    if (match) {
      const candidate = match[1].toLowerCase();
      return {
        view: 'quiz',
        resultType: isPotatoTypeId(candidate) ? candidate : null,
      };
    }
    return { view: 'quiz', resultType: null };
  }

  if (search) {
    const params = new URLSearchParams(search);
    if (params.get('view') === 'quiz') {
      const candidate = params.get('result')?.toLowerCase() ?? null;
      return {
        view: 'quiz',
        resultType: isPotatoTypeId(candidate) ? candidate : null,
      };
    }
  }

  return { view: 'home' };
}

export function buildQuizHash(resultType?: PotatoTypeId | null): string {
  if (resultType && isPotatoTypeId(resultType)) {
    return `#quiz/result=${resultType}`;
  }
  return '#quiz';
}

export function buildShareableResultUrl(
  origin: string,
  pathname: string,
  resultType: PotatoTypeId
): string {
  const cleanOrigin = origin.replace(/\/$/, '');
  const cleanPath = pathname || '/';
  return `${cleanOrigin}${cleanPath}${buildQuizHash(resultType)}`;
}

export function getQuizProgressPercent(
  questionIndex: number,
  totalQuestions = QUIZ_QUESTIONS.length
): number {
  if (totalQuestions <= 1) return 100;
  const clamped = Math.max(0, Math.min(questionIndex, totalQuestions - 1));
  return Math.round(((clamped + 1) / totalQuestions) * 100);
}
