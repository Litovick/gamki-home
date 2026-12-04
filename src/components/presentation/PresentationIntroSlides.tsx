import { useState } from 'react';
import { Reveal } from '../Reveal';
import { getRevealDelay } from '../../utils/revealLogic';

/**
 * ① 오프닝 (#stay)
 */
export function StaySlide() {
  const [stayCount, setStayCount] = useState(0);
  const [leaveCount, setLeaveCount] = useState(0);

  return (
    <section
      id="stay"
      data-slide-section="true"
      aria-label="① 오프닝"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 bg-gradient-to-b from-[#1A2747] via-[#21325A] to-[#1A2747] text-[#FFFDF7] border-t-2 border-[#3A2A20]/25"
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        <Reveal className="space-y-3 sm:space-y-4">
          <p className="font-display text-base sm:text-lg text-[#9BE09E] tracking-wide">
            ① 오프닝
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.15] text-[#FFFDF7] drop-shadow-[0_3px_0_rgba(20,28,52,0.45)]">
            졸업하면, 춘천에 남을 건가요?
          </h2>
        </Reveal>

        {/* 표지판 카드 + 가운데 무표정 감자 */}
        <Reveal
          delayMs={80}
          className="mt-10 sm:mt-14 w-full grid grid-cols-1 md:grid-cols-12 items-center gap-6 lg:gap-8"
        >
          {/* 남는다 표지판 */}
          <div className="md:col-span-4 order-2 md:order-1">
            <button
              type="button"
              data-testid="stay-vote-btn"
              onClick={() => setStayCount((c) => c + 1)}
              aria-label={`남는다 선택 (현재 ${stayCount}명)`}
              className="group w-full rounded-[28px] bg-[#FFFDF7] hover:bg-[#EDF6E3] active:translate-y-1 border-3 border-[#3A2A20] shadow-[0_7px_0_#3A2A20] px-6 py-7 sm:py-9 flex items-center justify-between gap-4 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#9BE09E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F2F54]"
            >
              <div className="text-left">
                <span className="block text-sm font-medium text-[#3D7D47]">
                  춘천
                </span>
                <span className="block font-display text-3xl sm:text-4xl text-[#3A2A20] mt-0.5">
                  남는다
                </span>
              </div>
              <span
                data-testid="stay-vote-count"
                className="min-w-[72px] sm:min-w-[84px] px-4 py-2 rounded-2xl bg-[#3D7D47] text-[#FFFDF7] border-2 border-[#3A2A20] font-display text-3xl sm:text-5xl tabular-nums text-center group-hover:scale-105 transition-transform"
              >
                {stayCount}
              </span>
            </button>
          </div>

          {/* 가운데 무표정 감자 */}
          <div className="md:col-span-4 order-1 md:order-2 flex flex-col items-center justify-center">
            <div className="w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full bg-[#FFFDF7]/10 border-2 border-[#FFFDF7]/20 flex items-center justify-center p-4">
              <img
                src="/mascot/neutral.webp"
                alt="무표정 감자"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-full object-contain drop-shadow-[0_10px_18px_rgba(12,18,36,0.45)] select-none"
              />
            </div>
          </div>

          {/* 떠난다 표지판 */}
          <div className="md:col-span-4 order-3">
            <button
              type="button"
              data-testid="leave-vote-btn"
              onClick={() => setLeaveCount((c) => c + 1)}
              aria-label={`떠난다 선택 (현재 ${leaveCount}명)`}
              className="group w-full rounded-[28px] bg-[#FFFDF7] hover:bg-[#FAF1E4] active:translate-y-1 border-3 border-[#3A2A20] shadow-[0_7px_0_#3A2A20] px-6 py-7 sm:py-9 flex items-center justify-between gap-4 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#E8C284] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F2F54]"
            >
              <div className="text-left">
                <span className="block text-sm font-medium text-[#8C5A2B]">
                  수도권 · 타지역
                </span>
                <span className="block font-display text-3xl sm:text-4xl text-[#3A2A20] mt-0.5">
                  떠난다
                </span>
              </div>
              <span
                data-testid="leave-vote-count"
                className="min-w-[72px] sm:min-w-[84px] px-4 py-2 rounded-2xl bg-[#3A2A20] text-[#FFFDF7] border-2 border-[#3A2A20] font-display text-3xl sm:text-5xl tabular-nums text-center group-hover:scale-105 transition-transform"
              >
                {leaveCount}
              </span>
            </button>
          </div>
        </Reveal>

        <Reveal delayMs={140} className="mt-10 sm:mt-14">
          <p className="text-sm sm:text-base text-[#FFFDF7]/75 tracking-wide">
            4조 시향하고가세요
          </p>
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
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 bg-[#FAF6EC] text-[#3A2A20] border-t-2 border-[#3A2A20]/12"
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6">
        <Reveal className="space-y-2 mb-8 sm:mb-10">
          <p className="font-display text-base sm:text-lg text-[#3D7D47]">
            ② 춘천 회전문
          </p>
          <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">
            춘천 회전문
          </h2>
          <p className="text-lg sm:text-2xl text-[#574539]">
            대학 때문에 춘천에 왔다가, 졸업하면 그대로 떠난다
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* 왼쪽: 회전문 SVG */}
          <Reveal
            delayMs={60}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="h-full rounded-[28px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_6px_0_#3A2A20] p-6 sm:p-8 flex flex-col items-center justify-center">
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
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            {/* 카드 1: 수도권 취업 vs 강원에 남음 */}
            <Reveal delayMs={getRevealDelay(1)}>
              <article className="rounded-[24px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_5px_0_#3A2A20] p-5 sm:p-6 space-y-3">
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
                        <span className="text-sm sm:text-base font-normal text-[#6B584B]">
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

                <div className="pt-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <p className="text-sm sm:text-base text-[#1F1712]">
                    도내 일반대 졸업 취업자 기준
                  </p>
                  <p className="text-xs text-[#6B584B]">
                    2021년 졸업자, KEDI 분석, 강원일보 2024.1.17
                  </p>
                </div>
              </article>
            </Reveal>

            {/* 카드 2: 68.5% */}
            <Reveal delayMs={getRevealDelay(2)}>
              <article className="rounded-[24px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_5px_0_#3A2A20] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                <div className="font-display text-4xl sm:text-5xl text-[#3A2A20] tabular-nums shrink-0">
                  68.5%
                </div>
                <div className="space-y-1">
                  <p className="font-display text-lg sm:text-xl text-[#1F1712]">
                    강원도에 살고 싶지 않은 이유 1위는 일자리 부족
                  </p>
                  <p className="text-xs text-[#6B584B]">
                    2025 강원 청년 실태조사
                  </p>
                </div>
              </article>
            </Reveal>

            {/* 카드 3: 43.6% + 평균임금 막대 */}
            <Reveal delayMs={getRevealDelay(3)}>
              <article className="rounded-[24px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_5px_0_#3A2A20] p-5 sm:p-6 space-y-3.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5">
                  <span className="font-display text-4xl sm:text-5xl text-[#3A2A20] tabular-nums shrink-0">
                    43.6%
                  </span>
                  <p className="font-display text-lg sm:text-xl text-[#1F1712]">
                    강원 비정규직 비율 전국 1위
                  </p>
                </div>

                <div className="pt-2 border-t border-dashed border-[#3A2A20]/20 space-y-2">
                  <p className="text-xs font-medium text-[#6B584B]">평균임금</p>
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
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 bg-[#FFFDF7] text-[#3A2A20] border-t-2 border-[#3A2A20]/12"
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
        <Reveal className="space-y-2">
          <p className="font-display text-base sm:text-lg text-[#3D7D47]">
            ③-1 인터뷰
          </p>
          <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">
            춘천이 싫어서 떠나는 사람은 없었다
          </h2>
          <p className="text-lg sm:text-2xl text-[#574539]">
            춘천 대학생 인터뷰 11명 (4학년 9명, 3학년 2명)
          </p>
        </Reveal>

        {/* 사람 아이콘 11명 한 줄 */}
        <Reveal delayMs={60}>
          <div className="rounded-[28px] bg-[#FAF6EC] border-2 border-[#3A2A20] shadow-[0_5px_0_#3A2A20] p-5 sm:p-7">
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

              {/* 3명: 회색 (글자 없음) */}
              <div className="flex flex-col items-center gap-2.5">
                <div className="flex items-center gap-2 sm:gap-3">
                  {[0, 1, 2].map((i) => (
                    <PersonIcon key={`gray-${i}`} color="#C4BCB4" />
                  ))}
                </div>
                <span aria-hidden="true" className="text-sm sm:text-base invisible">
                  기타
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 두 갈래 설명 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* 왼쪽: 없어서 못 남는다 */}
          <Reveal delayMs={100} className="md:col-span-5 flex">
            <article className="w-full rounded-[26px] bg-[#FAF6EC]/85 border-2 border-[#3A2A20]/45 p-6 sm:p-7 flex flex-col justify-between gap-4">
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
              className="w-full rounded-[26px] bg-[#EBF6FD] border-3 border-[#3A2A20] shadow-[0_7px_0_#3A2A20] p-6 sm:p-8 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl sm:text-3xl text-[#1A4B73]">
                  있어도 안 보여서 못 남는다 (4명)
                </h3>
                <span className="font-display text-sm sm:text-base text-[#3D7D47]">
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
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 bg-[#F5F7F0] text-[#3A2A20] border-t-2 border-[#3A2A20]/12"
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 space-y-6 sm:space-y-7">
        <Reveal className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-display text-base sm:text-lg text-[#3D7D47]">
              ③-2 설문
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">
              설문 41명
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#574539]">
            졸업 후 춘천에 남을 생각 · 평균 3.0/5
          </p>
        </Reveal>

        {/* 위: 반반 막대 (41% / 17% / 41%) */}
        <Reveal delayMs={50}>
          <div className="rounded-[24px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_5px_0_#3A2A20] p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm sm:text-base font-display">
              <span className="text-[#3D7D47]">그렇다 41%</span>
              <span className="text-[#6B584B]">보통 17% (평균 3.0/5)</span>
              <span className="text-[#C45C3B]">아니다 41%</span>
            </div>
            <div className="flex h-9 sm:h-10 w-full rounded-2xl overflow-hidden border-2 border-[#3A2A20] tabular-nums font-display text-sm sm:text-base">
              <div
                className="bg-[#3D7D47] text-[#FFFDF7] flex items-center justify-center"
                style={{ width: '41.5%' }}
              >
                그렇다 41%
              </div>
              <div
                className="bg-[#CFC9C0] text-[#3A2A20] flex items-center justify-center text-xs sm:text-sm"
                style={{ width: '17%' }}
              >
                보통 17%
              </div>
              <div
                className="bg-[#C45C3B] text-[#FFFDF7] flex items-center justify-center"
                style={{ width: '41.5%' }}
              >
                아니다 41%
              </div>
            </div>
          </div>
        </Reveal>

        {/* 가운데 가장 크게: 73% */}
        <Reveal delayMs={90}>
          <div className="rounded-[28px] bg-[#1A2747] text-[#FFFDF7] border-3 border-[#3A2A20] shadow-[0_7px_0_#3A2A20] px-6 py-7 sm:px-10 sm:py-8 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
            <div className="font-display text-6xl sm:text-7xl lg:text-8xl text-[#FFD23F] tabular-nums leading-none shrink-0">
              73%
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-2xl sm:text-3xl lg:text-4xl leading-snug text-[#FFFDF7]">
                최근 6개월 동안 춘천·강원 공고를 한 번도 찾아본 적 없다
              </p>
              <p className="text-base sm:text-lg text-[#FFFDF7]/80">
                (41명 중 30명)
              </p>
            </div>
          </div>
        </Reveal>

        {/* 가로 막대 2개 + 안 찾은 이유 순위 */}
        <Reveal
          delayMs={130}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          <div className="lg:col-span-7 rounded-[24px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_5px_0_#3A2A20] p-5 sm:p-6 space-y-4 flex flex-col justify-center">
            <div>
              <div className="flex items-baseline justify-between gap-2 font-display text-base sm:text-lg">
                <span>정보가 흩어져 찾기 어렵다</span>
                <span className="text-2xl text-[#3A2A20] tabular-nums">61%</span>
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
                <span className="text-2xl text-[#3D7D47] tabular-nums">63%</span>
              </div>
              <div className="mt-1.5 h-4 rounded-full bg-[#EFE7D5] border border-[#3A2A20]/25 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#3D7D47]"
                  style={{ width: '63%' }}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[24px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_5px_0_#3A2A20] p-5 sm:p-6 flex flex-col justify-center gap-3">
            <p className="text-sm font-medium text-[#6B584B]">안 찾은 이유 순위</p>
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
          <div className="rounded-2xl bg-[#3D7D47] text-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_5px_0_#3A2A20] px-6 py-4 text-center">
            <p className="font-display text-xl sm:text-2xl lg:text-3xl leading-snug">
              일자리를 만들 수는 없지만, 있는 기회가 안 보이는 건 앱으로 풀 수 있다
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
