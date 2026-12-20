import { useEffect, useRef, useState } from 'react';
import { Reveal } from '../Reveal';
import { DemoSlideItem } from '../../utils/presentationLogic';
import StageTrail from './StageTrail';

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
  const dense = Boolean(slide.details?.length || slide.faces?.length);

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
      className={`slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 short:py-4! border-t-2 border-[#3A2A20]/12 ${
        isAltSurface ? 'bg-[#FAF6EC]' : 'bg-[#FFFDF7]'
      }`}
    >
      <div className="max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] w-full mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* 왼쪽: 휴대폰 모양 틀 속 9:16 시연 클립 (데스크톱 화면 높이 70%) */}
        <Reveal className="lg:col-span-5 flex justify-center">
          <div className="relative rounded-[38px] bg-[#3A2A20] p-2.5 sm:p-3 border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20]">
            {/* 크림색 내부 테두리 */}
            <div className="relative rounded-[30px] border-[5px] border-[#FFFDF7] bg-[#F6F0E1] overflow-hidden aspect-[9/16] w-[248px] sm:w-[290px] lg:w-auto lg:h-[min(72vh,calc(100vh-11rem))] lg:max-h-[760px]">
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
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center bg-[#F3ECDD]">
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
                  <span className="text-xs text-[#5B493E] tabular-nums">
                    /demo/{slide.clip}.mp4
                  </span>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* 오른쪽: 번호, 기능 이름, 이런 문제에, 이렇게 풀었다, (있으면) 기능 설명 */}
        <Reveal
          delayMs={80}
          className={`lg:col-span-7 ${dense ? 'space-y-4 lg:space-y-5' : 'space-y-6 sm:space-y-8'}`}
        >
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <p className="tape-label">
                ⑥ 감자 키우기 시연 · {String(slide.number).padStart(2, '0')} / 11
              </p>
              <StageTrail stage="프로토타입" />
            </div>
            <h2
              className={`font-display text-[#3A2A20] leading-[1.15] ${
                dense ? 'text-3xl sm:text-4xl lg:text-5xl' : 'text-3xl sm:text-5xl lg:text-6xl'
              }`}
            >
              {slide.title}
            </h2>
          </div>

          <div className={dense ? 'space-y-3' : 'space-y-5'}>
            <div
              className={`rounded-[14px] bg-[#F3ECDD] border-2 border-[#3A2A20]/25 space-y-1 ${
                dense ? 'px-5 py-3' : 'px-6 py-5'
              }`}
            >
              <p className="font-display text-sm sm:text-base text-[#7A685B]">
                이런 문제에
              </p>
              <p
                className={`text-[#5B493E] leading-snug ${
                  dense ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl lg:text-[1.75rem]'
                }`}
              >
                {slide.problem}
              </p>
            </div>

            <div
              className={`rounded-[14px] bg-[#FFFDF7] border-3 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] space-y-1 ${
                dense ? 'px-5 py-4' : 'px-6 py-6'
              }`}
            >
              <p className="font-display text-sm sm:text-base text-[#5B493E]">
                이렇게 풀었다
              </p>
              <p
                className={`font-display text-[#3A2A20] leading-snug ${
                  dense ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl lg:text-[2.1rem]'
                }`}
              >
                {slide.solution}
              </p>
            </div>
          </div>

          {slide.faces && slide.faces.length > 0 && (
            <ol
              aria-label="미접속 일수별 감자 표정"
              className="grid grid-cols-4 gap-2 sm:gap-3"
            >
              {slide.faces.map((face) => (
                <li
                  key={face.label}
                  className="flex flex-col items-center rounded-2xl bg-[#FFFDF7] border-2 border-[#3A2A20]/20 px-2 py-2.5 text-center"
                >
                  <img
                    src={face.src}
                    alt={`${face.label} 감자`}
                    className="w-14 h-14 lg:w-16 lg:h-16 object-contain"
                  />
                  <span className="font-display text-lg text-[#3A2A20]">
                    {face.label}
                  </span>
                  <span className="text-sm sm:text-base text-[#5B493E] tabular-nums">
                    {face.caption}
                  </span>
                </li>
              ))}
            </ol>
          )}

          {slide.details && slide.details.length > 0 && (
            <ul className="space-y-2 sm:space-y-2.5">
              {slide.details.map((detail, idx) => (
                <li
                  key={detail}
                  className="flex gap-3 text-lg sm:text-xl lg:text-[1.35rem] text-[#3A2A20] leading-snug"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 w-7 h-7 rounded-full bg-[#E9F3DF] border-2 border-[#3D7D47]/50 font-display text-sm text-[#2F6B38] flex items-center justify-center tabular-nums"
                  >
                    {idx + 1}
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          )}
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
