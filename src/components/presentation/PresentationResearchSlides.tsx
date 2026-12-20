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
      <div className="max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] w-full mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8 short:space-y-4!">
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

const HANEUL_BASICS = [
  ['나이', '21살'],
  ['학교', '한림대학교 디지털미디어콘텐츠 전공 2학년'],
  ['사는 곳', '학교 앞 원룸 자취 (본가는 경기도)'],
  ['취향', '릴스·브이로그 보기, 육림고개 카페, 필름카메라'],
] as const;

const HANEUL_DETAILS = [
  {
    title: '관심 있는 일',
    items: ['브랜드 마케팅, SNS 콘텐츠 만들기'],
  },
  {
    title: '해 본 것',
    items: ['교내 홍보 서포터즈 한 번', '영상 편집 혼자 배우는 중'],
  },
  {
    title: '정보 얻는 곳',
    items: ['학교 공지, 에브리타임, 인스타 대외활동 계정, 아는 선배'],
  },
  {
    title: '춘천 공고 찾아봤나',
    items: ['한 번도 안 찾아봄', '“아직 준비 단계라서요”'],
  },
  {
    title: '춘천에 남을 생각',
    items: ['반반', '춘천은 좋지만 마케팅 일은 서울에 있을 듯'],
  },
  {
    title: '불편한 점',
    items: ['정보가 흩어짐', '내 직무 공고가 안 보임', '물어볼 선배 없음'],
  },
] as const;

/**
 * ③-4 하늘 (#persona) — 퍼소나
 */
export function PersonaSlide() {
  return (
    <section
      id="persona"
      data-slide-section="true"
      aria-label="③-4 하늘"
      className={`${SECTION_CLASS} bg-[#FAF6EC]`}
    >
      <div className="max-w-7xl 2xl:max-w-[min(92vw,118rem)] w-full mx-auto px-4 sm:px-6 space-y-5 sm:space-y-6 short:space-y-4!">
        <Reveal className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">③-4 하늘</p>
            <StageTrail stage="공감화" detail="퍼소나" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">
            한림대에 다니는 2학년, 하늘
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch lg:h-[calc(100vh-16.25rem)] lg:max-h-[56rem]">
          {/* 큰 얼굴 그림 */}
          <Reveal delayMs={60} className="lg:col-span-5 flex">
            <figure className={`${CARD_CLASS} w-full overflow-hidden flex items-center justify-center bg-[#FBF5E9]`}>
              <img
                src="/persona/haneul.jpg"
                alt="하늘 얼굴 그림: 갈색 단발에 크림색 후드티, 목에 이어폰을 건 대학생"
                className="w-full aspect-square lg:aspect-auto lg:h-full object-cover object-top"
              />
            </figure>
          </Reveal>

          {/* 오른쪽 정보 */}
          <Reveal delayMs={110} className="lg:col-span-7 flex">
            <div className={`${CARD_CLASS} w-full px-5 py-4 lg:px-7 lg:py-5 flex flex-col gap-1`}>
              <p className="flex items-baseline gap-3">
                <span className="font-display text-4xl lg:text-[clamp(2.25rem,4.6vh,3.5rem)] text-[#3A2A20]">하늘</span>
                <span className="text-lg lg:text-[clamp(1.125rem,2.2vh,1.6rem)] text-[#5B493E]">21살</span>
              </p>
              <dl className="flex-1 flex flex-col justify-around text-base lg:text-[clamp(1.05rem,calc(1.4vh+0.45rem),1.5rem)]">
                {[
                  ...HANEUL_BASICS.filter(([label]) => label !== '나이').map(([label, value]) => ({ label, value })),
                  ...HANEUL_DETAILS.map((row) => ({ label: row.title, value: row.items.join(' · ') })),
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="grid grid-cols-1 sm:grid-cols-[8.6em_1fr] gap-x-4 py-1 border-b border-dashed border-[#3A2A20]/20"
                  >
                    <dt className="font-display text-[#8A796D] whitespace-nowrap">{label}</dt>
                    <dd className="text-[#3A2A20] leading-snug">{value}</dd>
                  </div>
                ))}
                <div className="grid grid-cols-1 sm:grid-cols-[8.6em_1fr] gap-x-4 pt-1.5">
                  <dt className="font-display text-[#1E6296] whitespace-nowrap">바라는 것</dt>
                  <dd className="text-[#3A2A20] leading-snug">졸업 전에 춘천에서 내 전공으로 할 수 있는 걸 미리 알고 싶다</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const EMPATHY_CELLS = [
  {
    title: '말한다',
    hint: '하늘이 실제로 하는 말',
    items: ['“아직 준비 단계라서요”', '“어디서 봐야 할지 모르겠어요”', '“정보가 여기저기 흩어져 있어요”'],
  },
  {
    title: '한다',
    hint: '하늘이 실제로 하는 행동',
    items: ['춘천 공고는 한 번도 안 찾아봤다', '정보는 학교 공지·에타·인스타·선배에게서', '서포터즈 활동은 한 번 해 봤다'],
  },
  {
    title: '생각한다',
    hint: '말하지 않지만 머릿속에 있는 것',
    items: ['공고는 4학년 때 봐도 된다', '마케팅 일은 서울에 있겠지', '춘천엔 내 전공 일이 별로 없을 거야'],
  },
  {
    title: '느낀다',
    hint: '마음속 감정',
    items: ['춘천은 조용해서 편하다', '졸업이 다가오면 막막하다', '물어볼 사람이 없어 혼자인 느낌'],
  },
] as const;

/**
 * ③-5 하늘의 공감 지도 (#empathy)
 */
export function EmpathyMapSlide() {
  return (
    <section
      id="empathy"
      data-slide-section="true"
      aria-label="③-5 공감 지도"
      className={`${SECTION_CLASS} bg-[#FFFDF7]`}
    >
      <div className="max-w-6xl 2xl:max-w-[min(90vw,112rem)] w-full mx-auto px-4 sm:px-6 space-y-5 sm:space-y-6 short:space-y-4!">
        <Reveal className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">③-5 공감 지도</p>
            <StageTrail stage="공감화" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">하늘의 공감 지도</h2>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-x-28 lg:gap-x-[clamp(7rem,17vh,12rem)] lg:min-h-[calc(100vh-23.75rem)]">
            {EMPATHY_CELLS.map((cell) => (
              <article
                key={cell.title}
                className="rounded-[14px] bg-[#FAF6EC] border-2 border-[#3A2A20]/45 p-4 sm:p-5 lg:p-[clamp(1.25rem,2.6vh,2rem)] flex flex-col gap-2 lg:justify-center"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl lg:text-[clamp(1.5rem,3.8vh,2.7rem)] text-[#3A2A20]">{cell.title}</h3>
                  <span className="text-xs sm:text-sm lg:text-[clamp(0.875rem,1.6vh,1.1rem)] text-[#8A796D]">{cell.hint}</span>
                </div>
                <ul className="space-y-1 lg:space-y-[0.4em] text-base sm:text-lg lg:text-[clamp(1.125rem,calc(2vh+0.35rem),1.9rem)] text-[#4A3B31] leading-snug">
                  {cell.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
            <img
              src="/persona/haneul.jpg"
              alt=""
              aria-hidden="true"
              className="hidden sm:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 lg:w-[clamp(6rem,15vh,11rem)] lg:h-[clamp(6rem,15vh,11rem)] rounded-full border-2 border-[#3A2A20] object-cover shadow-[0_3px_0_#3A2A20]"
            />
          </div>
        </Reveal>

        <Reveal delayMs={110} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <p className="rounded-[12px] bg-[#F3ECDD] px-4 py-3 lg:py-[clamp(0.75rem,1.6vh,1.25rem)] text-base sm:text-lg lg:text-[clamp(1.125rem,calc(1.6vh+0.45rem),1.6rem)] text-[#3A2A20]">
            <span className="font-display text-[#A85316]">불편 </span>
            정보가 흩어져 있고, 내 직무 공고가 안 보이고, 물어볼 선배가 없다
          </p>
          <p className="rounded-[12px] bg-[#EBF6FD] px-4 py-3 lg:py-[clamp(0.75rem,1.6vh,1.25rem)] text-base sm:text-lg lg:text-[clamp(1.125rem,calc(1.6vh+0.45rem),1.6rem)] text-[#3A2A20]">
            <span className="font-display text-[#1E6296]">바람 </span>
            졸업 전에 춘천에서 내 전공으로 할 수 있는 걸 미리 알고 싶다
          </p>
        </Reveal>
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
const THREE_LENSES = [
  ['Desirable', '사람들이 원하나', '인터뷰·설문에서 나온 불편: 정보가 흩어져 있고 내 직무 공고가 안 보인다'],
  ['Feasible', '만들 수 있나', '웹과 아이폰에서 실제로 돌아간다. 기회는 게시판에서 모아 사람이 확인해 올린다'],
  ['Viable', '계속 갈 수 있나', '돈을 받는 대신 대학일자리플러스센터·춘천시 C-HUB와 연결해 이어 간다'],
] as const;

export function IdeateSlide() {
  return (
    <section
      id="ideate"
      data-slide-section="true"
      aria-label="⑤-1 아이디어 내기"
      className={`${SECTION_CLASS} bg-[#FFFDF7]`}
    >
      <div className="max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] w-full mx-auto px-4 sm:px-6 space-y-6 sm:space-y-7 short:space-y-4!">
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
              <p className="font-display text-lg text-[#8A796D]">1. 브레인스토밍 <span className="font-sans text-sm">(비판 없이 일단 다 내기)</span></p>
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

        <Reveal delayMs={260} className="space-y-2">
          <p className="font-display text-lg sm:text-xl text-[#3A2A20]">남길 때 본 세 가지 기준 (3 Lenses)</p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {THREE_LENSES.map(([name, question, answer]) => (
              <li key={name} className="rounded-[12px] border-2 border-dashed border-[#3A2A20]/30 px-4 py-3 text-sm sm:text-base">
                <span className="block font-display text-[#3A2A20]">
                  {name} <span className="font-sans text-[#8A796D]">· {question}</span>
                </span>
                <span className="text-[#5B493E]">{answer}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
