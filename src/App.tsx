import { useCallback, useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MalangPotatoView } from './components/MalangPotatoView';
import { MALANG_HASH, parseAppRoute } from './utils/malangLogic';
import { Navbar } from './components/Navbar';
import { IntroVideoSection } from './components/IntroVideoSection';
import { WidgetWatchSection } from './components/WidgetWatchSection';
import { PortfolioSection } from './components/PortfolioSection';
import { SiteFooter } from './components/ProjectInfoSection';
import { useCurrentSection } from './hooks/useCurrentSection';
import {
  InterviewSlide,
  QuestionsSlide,
  RevolvingSlide,
  StaySlide,
  SurveySlide,
} from './components/presentation/PresentationIntroSlides';
import {
  IdeaSlide,
  NextSlide,
  TestSlide,
  PovSlide,
} from './components/presentation/PresentationStrategySlides';
import {
  EmpathyMapSlide,
  IdeateSlide,
  PersonaSlide,
  SafariSlide,
} from './components/presentation/PresentationResearchSlides';
import { DemoSlidesRange } from './components/presentation/DemoSlides';
import { applyCustomPotatoCursors } from './utils/customCursor';
import {
  DEMO_SLIDES_AFTER_WATCH,
  DEMO_SLIDES_BEFORE_WATCH,
  getAdjacentSlideIndex,
  resolveSlideKeyDirection,
} from './utils/presentationLogic';

/** 첫 화면 감자를 연달아 누르면 열리는 말랑 감자(#malang). 그 밖의 주소는 발표 화면 */
function readIsMalang(): boolean {
  if (typeof window === 'undefined') return false;
  return parseAppRoute(window.location.hash, window.location.search).view === 'malang';
}

export default function App() {
  const [malang, setMalang] = useState(readIsMalang);

  useEffect(() => applyCustomPotatoCursors(), []);
  const currentSection = useCurrentSection();

  // 데스크톱 발표 화면 scroll-snap
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('presentation-snap');
    return () => {
      root.classList.remove('presentation-snap');
    };
  }, []);

  // 메인 발표 화면 전용 키보드 단축키 (↓·PageDown·Space / ↑·PageUp)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const direction = resolveSlideKeyDirection({
        key: e.key,
        ctrlKey: e.ctrlKey,
        metaKey: e.metaKey,
        altKey: e.altKey,
        shiftKey: e.shiftKey,
        targetTagName: target?.tagName ?? null,
        targetRole: target?.getAttribute('role') ?? null,
        isContentEditable: Boolean(target?.isContentEditable),
      });

      if (!direction) return;

      const sections = Array.from(
        document.querySelectorAll<HTMLElement>('[data-slide-section="true"]')
      );
      if (sections.length === 0) return;

      const headerHeight = Math.round(
        document.querySelector('header')?.getBoundingClientRect().height ?? 64
      );
      const tops = sections.map((el) =>
        Math.round(window.scrollY + el.getBoundingClientRect().top)
      );
      const nextIdx = getAdjacentSlideIndex(
        tops,
        window.scrollY + headerHeight,
        direction,
        40
      );
      if (nextIdx === null) return;

      e.preventDefault();
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      sections[nextIdx].scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const sync = () => setMalang(readIsMalang());
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const handleOpenMalang = useCallback(() => {
    window.history.pushState(null, '', `${window.location.pathname}${MALANG_HASH}`);
    setMalang(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleGoHome = useCallback(() => {
    window.history.pushState(null, '', window.location.pathname);
    setMalang(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (malang) {
    return <MalangPotatoView onGoHome={handleGoHome} />;
  }

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#3A2A20]">
      <Navbar current={currentSection} />

      <main>
        {/* 0. 첫 화면 (#intro) */}
        <HeroSection onOpenMalang={handleOpenMalang} />

        {/* 1. ① 오프닝 (#stay) */}
        <StaySlide />

        {/* 2. ② 춘천 회전문 (#revolving) */}
        <RevolvingSlide />

        {/* ③ 인터뷰·설문에서 물은 질문 (#questions) */}
        <QuestionsSlide />

        {/* 3. ③-1 인터뷰 (#interview) */}
        <InterviewSlide />

        {/* 4. ③-2 설문 (#survey) */}
        <SurveySlide />

        {/* ③-3 직접 찾아보기 (#safari), ③-4 하늘 (#persona) */}
        <SafariSlide />
        <PersonaSlide />
        <EmpathyMapSlide />

        {/* 5. ④ 문제 정의 (#pov) */}
        <PovSlide />

        {/* 6. ⑤-1 아이디어 내기 (#ideate), ⑤-2 다른 앱과 비교 (#idea) */}
        <IdeateSlide />
        <IdeaSlide />

        {/* 7. ⑥ 감자 키우기: 40초 소개 영상 → 시연 1~4번 → #portfolio → 5~7번 → #widget-watch → 8~11번 */}
        <IntroVideoSection />
        <DemoSlidesRange
          slides={DEMO_SLIDES_BEFORE_WATCH.slice(0, 4)}
          markFirstAsDemoAnchor
        />
        <PortfolioSection />
        <DemoSlidesRange slides={DEMO_SLIDES_BEFORE_WATCH.slice(4)} />
        <WidgetWatchSection />
        <DemoSlidesRange slides={DEMO_SLIDES_AFTER_WATCH} />

        {/* 8. ⑦ 평가: 앱 테스트에서 들은 말 (#test) */}
        <TestSlide />

        {/* 9. ⑧ 한계, 다음 단계, 마무리 (#next) */}
        <NextSlide />

        <SiteFooter />
      </main>
    </div>
  );
}
