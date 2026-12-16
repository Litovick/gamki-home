import { Reveal } from '../Reveal';
import StageTrail from './StageTrail';

const SECTION_CLASS =
  'slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 short:py-4! text-[#3A2A20] border-t-2 border-[#3A2A20]/12';

const CARD_CLASS =
  'rounded-[14px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20]';

/** 잡코리아 '춘천 마케팅' 검색 결과를 좁혀 가는 줄 (10.12~10.27에 팀 카톡으로 공유했던 검색을 12.16에 다시 확인) */
const JOBKOREA_FUNNEL = [
  { label: '검색 결과', count: 22, note: '서울·고성 공고도 섞여 나옴' },
  { label: '근무지가 춘천', count: 16, note: '' },
  { label: '신입·경력무관인 마케팅·콘텐츠·MD', count: 7, note: '나머지는 경력 1~10년 이상' },
] as const;

/**
 * ③-3 직접 찾아보기 (#safari) — 서비스 사파리
 */
export function SafariSlide() {
  return (
    <section
      id="safari"
      data-slide-section="true"
      aria-label="③-3 직접 찾아보기"
      className={`${SECTION_CLASS} bg-[#FFFDF7]`}
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8 short:space-y-4!">
        <Reveal className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">③-3 직접 찾아보기</p>
            <StageTrail stage="공감화" detail="서비스 사파리" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">
            학생이 되어 춘천 공고를 찾아봤다
          </h2>
          <p className="text-base sm:text-xl text-[#5B493E]">
            미디어·마케팅 전공 학생처럼 검색 · 10.12~10.27
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* 링커리어 */}
          <Reveal delayMs={60} className="md:col-span-5 flex">
            <article className={`${CARD_CLASS} w-full p-5 sm:p-7 flex flex-col gap-4`}>
              <div className="space-y-1">
                <p className="font-display text-sm sm:text-base text-[#8A796D]">
                  링커리어 (대외활동·채용 앱) · 검색어 &ldquo;춘천&rdquo;
                </p>
                <p className="flex items-baseline gap-2">
                  <span className="font-display text-5xl sm:text-6xl text-[#3A2A20] tabular-nums">7건</span>
                  <span className="text-base sm:text-lg text-[#5B493E]">지금 모집 중</span>
                </p>
                <p className="text-sm sm:text-base text-[#8A796D]">마감된 공고는 684건</p>
              </div>
              <p className="text-lg sm:text-xl text-[#4A3B31] leading-relaxed">
                보이는 건 동아리, 공모전, 서포터즈. 채용 공고는 눈에 띄지 않았다.
              </p>
            </article>
          </Reveal>

          {/* 잡코리아 */}
          <Reveal delayMs={110} className="md:col-span-7 flex">
            <article className={`${CARD_CLASS} w-full p-5 sm:p-7 flex flex-col gap-4`}>
              <p className="font-display text-sm sm:text-base text-[#8A796D]">
                잡코리아 (채용 사이트) · 검색어 &ldquo;춘천 마케팅&rdquo;
              </p>
              <ol className="space-y-3">
                {JOBKOREA_FUNNEL.map((row, index) => {
                  const last = index === JOBKOREA_FUNNEL.length - 1;
                  return (
                    <li key={row.label} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <span
                          className={`text-base sm:text-lg ${last ? 'font-display text-[#1E6296]' : 'text-[#3A2A20]'}`}
                        >
                          {row.label}
                        </span>
                        <span
                          className={`font-display tabular-nums ${last ? 'text-3xl sm:text-4xl text-[#1E6296]' : 'text-2xl sm:text-3xl text-[#3A2A20]'}`}
                        >
                          {row.count}건
                        </span>
                      </div>
                      <div className="h-3 rounded-full bg-[#F3ECDD] overflow-hidden" aria-hidden="true">
                        <div
                          className={`h-full rounded-full ${last ? 'bg-[#4A9AD4]' : 'bg-[#3A2A20]/35'}`}
                          style={{ width: `${(row.count / JOBKOREA_FUNNEL[0].count) * 100}%` }}
                        />
                      </div>
                      {row.note && <p className="text-sm text-[#8A796D]">{row.note}</p>}
                    </li>
                  );
                })}
              </ol>
            </article>
          </Reveal>
        </div>

        <Reveal delayMs={160}>
          <p className="font-display text-xl sm:text-2xl text-[#3A2A20] leading-snug">
            일자리는 있었다. 학생이 자주 보는 곳에는 없고, 있는 곳에서는 서울 공고와 경력직 사이에 묻혀 있었다.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const EMPATHY_CELLS = [
  {
    title: '말한다',
    items: ['“아직 준비 단계라서요”', '“어디서 봐야 할지 모르겠어요”', '“정보가 여기저기 흩어져 있어요”'],
  },
  {
    title: '한다',
    items: ['춘천 공고는 한 번도 안 찾아봤다', '정보는 학교 공지·인스타·선배에게서', '서포터즈 활동은 해 봤다'],
  },
  {
    title: '생각한다',
    items: ['공고는 4학년 때 봐도 된다', '마케팅 일은 서울에 있겠지'],
  },
  {
    title: '느낀다',
    items: ['춘천은 조용해서 편하다', '졸업이 다가오면 막막하다'],
  },
] as const;

/**
 * ③-4 하늘 (#persona) — 공감 지도와 페르소나
 */
export function PersonaSlide() {
  return (
    <section
      id="persona"
      data-slide-section="true"
      aria-label="③-4 하늘"
      className={`${SECTION_CLASS} bg-[#FAF6EC]`}
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 space-y-6 sm:space-y-7 short:space-y-4!">
        <Reveal className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">③-4 하늘</p>
            <StageTrail stage="공감화" detail="공감 지도·페르소나" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">
            안녕하세요, 한림대 2학년 하늘이에요
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* 페르소나 카드 */}
          <Reveal delayMs={60} className="lg:col-span-4 flex">
            <article className={`${CARD_CLASS} w-full p-5 sm:p-6 flex flex-col gap-4`}>
              <div className="flex items-center gap-4">
                <img
                  src="/persona/haneul.jpg"
                  alt="하늘 얼굴 그림: 후드티에 이어폰을 건 대학생"
                  className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full border-2 border-[#3A2A20] object-cover"
                />
                <div className="space-y-1">
                  <p className="font-display text-4xl text-[#3A2A20]">하늘</p>
                  <p className="text-base sm:text-lg text-[#5B493E]">한림대 2학년 · 미디어·마케팅 전공</p>
                </div>
              </div>
              <dl className="space-y-2.5 text-base sm:text-lg">
                <div>
                  <dt className="text-sm text-[#8A796D]">하고 싶은 일</dt>
                  <dd className="text-[#3A2A20]">브랜드 마케팅, 콘텐츠 제작</dd>
                </div>
                <div>
                  <dt className="text-sm text-[#8A796D]">춘천에 남을 생각</dt>
                  <dd className="text-[#3A2A20]">반반, 아직 못 정함</dd>
                </div>
                <div>
                  <dt className="text-sm text-[#8A796D]">지금 상황</dt>
                  <dd className="text-[#3A2A20]">춘천 공고는 한 번도 안 찾아봄</dd>
                </div>
              </dl>
              <p className="mt-auto font-display text-xl text-[#C45C3B]">&ldquo;아직 준비 단계라서요&rdquo;</p>
            </article>
          </Reveal>

          {/* 공감 지도 */}
          <Reveal delayMs={110} className="lg:col-span-8 flex flex-col gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
              {EMPATHY_CELLS.map((cell) => (
                <article
                  key={cell.title}
                  className="rounded-[12px] bg-[#FFFDF7] border-2 border-[#3A2A20]/45 p-4 space-y-2"
                >
                  <h3 className="font-display text-xl text-[#3A2A20]">{cell.title}</h3>
                  <ul className="space-y-1 text-sm sm:text-base text-[#4A3B31] leading-snug">
                    {cell.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <p className="rounded-[12px] bg-[#F3ECDD] px-4 py-3 text-sm sm:text-base text-[#3A2A20]">
                <span className="font-display text-[#A85316]">불편 </span>
                정보가 흩어져 있고, 내 직무 공고가 안 보인다
              </p>
              <p className="rounded-[12px] bg-[#EBF6FD] px-4 py-3 text-sm sm:text-base text-[#3A2A20]">
                <span className="font-display text-[#1E6296]">바람 </span>
                졸업 전에 춘천에서 할 수 있는 걸 미리 알고 싶다
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const FIRST_IDEAS = [
  '싸이월드 감성의 춘천 일자리 사이트',
  'B급 감성 홈페이지 + 홍보 영상',
  '비슷한 길을 간 현업 선배 커뮤니티',
  '내 전공의 춘천 커리어 경로 앱',
  '○○ 키우기 게임 + 화내는 아이콘',
] as const;

const CAREER_APP_FEATURES = [
  { name: '전공·직무 진단', kept: true },
  { name: '나만의 춘천 커리어 맵', kept: true },
  { name: '춘천 기회 모아보기', kept: true },
  { name: '선배·다른 사용자 사례', kept: false },
  { name: '수도권과 춘천 비교', kept: false },
] as const;

const KEPT_FEATURES = ['전공·직무만 고르기', '학년별 성장 길 (레벨)', '안 열면 표정이 바뀌는 캐릭터'] as const;

const DROPPED_FEATURES = [
  ['수도권과 춘천 비교', '오히려 수도권행을 부추길 수 있다'],
  ['자세한 진단 (학교·연봉·대학원 등)', '처음부터 입력이 많으면 떠난다'],
  ['다른 사용자 커리어 맵', '처음엔 데이터가 비어 있다'],
] as const;

/**
 * ⑤-1 아이디어 내기 (#ideate) — 발산과 수렴
 */
export function IdeateSlide() {
  return (
    <section
      id="ideate"
      data-slide-section="true"
      aria-label="⑤-1 아이디어 내기"
      className={`${SECTION_CLASS} bg-[#FFFDF7]`}
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 space-y-6 sm:space-y-7 short:space-y-4!">
        <Reveal className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">⑤-1 아이디어 내기</p>
            <StageTrail stage="발상" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">
            아이디어를 늘렸다가 줄였다
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          <Reveal delayMs={60} className="flex">
            <article className="w-full rounded-[14px] bg-[#FAF6EC] border-2 border-[#3A2A20]/45 p-5 space-y-3">
              <p className="font-display text-lg text-[#8A796D]">1. 처음 낸 것</p>
              <ul className="space-y-1.5 text-base sm:text-lg text-[#3A2A20] leading-snug">
                {FIRST_IDEAS.map((idea) => (
                  <li key={idea}>{idea}</li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delayMs={110} className="flex">
            <article className="w-full rounded-[14px] bg-[#FAF6EC] border-2 border-[#3A2A20]/45 p-5 space-y-3">
              <p className="font-display text-lg text-[#8A796D]">2. 커리어 경로 앱의 기능 5개</p>
              <ul className="space-y-1.5 text-base sm:text-lg leading-snug">
                {CAREER_APP_FEATURES.map((feature) => (
                  <li
                    key={feature.name}
                    className={feature.kept ? 'text-[#3A2A20]' : 'text-[#8A796D] line-through decoration-[#C45C3B] decoration-2'}
                  >
                    {feature.name}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delayMs={160} className="flex">
            <article className={`${CARD_CLASS} w-full p-5 space-y-3`}>
              <p className="font-display text-lg text-[#1E6296]">3. ○○ 키우기로 남긴 3개</p>
              <ul className="space-y-1.5 text-base sm:text-lg text-[#3A2A20] leading-snug">
                {KEPT_FEATURES.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <p className="text-sm text-[#8A796D]">이름이 들어가는 게임으로 바꿈 → 지금의 감자 키우기</p>
            </article>
          </Reveal>
        </div>

        <Reveal delayMs={210} className="space-y-2">
          <p className="font-display text-lg sm:text-xl text-[#3A2A20]">뺀 것과 이유</p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {DROPPED_FEATURES.map(([name, reason]) => (
              <li key={name} className="rounded-[12px] bg-[#F3ECDD] px-4 py-3 text-sm sm:text-base">
                <span className="block font-display text-[#3A2A20]">{name}</span>
                <span className="text-[#5B493E]">{reason}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
