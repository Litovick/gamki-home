import { useEffect, useRef, useState } from 'react';
import { Reveal } from '../Reveal';
import { DemoSlideItem } from '../../utils/presentationLogic';

interface DemoSlideCardProps {
  slide: DemoSlideItem;
  isFirstDemo?: boolean;
}

function DemoSlideCard({ slide, isFirstDemo = false }: DemoSlideCardProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasLoadedVideo, setHasLoadedVideo] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const clipSrc = `/demo/${slide.clip}.mp4`;
  const isAltSurface = slide.number % 2 === 0;

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          try {
            video.currentTime = 0;
          } catch {
            // 메타데이터 로드 전 currentTime 설정 무시
          }
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {
              // 자동 재생 정책 또는 파일 미존재 시 무시
            });
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={isFirstDemo ? 'demo' : `demo-${slide.number}`}
      data-slide-section="true"
      data-demo-number={slide.number}
      aria-label={`⑥ 감자 키우기 시연 ${slide.number}번 ${slide.title}`}
      className={`slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 border-t-2 border-[#3A2A20]/12 ${
        isAltSurface ? 'bg-[#FAF6EC]' : 'bg-[#FFFDF7]'
      }`}
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* 왼쪽: 휴대폰 모양 틀 속 9:16 시연 클립 (데스크톱 화면 높이 70%) */}
        <Reveal className="lg:col-span-5 flex justify-center">
          <div className="relative rounded-[38px] bg-[#3A2A20] p-2.5 sm:p-3 border-2 border-[#3A2A20] shadow-[0_10px_0_#3A2A20]">
            {/* 크림색 내부 테두리 */}
            <div className="relative rounded-[30px] border-[5px] border-[#FFFDF7] bg-[#F6F0E1] overflow-hidden aspect-[9/16] w-[248px] sm:w-[290px] lg:w-auto lg:h-[70vh] lg:max-h-[760px]">
              {/* 상단 노치 포인트 */}
              <span
                aria-hidden="true"
                className="absolute top-2.5 left-1/2 -translate-x-1/2 z-10 w-16 h-2 rounded-full bg-[#3A2A20]/25 pointer-events-none"
              />

              <video
                ref={videoRef}
                src={clipSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                onLoadedData={() => {
                  setHasLoadedVideo(true);
                  setVideoFailed(false);
                }}
                onError={() => {
                  setHasLoadedVideo(false);
                  setVideoFailed(true);
                }}
                className={`w-full h-full object-cover transition-opacity duration-200 ${
                  hasLoadedVideo && !videoFailed ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* 클립 파일 미업로드 시 빈 검은 화면 방지용 크림색 대기 화면 */}
              {(!hasLoadedVideo || videoFailed) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-b from-[#FAF5E8] to-[#F1E8D4]">
                  <img
                    src="/mascot/happy.webp"
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 object-contain"
                  />
                  <span className="font-display text-lg text-[#3A2A20]">
                    {slide.title}
                  </span>
                  <span className="text-xs text-[#6B584B] tabular-nums">
                    /demo/{slide.clip}.mp4
                  </span>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* 오른쪽: 번호, 기능 이름, 이런 문제에(회색 한 줄), 이렇게 풀었다(진한 한 줄) */}
        <Reveal delayMs={80} className="lg:col-span-7 space-y-6 sm:space-y-8">
          <div className="space-y-2.5">
            <p className="font-display text-base sm:text-lg text-[#3D7D47] tabular-nums">
              ⑥ 감자 키우기 시연 · {String(slide.number).padStart(2, '0')} / 11
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-[#3A2A20] leading-[1.15]">
              {slide.title}
            </h2>
          </div>

          <div className="space-y-5">
            <div className="rounded-[24px] bg-[#F5EFE0] border-2 border-[#3A2A20]/25 px-6 py-5 space-y-1.5">
              <p className="font-display text-sm sm:text-base text-[#7A685B]">
                이런 문제에
              </p>
              <p className="text-xl sm:text-2xl lg:text-[1.75rem] text-[#6B584B] leading-snug">
                {slide.problem}
              </p>
            </div>

            <div className="rounded-[24px] bg-[#FFFDF7] border-3 border-[#3A2A20] shadow-[0_6px_0_#3A2A20] px-6 py-6 space-y-1.5">
              <p className="font-display text-sm sm:text-base text-[#3D7D47]">
                이렇게 풀었다
              </p>
              <p className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] text-[#3A2A20] leading-snug">
                {slide.solution}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

interface DemoSlidesRangeProps {
  slides: readonly DemoSlideItem[];
  markFirstAsDemoAnchor?: boolean;
}

export function DemoSlidesRange({
  slides,
  markFirstAsDemoAnchor = false,
}: DemoSlidesRangeProps) {
  return (
    <>
      {slides.map((slide, idx) => (
        <DemoSlideCard
          key={slide.clip}
          slide={slide}
          isFirstDemo={markFirstAsDemoAnchor && idx === 0}
        />
      ))}
    </>
  );
}
