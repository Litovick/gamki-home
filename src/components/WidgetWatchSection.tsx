import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Reveal } from './Reveal';
import StageTrail from './presentation/StageTrail';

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

const LENS_SIZE = 260;
const LENS_ZOOM = 2.4;

interface LensState {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** 마우스를 올리면 커서 자리를 둥근 돋보기로 확대해 보여 주는 그림 */
function MagnifierImage({ src, alt }: { src: string; alt: string }) {
  const [lens, setLens] = useState<LensState | null>(null);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const img = e.currentTarget.querySelector('img');
    if (!img) return;
    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      setLens(null);
      return;
    }
    setLens({ x, y, width: rect.width, height: rect.height });
  };

  return (
    <div
      className="relative inline-block max-w-full"
      style={{ cursor: lens ? 'none' : 'zoom-in' }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setLens(null)}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        draggable={false}
        className="w-full h-auto lg:w-auto lg:max-w-full lg:max-h-[calc(100vh-19.5rem)] block mx-auto object-contain rounded-2xl select-none"
      />
      {lens && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 rounded-full border-[3px] border-[#3A2A20] shadow-[0_8px_0_rgba(58,42,32,0.85),0_18px_40px_rgba(58,42,32,0.25)] bg-[#FFFDF7] bg-no-repeat"
          style={{
            width: LENS_SIZE,
            height: LENS_SIZE,
            left: lens.x - LENS_SIZE / 2,
            top: lens.y - LENS_SIZE / 2,
            backgroundImage: `url("${src}")`,
            backgroundSize: `${lens.width * LENS_ZOOM}px ${lens.height * LENS_ZOOM}px`,
            backgroundPosition: `${-(lens.x * LENS_ZOOM - LENS_SIZE / 2)}px ${-(lens.y * LENS_ZOOM - LENS_SIZE / 2)}px`,
          }}
        >
          {/* 돋보기 손잡이 */}
          <span className="absolute -right-9 -bottom-9 w-14 h-4 rounded-full bg-[#3A2A20] rotate-45 origin-left" />
        </div>
      )}
    </div>
  );
}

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
        <Reveal className="flex flex-wrap lg:flex-nowrap items-end justify-between gap-4 mb-5">
          <div className="min-w-0 lg:flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <p className="tape-label">
                위젯 · 워치 연동
              </p>
              <StageTrail stage="프로토타입" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] text-[#3A2A20] leading-[1.15]">
              앱을 안 열어도 위젯과 워치에서 감자가 보여요.
            </h2>
            <p className="text-base lg:text-lg text-[#3A2A20] leading-relaxed">
              iPhone 홈 화면 위젯과 Apple Watch에서도 감자 표정이 마지막
              접속일에 따라 바뀝니다.
            </p>
          </div>

          {/* 발표자용: 위젯 ↔ 워치 넘기기 */}
          <div className="flex flex-col items-end gap-2 shrink-0">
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
          <p className="hidden lg:flex items-center gap-1 text-sm text-[#5B493E]">
            <ZoomIn className="w-4 h-4" aria-hidden="true" />
            그림에 마우스를 올리면 크게 보여요
          </p>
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
            className="flex overflow-x-auto snap-x snap-mandatory overscroll-x-contain rounded-[14px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47]"
          >
            {MOCKUP_ITEMS.map((item) => (
              <article
                key={item.id}
                className="snap-start shrink-0 w-full px-0.5 pb-2"
                aria-label={item.alt}
              >
                <div className="h-full rounded-[14px] bg-[#FFFDF7] border-2 border-[#3A2A20] p-3 sm:p-4 shadow-[0_3px_0_#3A2A20] flex items-center justify-center">
                  <MagnifierImage src={item.src} alt={item.alt} />
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
