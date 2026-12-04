import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal } from './Reveal';

const MOCKUP_ITEMS = [
  {
    id: 'widget-moods',
    orderLabel: '01 · 홈 화면 위젯',
    title: '홈 화면 위젯',
    src: 'https://raw.githubusercontent.com/Hwangdyoung/gamja-kiugi/main/docs/mockups/widget-moods.svg',
    alt: '홈 화면 위젯 · 미접속 일수별 감자 표정 4단계',
  },
  {
    id: 'watch-moods',
    orderLabel: '02 · Apple Watch',
    title: 'Apple Watch',
    src: 'https://raw.githubusercontent.com/Hwangdyoung/gamja-kiugi/main/docs/mockups/watch-moods.svg',
    alt: 'Apple Watch 앱과 컴플리케이션 · 미접속 일수별 4단계',
  },
] as const;

export function WidgetWatchSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const goTo = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(MOCKUP_ITEMS.length - 1, idx));
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    track.scrollTo({
      left: clamped * track.clientWidth,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    setActiveIdx(Math.round(track.scrollLeft / track.clientWidth));
  };

  return (
    <section
      id="widget-watch"
      data-slide-section="true"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-6 bg-[#FAF6EC] border-t-2 border-[#3A2A20]/10"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div className="max-w-3xl space-y-2">
            <p className="font-display text-base sm:text-lg text-[#3D7D47]">
              위젯 · 워치 연동
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#3A2A20] leading-[1.15]">
              앱을 안 열어도, 감자는 보고 있어요.
            </h2>
            <p className="text-base lg:text-lg text-[#1F1712] leading-relaxed">
              iPhone 홈 화면 위젯과 Apple Watch에서도 감자 표정이 마지막
              접속일에 따라 바뀝니다.
            </p>
          </div>

          {/* 발표자용: 위젯 ↔ 워치 넘기기 */}
          <div className="flex items-center gap-2" role="tablist" aria-label="위젯과 워치 보기">
            <button
              type="button"
              onClick={() => goTo(activeIdx - 1)}
              disabled={activeIdx === 0}
              aria-label="이전: 홈 화면 위젯"
              className="w-11 h-11 rounded-full border-2 border-[#3A2A20] bg-[#FFFDF7] text-[#3A2A20] flex items-center justify-center shadow-[0_3px_0_#3A2A20] disabled:opacity-30 disabled:shadow-none cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            {MOCKUP_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeIdx === idx}
                onClick={() => goTo(idx)}
                className={`px-3.5 py-1.5 rounded-full border-2 font-display text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47] ${
                  activeIdx === idx
                    ? 'bg-[#3D7D47] border-[#3A2A20] text-[#FFFDF7]'
                    : 'bg-[#FFFDF7] border-[#3A2A20]/25 text-[#3A2A20] hover:border-[#3A2A20]'
                }`}
              >
                {item.title}
              </button>
            ))}
            <button
              type="button"
              onClick={() => goTo(activeIdx + 1)}
              disabled={activeIdx === MOCKUP_ITEMS.length - 1}
              aria-label="다음: Apple Watch"
              className="w-11 h-11 rounded-full border-2 border-[#3A2A20] bg-[#FFFDF7] text-[#3A2A20] flex items-center justify-center shadow-[0_3px_0_#3A2A20] disabled:opacity-30 disabled:shadow-none cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* 위젯 한 장, 워치 한 장. 좌우로 밀어서 넘김 */}
        <Reveal delayMs={80}>
          <div
            ref={trackRef}
            onScroll={handleScroll}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                goTo(activeIdx + 1);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                goTo(activeIdx - 1);
              }
            }}
            tabIndex={0}
            aria-label="위젯과 Apple Watch, 좌우로 넘겨 보기"
            className="flex overflow-x-auto snap-x snap-mandatory overscroll-x-contain rounded-[28px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47]"
          >
            {MOCKUP_ITEMS.map((item) => (
              <article
                key={item.id}
                className="snap-start shrink-0 w-full px-0.5 pb-2"
                aria-label={item.alt}
              >
                <div className="h-full rounded-[28px] bg-[#FFFDF7] border-2 border-[#3A2A20] p-3 sm:p-4 shadow-[0_6px_0_#3A2A20] flex items-center justify-center">
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="w-full h-auto lg:w-auto lg:max-w-full lg:max-h-[calc(100vh-19rem)] block mx-auto object-contain rounded-2xl"
                  />
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
