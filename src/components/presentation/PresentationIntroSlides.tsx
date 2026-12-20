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

              {/* 4명: 하늘색 안 보여서 못 남는다 */}
              <div className="flex flex-col items-center gap-2.5">
                <div className="flex items-center gap-2 sm:gap-3">
                  {[0, 1, 2, 3].map((i) => (
                    <PersonIcon key={`sky-${i}`} color="#4A9AD4" />
                  ))}
                </div>
                <span className="font-display text-sm sm:text-base text-[#1E6296]">
                  있어도 안 보여서 못 남는다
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

          {/* 오른쪽: 안 보여서 못 남는다 (진하게 강조) */}
          <Reveal delayMs={150} className="md:col-span-7 flex">
            <article
              data-testid="interview-highlight-card"
              className="w-full rounded-[14px] bg-[#EBF6FD] border-3 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] p-6 sm:p-8 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl sm:text-3xl text-[#1A4B73]">
                  있어도 안 보여서 못 남는다 (4명)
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
export function SurveySlide() {
  return (
    <section
      id="survey"
      data-slide-section="true"
      aria-label="③-2 설문"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 short:py-4! bg-[#FAF6EC] text-[#3A2A20] border-t-2 border-[#3A2A20]/12"
    >
      <div className="max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] w-full mx-auto px-4 sm:px-6 space-y-6 sm:space-y-7 short:space-y-3!">
        <Reveal className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <p className="tape-label">
                ③-2 설문
              </p>
              <StageTrail stage="공감화" />
            </div>
            <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">
              설문 41명
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5B493E]">
            졸업 후 춘천에 남을 생각 · 평균 3.0/5
          </p>
        </Reveal>

        {/* 위: 반반 막대 (17명 / 7명 / 17명) */}
        <Reveal delayMs={50}>
          <div className="rounded-[14px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm sm:text-base font-display">
              <span className="text-[#3D7D47]">그렇다 17명 (41%)</span>
              <span className="text-[#5B493E]">보통 7명 (17%)</span>
              <span className="text-[#C45C3B]">아니다 17명 (41%)</span>
            </div>
            <div className="flex h-9 sm:h-10 w-full rounded-2xl overflow-hidden border-2 border-[#3A2A20] tabular-nums font-display text-sm sm:text-base">
              <div
                className="bg-[#3D7D47] text-[#FFFDF7] flex items-center justify-center"
                style={{ width: '41.5%' }}
              >
                17명
              </div>
              <div
                className="bg-[#CFC9C0] text-[#3A2A20] flex items-center justify-center text-xs sm:text-sm"
                style={{ width: '17%' }}
              >
                7명
              </div>
              <div
                className="bg-[#C45C3B] text-[#FFFDF7] flex items-center justify-center"
                style={{ width: '41.5%' }}
              >
                17명
              </div>
            </div>
          </div>
        </Reveal>

        {/* 가운데 가장 크게: 41명 중 30명 */}
        <Reveal delayMs={90}>
          <div className="px-2 py-1 sm:py-2 flex flex-col md:flex-row items-center gap-5 sm:gap-9 text-center md:text-left">
            <div className="stamp stamp-in text-6xl sm:text-7xl tabular-nums leading-none shrink-0 px-4 py-2">
              30명
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-2xl sm:text-3xl lg:text-4xl leading-snug text-[#3A2A20]">
                최근 6개월 동안 춘천·강원 공고를 한 번도 찾아본 적 없다
              </p>
              <p className="text-base sm:text-lg text-[#5B493E]">
                (41명 중 30명, 73%)
              </p>
            </div>
          </div>
        </Reveal>

        {/* 가로 막대 2개 + 안 찾은 이유 순위 */}
        <Reveal
          delayMs={130}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          <div className="lg:col-span-7 rounded-[14px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] p-5 sm:p-6 space-y-4 flex flex-col justify-center">
            <div>
              <div className="flex items-baseline justify-between gap-2 font-display text-base sm:text-lg">
                <span>정보가 흩어져 찾기 어렵다</span>
                <span className="text-2xl text-[#3A2A20] tabular-nums">25명 <span className="text-base text-[#5B493E]">(61%)</span></span>
              </div>
              <div className="mt-1.5 h-4 rounded-full bg-[#EFE7D5] border border-[#3A2A20]/25 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#E8C284]"
                  style={{ width: '61%' }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2 font-display text-base sm:text-lg">
                <span>내 직무에 맞는 춘천 공고를 찾기 어렵다</span>
                <span className="text-2xl text-[#3D7D47] tabular-nums">26명 <span className="text-base text-[#5B493E]">(63%)</span></span>
              </div>
              <div className="mt-1.5 h-4 rounded-full bg-[#EFE7D5] border border-[#3A2A20]/25 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#3D7D47]"
                  style={{ width: '63%' }}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[14px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] p-5 sm:p-6 flex flex-col justify-center gap-3">
            <p className="text-sm font-medium text-[#5B493E]">안 찾은 이유 순위</p>
            <ol className="space-y-2.5 font-display text-lg sm:text-xl text-[#3A2A20]">
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-[#3D7D47] text-[#FFFDF7] border-2 border-[#3A2A20] flex items-center justify-center text-sm shrink-0">
                  1위
                </span>
                <span>&ldquo;아직 준비 단계&rdquo;</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-[#E8C284] text-[#3A2A20] border-2 border-[#3A2A20] flex items-center justify-center text-sm shrink-0">
                  2위
                </span>
                <span>&ldquo;어디서 봐야 할지 몰라서&rdquo;</span>
              </li>
            </ol>
          </div>
        </Reveal>

        {/* 맨 아래 강조 띠 */}
        <Reveal delayMs={160}>
          <div className="text-center">
            <p className="hand-note text-3xl sm:text-4xl lg:text-[2.4rem] text-[#3A2A20]">
              <span className="marker">일자리를 만들 수는 없지만, 있는 기회가 안 보이는 건 앱으로 풀 수 있다</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
