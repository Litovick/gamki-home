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

const HANEUL_TAGS = ['#디미콘2학년', '#마케팅지망', '#아직준비단계', '#육림고개카페'] as const;

const HANEUL_INFO = [
  { label: '학교', main: '한림대 2학년', sub: '디지털미디어콘텐츠 전공' },
  { label: '사는 곳', main: '원룸 자취', sub: '학교 앞 · 본가는 경기도' },
  { label: '관심 있는 일', main: '브랜드 마케팅', sub: 'SNS 콘텐츠 만들기' },
  { label: '정보 얻는 곳', main: '학교 공지 · 에타', sub: '인스타 대외활동 계정' },
] as const;

const HANEUL_PERSONALITY = [
  '좋아하는 건 일단 해 본다 (영상 편집 독학)',
  '정보는 릴스·브이로그·인스타로 접한다',
  '큰 결정은 "아직 준비 단계"라며 미룬다',
  '춘천은 조용해서 편하다고 느낀다',
] as const;

/** 왼쪽 끝(0)~오른쪽 끝(100) 사이 하늘의 위치 */
const HANEUL_BEHAVIOR = [
  { left: '공고는 필요할 때 찾는다', right: '미리 꾸준히 찾아본다', at: 12 },
  { left: '인스타·에타로 본다', right: '채용 사이트로 본다', at: 18 },
  { left: '혼자 알아본다', right: '선배에게 묻는다', at: 22 },
  { left: '서울을 먼저 떠올린다', right: '춘천을 먼저 찾아본다', at: 35 },
  { left: '활동은 한 번 해 봤다', right: '활동을 꾸준히 한다', at: 30 },
] as const;

const HANEUL_PAINS = [
  { title: '정보가 흩어져 있다', sub: '학교 공지, 에타, 인스타를 따로따로 봐야 한다' },
  { title: '내 직무 공고가 안 보인다', sub: '춘천 마케팅 공고는 서울 공고와 경력직 사이에 묻혀 있다' },
  { title: '물어볼 선배가 없다', sub: '2학년인 지금 뭘 먼저 해야 할지 혼자 정해야 한다' },
] as const;

const HANEUL_NEEDS = [
  { title: '춘천 기회를 한곳에서', sub: '흩어진 공고를 내 학년·직무에 맞춰 모아 보고 싶다' },
  { title: '학년마다 할 일', sub: '지금 학년에 무엇을 하면 되는지 알고 싶다' },
  { title: '졸업 전에 미리 확인', sub: '춘천에서 내 전공으로 할 수 있는 걸 미리 알고 싶다' },
] as const;

const PILL_CLASS =
  'inline-block rounded-full bg-[#3D7D47] px-3 py-0.5 font-display text-sm lg:text-[clamp(0.875rem,1.5vh,1.15rem)] text-[#FFFDF7]';
const BODY_TEXT = 'text-[15px] lg:text-[clamp(1.05rem,calc(1.45vh+0.4rem),1.6rem)] leading-snug';
const SUB_TEXT = 'text-[13px] lg:text-[clamp(0.9rem,calc(1.15vh+0.35rem),1.3rem)] leading-snug text-[#7A6A5E]';

/**
 * ③-4 하늘 (#persona) — 퍼소나. 한 줄 요약, 왼쪽 프로필, 오른쪽 성격·행동 패턴·이야기·불편·바람
 */
export function PersonaSlide() {
  return (
    <section
      id="persona"
      data-slide-section="true"
      aria-label="③-4 하늘"
      className={`${SECTION_CLASS} bg-[#FAF6EC]`}
    >
      <div className="max-w-7xl 2xl:max-w-[min(92vw,118rem)] w-full mx-auto px-4 sm:px-6 space-y-4 lg:space-y-[clamp(0.75rem,2.2vh,1.75rem)]">
        <Reveal className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">③-4 하늘</p>
            <StageTrail stage="공감화" detail="퍼소나" />
          </div>
          <h2 className="font-display text-2xl sm:text-4xl lg:text-[clamp(2rem,4.4vh,3.4rem)] text-[#3A2A20] leading-tight">
            하늘은 춘천에 남을지 반반인데,{' '}
            <span className="text-[#3D7D47]">춘천 공고는 한 번도 찾아본 적이 없어요</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3.3fr)_minmax(0,8.7fr)] gap-5 lg:gap-[clamp(1.25rem,3vw,3.5rem)]">
          {/* 왼쪽: 프로필 */}
          <Reveal delayMs={60} className="space-y-3 lg:space-y-[clamp(0.6rem,1.6vh,1.25rem)]">
            <img
              src="/persona/haneul.jpg"
              alt="하늘 얼굴 그림: 갈색 단발에 크림색 후드티, 목에 이어폰을 건 대학생"
              className={`${CARD_CLASS} w-40 sm:w-52 lg:w-full lg:max-h-[33vh] aspect-square object-cover object-top`}
            />
            <div>
              <p className="flex items-baseline gap-2">
                <span className="font-display text-4xl lg:text-[clamp(2rem,4.2vh,3.2rem)] text-[#3A2A20]">하늘</span>
                <span className="text-base lg:text-[clamp(1rem,1.9vh,1.4rem)] text-[#5B493E]">21살</span>
              </p>
              <p className="mt-1 flex flex-wrap gap-x-2 font-display text-sm lg:text-[clamp(0.85rem,1.5vh,1.1rem)] text-[#3D7D47]">
                {HANEUL_TAGS.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 lg:gap-y-[clamp(0.5rem,1.3vh,1rem)]">
              {HANEUL_INFO.map((row) => (
                <div key={row.label}>
                  <dt className="font-display text-xs lg:text-[clamp(0.78rem,1.3vh,1rem)] text-[#3D7D47]">{row.label}</dt>
                  <dd className="text-[15px] lg:text-[clamp(0.95rem,calc(1.25vh+0.35rem),1.45rem)] leading-snug text-[#3A2A20]">{row.main}</dd>
                  <dd className={SUB_TEXT}>{row.sub}</dd>
                </div>
              ))}
            </dl>
            <p className="font-display text-lg lg:text-[clamp(1.05rem,2.1vh,1.6rem)] text-[#3A2A20] leading-snug">
              “춘천은 좋은데, 어디서 봐야 할지 모르겠어요.”
            </p>
          </Reveal>

          {/* 오른쪽: 성격 · 행동 패턴 · 이야기 · 불편 · 바람 */}
          <Reveal delayMs={110} className="space-y-4 lg:space-y-0 lg:flex lg:flex-col lg:justify-between lg:gap-[clamp(0.75rem,2vh,1.75rem)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-[clamp(1.25rem,2.5vw,3rem)]">
              <div className="space-y-2">
                <p className={PILL_CLASS}>성격</p>
                <ul className={`${BODY_TEXT} space-y-1 lg:space-y-[0.35em] text-[#3A2A20] list-disc pl-5`}>
                  {HANEUL_PERSONALITY.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <p className="flex items-baseline gap-3">
                  <span className={PILL_CLASS}>행동 패턴</span>
                  <span className="font-display text-base lg:text-[clamp(1rem,1.9vh,1.4rem)] text-[#3A2A20]">미루는 탐색형</span>
                </p>
                <ul className="space-y-1.5 lg:space-y-[clamp(0.3rem,0.9vh,0.75rem)]">
                  {HANEUL_BEHAVIOR.map((row) => (
                    <li
                      key={row.left}
                      className="grid grid-cols-[minmax(0,1fr)_minmax(4rem,0.8fr)_minmax(0,1fr)] items-center gap-2 text-[12px] lg:text-[clamp(0.85rem,calc(1.1vh+0.35rem),1.25rem)]"
                    >
                      <span className="text-right font-display text-[#3A2A20] leading-tight">{row.left}</span>
                      <span className="relative h-2.5" aria-label={`하늘은 왼쪽에서 ${row.at}% 쯤`}>
                        <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded bg-[#3A2A20]/15" />
                        <span
                          className="absolute top-1/2 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3D7D47] ring-2 ring-[#FAF6EC]"
                          style={{ left: `${row.at}%` }}
                        />
                      </span>
                      <span className="text-[#8A796D] leading-tight">{row.right}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-2">
              <p className={PILL_CLASS}>하늘의 이야기</p>
              <p className={`${BODY_TEXT} text-[#3A2A20]`}>
                하늘은 2학년이 되면서 브랜드 마케팅 일을 해 보고 싶어졌다. 교내 홍보 서포터즈를 한 번 해 봤고 영상 편집도
                혼자 배우고 있지만, 춘천 공고는 한 번도 찾아보지 않았다. 정보는 학교 공지, 에타, 인스타에 흩어져 있고 물어볼
                선배도 없어서, &lsquo;마케팅 일은 서울에 있겠지&rsquo; 하고 공고 찾기를 4학년 때로 미룬다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-[clamp(1.25rem,2.5vw,3rem)]">
              {[
                { name: '불편한 점', rows: HANEUL_PAINS, color: 'bg-[#A85316]' },
                { name: '바라는 것', rows: HANEUL_NEEDS, color: 'bg-[#1E6296]' },
              ].map((block) => (
                <div key={block.name} className="space-y-2">
                  <p className={PILL_CLASS.replace('bg-[#3D7D47]', block.color)}>{block.name}</p>
                  <ul className="space-y-2 lg:space-y-[clamp(0.4rem,1.2vh,0.9rem)]">
                    {block.rows.map((row) => (
                      <li key={row.title}>
                        <p className={`${BODY_TEXT} font-display text-[#3A2A20]`}>{row.title}</p>
                        <p className={SUB_TEXT}>{row.sub}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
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
