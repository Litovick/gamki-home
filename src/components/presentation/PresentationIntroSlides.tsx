import { Reveal } from '../Reveal';
import { getRevealDelay } from '../../utils/revealLogic';
import StageTrail from './StageTrail';
import { SproutPotatoBadge, TEAM_MEMBERS } from '../ProjectInfoSection';

/** 오프닝 하늘에 흩어 둔 반짝이 별 (x%, y%, 크기px, 늦게 시작 s) */
const OPENING_STARS = [
  [8, 18, 14, 0],
  [18, 62, 10, 1.1],
  [27, 30, 8, 0.5],
  [74, 22, 12, 0.8],
  [84, 58, 16, 0.2],
  [92, 34, 9, 1.4],
  [64, 78, 8, 1.9],
  [36, 84, 10, 2.3],
] as const;

/**
 * ① 오프닝 (#stay): 팀 소개 표지
 */
export function StaySlide() {
  return (
    <section
      id="stay"
      data-slide-section="true"
      aria-label="① 오프닝"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] relative overflow-hidden flex flex-col justify-center py-14 sm:py-16 lg:py-8 short:py-4! bg-[#1F2D52] text-[#FFFDF7] border-t-2 border-[#3A2A20]/25"
    >
      {/* 반짝이 별 */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {OPENING_STARS.map(([x, y, size, delay]) => (
          <svg
            key={`${x}-${y}`}
            viewBox="0 0 20 20"
            width={size}
            height={size}
            className="absolute star-twinkle"
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s` }}
          >
            <path
              d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0 Z"
              fill="#FFE9A8"
            />
          </svg>
        ))}
      </div>

      <div className="relative max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] w-full mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        <Reveal>
          <p className="tape-label">① 오프닝</p>
        </Reveal>

        {/* 팀 주제: 인사하는 감자 + 앱 이름 */}
        <Reveal
          delayMs={60}
          className="mt-4 sm:mt-5 flex flex-col lg:flex-row items-center justify-center gap-3 lg:gap-8"
        >
          <div className="relative flex flex-col items-center">
            <div className="opening-bubble relative mb-1 rounded-full bg-[#FFFDF7] text-[#3A2A20] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] px-4 py-1 font-display text-base sm:text-lg">
              안녕하세요!
              <span
                aria-hidden="true"
                className="absolute left-1/2 -bottom-[9px] -translate-x-1/2 w-4 h-4 rotate-45 bg-[#FFFDF7] border-r-2 border-b-2 border-[#3A2A20]"
              />
            </div>
            <img
              src="/mascot/happy.webp"
              alt="인사하는 감자"
              draggable={false}
              className="opening-hop w-24 h-24 sm:w-28 sm:h-28 lg:w-[clamp(7rem,15vh,10rem)] lg:h-[clamp(7rem,15vh,10rem)] object-contain select-none"
            />
            <span
              aria-hidden="true"
              className="opening-hop-shadow -mt-2 w-16 sm:w-20 h-3 rounded-[50%] bg-[#0C1224]/45"
            />
          </div>
          <div className="flex flex-col items-center lg:items-start">
            <h2 className="font-display text-5xl sm:text-7xl lg:text-[clamp(4.5rem,10vh,7.5rem)] leading-[1.05] text-[#FFFDF7] drop-shadow-[0_3px_0_rgba(20,28,52,0.45)]">
              감자 키우기
            </h2>
            <p className="mt-2 text-lg sm:text-xl lg:text-[clamp(1.25rem,2.6vh,1.75rem)] text-[#FFFDF7]/85">
              춘천 대학생 진로 기록 앱
            </p>
          </div>
        </Reveal>

        {/* 팀 정보: 팀 번호 · 팀 이름 */}
        <Reveal delayMs={120} className="mt-6 sm:mt-8 lg:mt-[clamp(1.5rem,4vh,3rem)]">
          <p className="inline-flex items-center gap-3 -rotate-1 rounded-2xl bg-[#F4C95D] text-[#3A2A20] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] px-5 py-1.5 font-display text-2xl sm:text-3xl lg:text-[clamp(1.75rem,3.6vh,2.5rem)]">
            <span>4조</span>
            <span aria-hidden="true" className="w-px self-stretch bg-[#3A2A20]/30" />
            <span>시향하고가세요</span>
          </p>
        </Reveal>

        {/* 팀원 이름표: 유형 감자가 하나씩 들고 인사 */}
        <Reveal delayMs={180} className="mt-5 sm:mt-6 w-full">
          <ul
            aria-label="팀원"
            className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 lg:gap-5 max-w-5xl mx-auto"
          >
            {TEAM_MEMBERS.map((member, i) => {
              const iconSize =
                'w-12 h-12 sm:w-14 sm:h-14 lg:w-[clamp(3.5rem,7vh,4.5rem)] lg:h-[clamp(3.5rem,7vh,4.5rem)]';
              return (
                <li
                  key={member.studentId}
                  className={`flex flex-col items-center ${i === TEAM_MEMBERS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
                >
                  {/* 22학번은 썩은 감자 픽셀 아트, 나머지는 새싹 감자 */}
                  <span
                    aria-hidden="true"
                    className={`opening-wave relative z-10 -mb-3 flex items-center justify-center ${iconSize}`}
                    style={{ animationDelay: `${i * 0.18}s` }}
                  >
                    {member.isClass22 ? (
                      <img
                        src="/rotten_potato.png"
                        alt=""
                        draggable={false}
                        className="w-full h-full object-contain select-none pixel-art"
                      />
                    ) : (
                      <SproutPotatoBadge className="w-full h-full" />
                    )}
                  </span>
                  <div className="w-full max-w-[14rem] rounded-[14px] bg-[#FFFDF7] text-[#3A2A20] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] px-3 pt-4 pb-2.5">
                    <p className="font-display text-2xl sm:text-[1.7rem] lg:text-[clamp(1.75rem,3.4vh,2.4rem)] leading-tight">
                      {member.name}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm lg:text-[clamp(0.85rem,1.5vh,1.05rem)] text-[#5B493E] leading-snug">
                      {member.major}
                      {/* 입학 학번만: 22학번(고학번)은 굵게 */}
                      <span
                        className={`block tabular-nums ${member.isClass22 ? 'font-bold text-[#2E1D14]' : ''}`}
                      >
                        {member.studentId.slice(2, 4)}학번
                      </span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * ② 춘천 회전문 (#revolving)
 */
export function RevolvingSlide() {
  return (
    <section
      id="revolving"
      data-slide-section="true"
      aria-label="② 춘천 회전문"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 short:py-4! bg-[#FAF6EC] text-[#3A2A20] border-t-2 border-[#3A2A20]/12"
    >
      <div className="max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] w-full mx-auto px-4 sm:px-6">
        <Reveal className="space-y-2 mb-8 sm:mb-10 short:mb-5!">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">
              ② 춘천 회전문
            </p>
            <StageTrail stage="공감화" detail="배경 조사" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">
            춘천 내 대학에 입학한 후, 졸업 후 떠남
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* 왼쪽: 회전문 SVG */}
          <Reveal
            delayMs={60}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="h-full rounded-[14px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] p-6 sm:p-8 flex flex-col items-center justify-center">
              <svg
                viewBox="0 0 360 360"
                className="w-full max-w-[320px] h-auto"
                role="img"
                aria-label="입학 화살표가 들어가고 졸업 화살표가 나오는 춘천 회전문 그림"
              >
                <defs>
                  <marker
                    id="rev-arrow-in"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#3D7D47" />
                  </marker>
                  <marker
                    id="rev-arrow-out"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#C45C3B" />
                  </marker>
                </defs>

                {/* 바깥 원형 회전문 외벽 (상단/하단 출입구 열린 호) */}
                <circle
                  cx="180"
                  cy="180"
                  r="102"
                  fill="#F6F0E1"
                  stroke="none"
                />
                <path
                  d="M 105 110 A 102 102 0 0 0 105 250"
                  fill="none"
                  stroke="#3A2A20"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M 255 110 A 102 102 0 0 1 255 250"
                  fill="none"
                  stroke="#3A2A20"
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* 회전문 4날개 */}
                <g stroke="#3A2A20" strokeWidth="6.5" strokeLinecap="round">
                  <line x1="180" y1="90" x2="180" y2="270" />
                  <line x1="90" y1="180" x2="270" y2="180" />
                </g>

                {/* 중앙 기둥 */}
                <circle
                  cx="180"
                  cy="180"
                  r="20"
                  fill="#E8C284"
                  stroke="#3A2A20"
                  strokeWidth="6"
                />

                {/* 입학 화살표 (왼쪽 아래 → 안쪽으로 회전 진입) */}
                <path
                  d="M 44 268 C 72 222, 102 130, 148 118"
                  fill="none"
                  stroke="#3D7D47"
                  strokeWidth="7"
                  strokeLinecap="round"
                  markerEnd="url(#rev-arrow-in)"
                />
                <rect
                  x="16"
                  y="274"
                  width="82"
                  height="40"
                  rx="14"
                  fill="#3D7D47"
                  stroke="#3A2A20"
                  strokeWidth="3.5"
                />
                <text
                  x="57"
                  y="301"
                  textAnchor="middle"
                  fill="#FFFDF7"
                  fontFamily="Jua, sans-serif"
                  fontSize="21"
                >
                  입학
                </text>

                {/* 졸업 화살표 (안쪽에서 → 오른쪽 위로 빠져나감) */}
                <path
                  d="M 212 118 C 254 134, 276 206, 306 254"
                  fill="none"
                  stroke="#C45C3B"
                  strokeWidth="7"
                  strokeLinecap="round"
                  markerEnd="url(#rev-arrow-out)"
                />
                <rect
                  x="262"
                  y="274"
                  width="82"
                  height="40"
                  rx="14"
                  fill="#C45C3B"
                  stroke="#3A2A20"
                  strokeWidth="3.5"
                />
                <text
                  x="303"
                  y="301"
                  textAnchor="middle"
                  fill="#FFFDF7"
                  fontFamily="Jua, sans-serif"
                  fontSize="21"
                >
                  졸업
                </text>

                {/* 상단 라벨 */}
                <text
                  x="180"
                  y="44"
                  textAnchor="middle"
                  fill="#3A2A20"
                  fontFamily="Jua, sans-serif"
                  fontSize="22"
                >
                  춘천
                </text>
              </svg>
            </div>
          </Reveal>

          {/* 오른쪽: 숫자 카드 3장 */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4 short:gap-2! rounded-[14px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] px-5 py-4 sm:px-7 sm:py-5 short:py-3! notebook-lines">
            {/* 카드 1: 수도권 취업 vs 강원에 남음 */}
            <Reveal delayMs={getRevealDelay(1)}>
              <article className="pb-4 short:pb-2! border-b-2 border-dashed border-[#3A2A20]/20 space-y-3">
                <div className="space-y-2.5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 text-base sm:text-lg font-display">
                      <span>수도권 취업</span>
                      <span className="text-2xl sm:text-3xl text-[#C45C3B] tabular-nums">
                        63.6%
                      </span>
                    </div>
                    <div className="mt-1 h-4 w-full rounded-full bg-[#EFE7D5] border border-[#3A2A20]/25 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#C45C3B]"
                        style={{ width: '63.6%' }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2 text-base sm:text-lg font-display">
                      <span>
                        강원에 남음{' '}
                        <span className="text-sm sm:text-base font-normal text-[#5B493E]">
                          (전국 최저 수준)
                        </span>
                      </span>
                      <span className="text-2xl sm:text-3xl text-[#3D7D47] tabular-nums">
                        24.1%
                      </span>
                    </div>
                    <div className="mt-1 h-4 w-full rounded-full bg-[#EFE7D5] border border-[#3A2A20]/25 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#3D7D47]"
                        style={{ width: '24.1%' }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-1 space-y-0.5">
                  <p className="text-sm sm:text-base text-[#3A2A20]">
                    도내 일반대 졸업 취업자 기준
                  </p>
                  <p className="text-xs text-[#5B493E]">
                    2021년 졸업자, KEDI(한국교육개발원) 분석, 강원일보 2024.1.17
                  </p>
                </div>
              </article>
            </Reveal>

            {/* 카드 2: 68.5% */}
            <Reveal delayMs={getRevealDelay(2)}>
              <article className="pb-4 short:pb-2! border-b-2 border-dashed border-[#3A2A20]/20 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                <div className="font-display text-4xl sm:text-5xl text-[#3A2A20] tabular-nums shrink-0 marker">
                  68.5%
                </div>
                <div className="space-y-1">
                  <p className="font-display text-lg sm:text-xl text-[#3A2A20]">
                    강원도에 살고 싶지 않은 이유 1위는 일자리 부족
                  </p>
                  <p className="text-xs text-[#5B493E]">
                    2025 강원 청년 실태조사
                  </p>
                </div>
              </article>
            </Reveal>

            {/* 카드 3: 43.6% + 평균임금 막대 */}
            <Reveal delayMs={getRevealDelay(3)}>
              <article className="space-y-3.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5">
                  <span className="font-display text-4xl sm:text-5xl text-[#3A2A20] tabular-nums shrink-0 marker">
                    43.6%
                  </span>
                  <p className="font-display text-lg sm:text-xl text-[#3A2A20]">
                    강원 비정규직 비율 전국 1위
                  </p>
                </div>

                <div className="pt-2 border-t border-dashed border-[#3A2A20]/20 space-y-2">
                  <p className="text-xs font-medium text-[#5B493E]">평균임금</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <div className="flex justify-between text-sm font-display">
                        <span>강원</span>
                        <span className="tabular-nums text-[#3A2A20]">
                          267만 원
                        </span>
                      </div>
                      <div className="mt-1 h-3.5 rounded-full bg-[#EFE7D5] border border-[#3A2A20]/20 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#E8C284]"
                          style={{ width: `${(267 / 360) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm font-display">
                        <span>수도권</span>
                        <span className="tabular-nums text-[#3A2A20]">
                          346만 원
                        </span>
                      </div>
                      <div className="mt-1 h-3.5 rounded-full bg-[#EFE7D5] border border-[#3A2A20]/20 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#3A2A20]"
                          style={{ width: `${(346 / 360) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function PersonIcon({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 40 52"
      aria-hidden="true"
      className="w-8 h-10 sm:w-10 sm:h-13 lg:w-11 lg:h-14"
    >
      <circle
        cx="20"
        cy="13"
        r="8.5"
        fill={color}
        stroke="#3A2A20"
        strokeWidth="2.8"
      />
      <path
        d="M6 46 C6 33 12 27 20 27 C28 27 34 33 34 46 Z"
        fill={color}
        stroke="#3A2A20"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const QUESTION_CARD =
  'rounded-[14px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] p-5 sm:p-6 short:p-4!';

/** 인터뷰에서 물은 것 (팀 FigJam '인터뷰 질문' 그대로, 말투만 정리) */
const INTERVIEW_QUESTIONS = [
  { topic: '하고 싶은 일', text: '전공과 학년이 어떻게 되시고, 졸업하면 무슨 일을 하고 싶으신가요?' },
  { topic: '취업 준비 경험', text: '취업 준비하면서 어떤 걸 해 보셨고, 정보는 주로 어디서 찾아보셨나요? 춘천 공고도 찾아보셨나요?' },
  { topic: '막막했던 순간', text: '가장 최근에 지원했던 곳에서 가장 막막했던 순간은 언제였나요?' },
  { topic: '춘천에 대한 생각', text: '졸업 후 춘천이나 강원도에 계속 머물 생각이 있으신가요? 그 이유는 무엇인가요?' },
  { topic: '하고 싶은 말', text: '춘천에서 취업을 준비하면서 느꼈던 점이나 바라는 점이 있나요?' },
] as const;

/** 설문 20문항을 주제별로 묶은 것. key: 다음 장 설문 결과에서 보여 주는 문항 */
const SURVEY_QUESTIONS: readonly { no: string; topic: string; text: string; key?: boolean }[] = [
  { no: '1~4', topic: '기본 정보', text: '학교, 학년, 전공 계열, 출신 지역' },
  { no: '5~7', topic: '졸업 후 계획', text: '계획, 일하고 싶은 지역, 고른 이유' },
  { no: '8~10', topic: '정보 탐색', text: '정보를 얻는 곳, 찾기 어려운 정도, 막막했던 순간', key: true },
  { no: '11~13', topic: '춘천 공고', text: '최근 6개월 안에 춘천·강원 소재 기업의 채용공고를 찾아본 적 있으신가요? (있다면 어디서, 없다면 이유)', key: true },
  { no: '14~15', topic: '춘천 취업 의향', text: '졸업 후 춘천에서 일할 의향이 있으신가요? 결정하는 데 중요한 조건은 무엇인가요?', key: true },
  { no: '16~19', topic: '춘천 일자리 평가', text: '원하는 직무, 정규직, 급여, 경력 쌓기' },
  { no: '20', topic: '자유 의견', text: '진로·구직을 준비하며 가장 불편했던 점' },
];

/**
 * ③ 조사 질문 (#questions): 인터뷰 5가지, 설문 20문항
 */
export function QuestionsSlide() {
  return (
    <section
      id="questions"
      data-slide-section="true"
      aria-label="③ 조사 질문"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 short:py-4! bg-[#FAF6EC] text-[#3A2A20] border-t-2 border-[#3A2A20]/12"
    >
      <div className="max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] w-full mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8 lg:space-y-6 short:space-y-3!">
        <Reveal className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">③ 조사 질문</p>
            <StageTrail stage="공감화" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl short:text-4xl! text-[#3A2A20]">
            인터뷰와 설문에서 물은 것
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          <Reveal delayMs={50} className="flex">
            <div className={`${QUESTION_CARD} w-full flex flex-col gap-4 short:gap-2!`}>
              <h3 className="font-display text-2xl sm:text-3xl short:text-2xl!">
                인터뷰 <span className="text-lg sm:text-xl text-[#5B493E]">11명 · 질문 5개</span>
              </h3>
              <ol className="flex-1 flex flex-col justify-between gap-3.5 short:gap-1.5!">
                {INTERVIEW_QUESTIONS.map((q, i) => (
                  <li key={q.topic} className="flex gap-3.5">
                    <span className="mt-0.5 size-8 rounded-xl bg-[#4A9AD4] text-[#FFFDF7] border-2 border-[#3A2A20] grid place-items-center font-display text-base shrink-0">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-display text-lg sm:text-xl leading-snug">{q.topic}</p>
                      <p className="text-base sm:text-lg short:text-base! leading-snug text-[#4A3B31] break-keep">{q.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="flex">
            <div className={`${QUESTION_CARD} w-full flex flex-col gap-4 short:gap-2!`}>
              <h3 className="font-display text-2xl sm:text-3xl short:text-2xl!">
                설문 <span className="text-lg sm:text-xl text-[#5B493E]">41명 · 20문항</span>
              </h3>
              <ul className="flex-1 flex flex-col justify-between gap-1.5 short:gap-0!">
                {SURVEY_QUESTIONS.map((q) => (
                  <li
                    key={q.no}
                    className={`flex gap-3.5 rounded-xl px-2.5 py-1.5 short:py-1! ${q.key ? 'bg-[#E8C284]/35' : ''}`}
                  >
                    <span className="w-16 shrink-0 whitespace-nowrap font-display text-lg sm:text-xl leading-snug tabular-nums text-[#3D7D47]">
                      {q.no}
                    </span>
                    <div className={q.key ? '' : 'sm:flex sm:flex-wrap sm:items-baseline sm:gap-x-3'}>
                      <p className="font-display text-lg sm:text-xl leading-snug">{q.topic}</p>
                      <p className="text-base sm:text-lg short:text-base! leading-snug text-[#4A3B31] break-keep">{q.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * ③-1 인터뷰 (#interview)
 */
export function InterviewSlide() {
  return (
    <section
      id="interview"
      data-slide-section="true"
      aria-label="③-1 인터뷰"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 short:py-4! bg-[#FFFDF7] text-[#3A2A20] border-t-2 border-[#3A2A20]/12"
    >
      <div className="max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] w-full mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10 short:space-y-5!">
        <Reveal className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">
              ③-1 인터뷰
            </p>
            <StageTrail stage="공감화" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">
            춘천이 싫어서 떠나는 사람은 없었다
          </h2>
          <p className="text-lg sm:text-2xl text-[#5B493E]">
            춘천 대학생 인터뷰 11명 (4학년 9명, 3학년 2명)
          </p>
        </Reveal>

        {/* 사람 아이콘 11명 한 줄 */}
        <Reveal delayMs={60}>
          <div className="rounded-[14px] bg-[#FAF6EC] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] p-5 sm:p-7">
            <div className="flex flex-wrap lg:flex-nowrap items-start justify-center lg:justify-between gap-6">
              {/* 4명: 주황 없어서 못 남는다 */}
              <div className="flex flex-col items-center gap-2.5">
                <div className="flex items-center gap-2 sm:gap-3">
                  {[0, 1, 2, 3].map((i) => (
                    <PersonIcon key={`orange-${i}`} color="#E88B44" />
                  ))}
                </div>
                <span className="font-display text-sm sm:text-base text-[#A85316]">
                  일자리가 없어서 못 남는다
                </span>
              </div>

              {/* 4명: 하늘색 어디서 찾을지 몰라서 못 남는다 */}
              <div className="flex flex-col items-center gap-2.5">
                <div className="flex items-center gap-2 sm:gap-3">
                  {[0, 1, 2, 3].map((i) => (
                    <PersonIcon key={`sky-${i}`} color="#4A9AD4" />
                  ))}
                </div>
                <span className="font-display text-sm sm:text-base text-[#1E6296]">
                  어디서 찾을지 몰라서 못 남는다
                </span>
              </div>

              {/* 3명: 회색 아직 정하지 못함 */}
              <div className="flex flex-col items-center gap-2.5">
                <div className="flex items-center gap-2 sm:gap-3">
                  {[0, 1, 2].map((i) => (
                    <PersonIcon key={`gray-${i}`} color="#C4BCB4" />
                  ))}
                </div>
                <span className="font-display text-sm sm:text-base text-[#8A796D]">
                  아직 정하지 못했다
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 두 갈래 설명 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* 왼쪽: 없어서 못 남는다 */}
          <Reveal delayMs={100} className="md:col-span-5 flex">
            <article className="w-full rounded-[14px] bg-[#FAF6EC]/85 border-2 border-[#3A2A20]/45 p-6 sm:p-7 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="font-display text-sm text-[#A85316]">이유 1</p>
                <h3 className="font-display text-2xl sm:text-3xl text-[#3A2A20]/85">
                  일자리가 없어서 못 남는다 (4명)
                </h3>
              </div>
              <p className="text-lg sm:text-xl text-[#4A3B31] leading-relaxed">
                원하는 분야의 공고도, 갈 대학원도 춘천에 없다
              </p>
            </article>
          </Reveal>

          {/* 오른쪽: 어디서 찾을지 몰라서 못 남는다 (진하게 강조) */}
          <Reveal delayMs={150} className="md:col-span-7 flex">
            <article
              data-testid="interview-highlight-card"
              className="w-full rounded-[14px] bg-[#EBF6FD] border-3 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] p-6 sm:p-8 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl sm:text-3xl text-[#1A4B73]">
                  어디서 찾을지 몰라서 못 남는다 (4명)
                </h3>
                <span className="font-display text-sm sm:text-base text-[#5B493E]">
                  감자 키우기가 푸는 문제
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <blockquote className="relative m-0 rounded-2xl bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] px-5 py-4">
                  <p className="font-display text-lg sm:text-xl text-[#3A2A20] leading-snug">
                    &ldquo;정보가 파편화돼 있고 설명회도 없음&rdquo;
                  </p>
                </blockquote>
                <blockquote className="relative m-0 rounded-2xl bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] px-5 py-4">
                  <p className="font-display text-lg sm:text-xl text-[#3A2A20] leading-snug">
                    &ldquo;춘천 공고는 안 찾고 서울에서 준비&rdquo;
                  </p>
                </blockquote>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * ③-2 설문 (#survey)
 */
const SURVEY_CARD =
  'rounded-[14px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] p-5 sm:p-6';
const SURVEY_Q = 'inline-block rounded-full bg-[#3A2A20] px-2.5 py-0.5 mr-2 font-display text-xs sm:text-sm text-[#FFFDF7] align-middle';

/** 찾기 어렵다고 답한 학생 수 (41명 중) */
const SURVEY_HARD = [
  { label: '정보가 흩어져 있어 찾기 어렵다', count: 25, color: 'bg-[#E8C284]', text: 'text-[#3A2A20]' },
  { label: '내 직무에 맞는 춘천 공고를 찾기 어렵다', count: 26, color: 'bg-[#3D7D47]', text: 'text-[#3D7D47]' },
] as const;

/**
 * ③-2 설문 (#survey). 대본 순서대로: 질문 1(남을 생각) → 질문 2(공고를 찾아봤나, 30명) → 안 찾은 이유 → 찾기 어려운 점
 */
export function SurveySlide() {
  return (
    <section
      id="survey"
      data-slide-section="true"
      aria-label="③-2 설문"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 short:py-4! bg-[#FAF6EC] text-[#3A2A20] border-t-2 border-[#3A2A20]/12"
    >
      <div className="max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] w-full mx-auto px-4 sm:px-6 space-y-5 sm:space-y-6 short:space-y-3!">
        <Reveal>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">③-2 설문</p>
            <StageTrail stage="공감화" />
          </div>
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">설문 41명</h2>
            <p className="text-base sm:text-lg text-[#5B493E]">
              응답자 41명 중 36명이 1~3학년이라, 졸업 전 재학생으로 초점을 좁혔다
            </p>
          </div>
        </Reveal>

        {/* 질문 1: 졸업 후 춘천에 남을 생각 */}
        <Reveal delayMs={50}>
          <div className={`${SURVEY_CARD} space-y-3`}>
            <p className="font-display text-lg sm:text-2xl short:text-xl! text-[#3A2A20]">
              <span className={SURVEY_Q}>14번</span>
              졸업 후 춘천에서 일할 의향이 있으신가요?
            </p>
            <div className="flex h-11 sm:h-12 w-full rounded-2xl overflow-hidden border-2 border-[#3A2A20] tabular-nums font-display text-sm sm:text-lg">
              <div className="bg-[#3D7D47] text-[#FFFDF7] flex items-center justify-center" style={{ width: '41.5%' }}>
                그렇다 17명
              </div>
              <div className="bg-[#CFC9C0] text-[#3A2A20] flex items-center justify-center text-xs sm:text-base text-center leading-tight" style={{ width: '17%' }}>
                보통 7명
              </div>
              <div className="bg-[#C45C3B] text-[#FFFDF7] flex items-center justify-center" style={{ width: '41.5%' }}>
                아니다 17명
              </div>
            </div>
          </div>
        </Reveal>

        {/* 질문 2: 공고를 찾아봤나 + 안 찾은 이유 */}
        <Reveal delayMs={90} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className={`${SURVEY_CARD} lg:col-span-7 space-y-3`}>
            <p className="font-display text-lg sm:text-2xl short:text-xl! text-[#3A2A20]">
              <span className={SURVEY_Q}>11번</span>
              최근 6개월 안에 춘천·강원 공고를 찾아본 적 있으신가요?
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-7">
              <div className="stamp stamp-in text-6xl sm:text-7xl tabular-nums leading-none shrink-0 px-4 py-2">30명</div>
              <p className="font-display text-2xl sm:text-3xl leading-snug text-[#3A2A20]">
                한 번도 없다
                <span className="block font-sans text-base sm:text-lg text-[#5B493E]">41명 중 30명</span>
              </p>
            </div>
          </div>

          <div className={`${SURVEY_CARD} lg:col-span-5 flex flex-col justify-center gap-3`}>
            <p className="font-display text-lg sm:text-2xl short:text-xl! text-[#3A2A20]">안 찾아본 이유</p>
            <ol className="space-y-2.5 font-display text-lg sm:text-2xl short:text-xl! text-[#3A2A20]">
              <li className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#3D7D47] text-[#FFFDF7] border-2 border-[#3A2A20] flex items-center justify-center text-sm shrink-0">1위</span>
                <span>&ldquo;아직 준비 단계라서&rdquo;</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#E8C284] text-[#3A2A20] border-2 border-[#3A2A20] flex items-center justify-center text-sm shrink-0">2위</span>
                <span>&ldquo;어디서 봐야 할지 몰라서&rdquo;</span>
              </li>
            </ol>
          </div>
        </Reveal>

        {/* 찾기 어렵다고 답한 학생 수 */}
        <Reveal delayMs={130}>
          <div className={`${SURVEY_CARD} space-y-3`}>
            <p className="font-display text-lg sm:text-2xl short:text-xl! text-[#3A2A20]">찾기 어렵다고 답한 학생</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              {SURVEY_HARD.map((row) => (
                <div key={row.label}>
                  <div className="flex items-baseline justify-between gap-2 font-display text-base sm:text-lg">
                    <span>{row.label}</span>
                    <span className={`text-2xl tabular-nums ${row.text}`}>{row.count}명</span>
                  </div>
                  <div className="mt-1.5 h-4 rounded-full bg-[#EFE7D5] border border-[#3A2A20]/25 overflow-hidden">
                    <div className={`h-full rounded-full ${row.color}`} style={{ width: `${(row.count / 41) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
