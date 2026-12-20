import { Reveal } from './Reveal';
import StageTrail from './presentation/StageTrail';

/** 앱의 "포트폴리오 저장"으로 하늘의 기록을 PDF로 뽑은 결과 중 두 쪽 (윗부분) */
const PORTFOLIO_PAGES = [
  {
    src: '/portfolio/haneul-overview.jpg',
    caption: '프로필 · 활동 한눈에 보기',
    alt: '프로필 표와 학년별·종류별 활동 수, 활동 4개를 날짜·구분·활동명으로 정리한 표',
  },
  {
    src: '/portfolio/haneul-detail.jpg',
    caption: '활동 상세 (서포터즈 양식)',
    alt: '춘천 지역 축제 SNS 서포터즈 활동 상세. 기관·기간, 맡은 일, 만든 것·성과, 배운 점',
  },
] as const;

export function PortfolioSection() {
  return (
    <section
      id="portfolio"
      data-slide-section="true"
      aria-label="⑥ 감자 키우기 시연 · 포트폴리오 저장"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-6 bg-[#FAF6EC] border-t-2 border-[#3A2A20]/10"
    >
      <div className="w-full max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] mx-auto px-4 sm:px-6">
        <Reveal className="space-y-2 mb-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">⑥ 감자 키우기 시연 · 04 / 11 · 포트폴리오</p>
            <StageTrail stage="프로토타입" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] text-[#3A2A20] leading-[1.15]">
            쌓인 기록은 PDF·워드 포트폴리오로 나온다
          </h2>
          <p className="text-base lg:text-lg text-[#3A2A20] leading-relaxed">
            하늘의 기록 4개를 앱에서 PDF로 저장한 결과 (전체 6쪽 중 2쪽)
          </p>
        </Reveal>

        <Reveal delayMs={60}>
          <ul className="flex flex-col sm:flex-row items-center sm:items-start justify-center gap-5 lg:gap-8">
            {PORTFOLIO_PAGES.map((p) => (
              <li key={p.src} className="flex flex-col items-center gap-3 w-full max-w-[26rem] sm:max-w-none sm:flex-1 lg:max-w-[calc((100vh-19.5rem)*1.06)]">
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="block w-full h-auto aspect-[952/900] bg-[#FFFDF8] border-2 border-[#3A2A20] rounded-md shadow-[0_4px_0_#3A2A20]"
                />
                <p className="font-display text-base lg:text-lg text-[#3A2A20]">{p.caption}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
