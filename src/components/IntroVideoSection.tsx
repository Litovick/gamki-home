import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { Reveal } from './Reveal';
import StageTrail from './presentation/StageTrail';

export const INTRO_VIDEO_SRC = '/gamki%20video.mp4';

export function IntroVideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasVideoFrame, setHasVideoFrame] = useState(false);
  const [videoLoadFailed, setVideoLoadFailed] = useState(false);

  const handlePlayFromStart = () => {
    const video = videoRef.current;
    setIsPlaying(true);

    if (!video) return;

    try {
      video.currentTime = 0;
    } catch {
      // 메타데이터 로드 전 currentTime 설정 예외 무시
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // 브라우저 정책이나 파일 미존재로 재생 실패 시 에러 없이 유지
      });
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    const video = videoRef.current;
    if (video) {
      try {
        video.currentTime = 0;
      } catch {
        // 무시
      }
    }
  };

  return (
    <section
      id="intro-video"
      aria-label="감자 키우기 40초 소개 영상"
      data-slide-section="true"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 short:py-4! bg-[#FAF6EC] border-t-2 border-[#3A2A20]/12"
    >
      <div
        data-testid="intro-video-content"
        className="w-full max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] mx-auto px-4 sm:px-6 lg:flex lg:items-center lg:justify-center lg:gap-20"
      >
        <Reveal className="max-w-2xl space-y-2.5 mb-6 sm:mb-7 lg:mb-0 lg:shrink-0">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">
              ⑥ 감자 키우기
            </p>
            <StageTrail stage="프로토타입" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-[#3A2A20]">
            40초 소개 영상
          </h2>
          <p className="text-base sm:text-lg text-[#5B493E]">
            워킹 프로토타입: 웹과 아이폰에서 실제로 돌아가는 앱으로 만들어 바로 써 보게 했다
          </p>
        </Reveal>

        <Reveal delayMs={80} className="lg:shrink-0">
          <div
            data-testid="intro-video-card"
            className="mx-auto w-full max-w-[20rem] lg:w-[calc((100vh-10rem)*9/16)] lg:max-w-none rounded-[28px] bg-[#FFFDF7] border-2 border-[#3A2A20] p-2.5 shadow-[0_3px_0_#3A2A20]"
          >
            <div
              data-testid="intro-video-player-frame"
              className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border-2 border-[#3A2A20]/20 bg-[#FAF6EC]"
            >
              <video
                ref={videoRef}
                src={INTRO_VIDEO_SRC}
                playsInline
                preload="metadata"
                controls={isPlaying}
                onLoadedData={() => {
                  setHasVideoFrame(true);
                  setVideoLoadFailed(false);
                }}
                onError={() => {
                  setHasVideoFrame(false);
                  setVideoLoadFailed(true);
                }}
                onEnded={handleVideoEnded}
                className={`w-full h-full object-contain bg-[#FAF6EC] transition-opacity duration-200 ${
                  hasVideoFrame || isPlaying ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* 초기 및 재생 종료 후 표시되는 커스텀 재생 버튼 오버레이 */}
              {!isPlaying && (
                <button
                  type="button"
                  data-testid="intro-video-play-overlay"
                  onClick={handlePlayFromStart}
                  aria-label="40초 소개 영상 재생"
                  className={`group absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-3.5 sm:gap-4 px-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-[#3D7D47] ${
                    hasVideoFrame
                      ? 'bg-[#FFFDF7]/50 hover:bg-[#FFFDF7]/35 backdrop-blur-[2px]'
                      : 'bg-[#F3ECDD] hover:bg-[#EFE7D5]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#3D7D47] group-hover:bg-[#32693B] group-hover:scale-105 group-active:scale-95 text-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] flex items-center justify-center transition-all duration-150"
                  >
                    <Play
                      className="w-7 h-7 sm:w-9 sm:h-9 fill-current translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>

                  <span className="inline-flex items-center justify-center px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] font-display text-sm sm:text-base text-[#3A2A20] whitespace-nowrap">
                    40초 소개 영상 재생
                  </span>
                </button>
              )}

              {/* 영상 파일 미업로드 상태에서 재생 버튼 클릭 시 검은 화면 대신 따뜻한 안내 표시 */}
              {isPlaying && videoLoadFailed && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#FAF6EC]/95 px-4 text-center">
                  <p className="font-display text-base sm:text-lg text-[#3A2A20]">
                    소개 영상을 불러오고 있어요
                  </p>
                  <p className="text-xs sm:text-sm text-[#3A2A20]">
                    영상 파일(<code>/gamki video.mp4</code>)이 준비되면 바로
                    재생돼요.
                  </p>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
