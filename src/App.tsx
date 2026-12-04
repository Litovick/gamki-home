import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroVideoSection } from './components/IntroVideoSection';
import { CoreFeaturesSection } from './components/CoreFeaturesSection';
import { CareerLinkSection } from './components/CareerLinkSection';
import { EvolutionSection } from './components/EvolutionSection';
import { WidgetWatchSection } from './components/WidgetWatchSection';
import { QuizPromoBanner } from './components/QuizPromoBanner';
import { ProjectInfoSection } from './components/ProjectInfoSection';
import { PotatoQuizView } from './components/PotatoQuizView';
import { MalangPotatoView } from './components/MalangPotatoView';
import {
  InterviewSlide,
  RevolvingSlide,
  StaySlide,
  SurveySlide,
} from './components/presentation/PresentationIntroSlides';
import {
  IdeaSlide,
  NextSlide,
  PovSlide,
  TestSlide,
} from './components/presentation/PresentationStrategySlides';
import { DemoSlidesRange } from './components/presentation/DemoSlides';
import { applyCustomPotatoCursors } from './utils/customCursor';
import { PotatoTypeId, buildQuizHash } from './utils/potatoQuizLogic';
import {
  AppRouteState,
  MALANG_HASH,
  parseAppRoute,
} from './utils/malangLogic';
import {
  clearSavedPotatoType,
  readSavedPotatoType,
  savePotatoType,
} from './utils/potatoPropsSprite';
import {
  DEMO_SLIDES_AFTER_WATCH,
  DEMO_SLIDES_BEFORE_WATCH,
  getAdjacentSlideIndex,
  resolveSlideKeyDirection,
} from './utils/presentationLogic';

function readCurrentRoute(): AppRouteState {
  if (typeof window === 'undefined') {
    return { view: 'home' };
  }
  return parseAppRoute(window.location.hash, window.location.search);
}

export default function App() {
  const [route, setRoute] = useState<AppRouteState>(readCurrentRoute);
  const [savedPotatoType, setSavedPotatoType] = useState<PotatoTypeId | null>(
    () => readSavedPotatoType()
  );

  useEffect(() => applyCustomPotatoCursors(), []);

  // 데스크톱 메인 발표 화면에서만 scroll-snap 활성화
  useEffect(() => {
    const root = document.documentElement;
    if (route.view === 'home') {
      root.classList.add('presentation-snap');
    } else {
      root.classList.remove('presentation-snap');
    }
    return () => {
      root.classList.remove('presentation-snap');
    };
  }, [route.view]);

  // 메인 발표 화면 전용 키보드 단축키 (↓·PageDown·Space / ↑·PageUp)
  useEffect(() => {
    if (route.view !== 'home') return;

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
  }, [route.view]);

  useEffect(() => {
    const syncFromUrl = () => {
      const next = readCurrentRoute();
      setRoute(next);
      if (next.view === 'quiz' || next.view === 'malang') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  const handleOpenQuiz = useCallback(() => {
    const nextHash = buildQuizHash(null);
    const cleanUrl = `${window.location.pathname}${nextHash}`;
    window.history.pushState(null, '', cleanUrl);
    setRoute({ view: 'quiz', resultType: null });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenMalang = useCallback(() => {
    const cleanUrl = `${window.location.pathname}${MALANG_HASH}`;
    window.history.pushState(null, '', cleanUrl);
    setRoute({ view: 'malang' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSyncResultRoute = useCallback(
    (resultType: PotatoTypeId | null) => {
      const nextHash = buildQuizHash(resultType);
      const cleanUrl = `${window.location.pathname}${nextHash}`;
      window.history.replaceState(null, '', cleanUrl);
      setRoute({ view: 'quiz', resultType });
    },
    []
  );

  const handleSavePotatoType = useCallback((resultType: PotatoTypeId) => {
    savePotatoType(resultType);
    setSavedPotatoType(resultType);
  }, []);

  const handleResetPotatoType = useCallback(() => {
    clearSavedPotatoType();
    setSavedPotatoType(null);
  }, []);

  const handleGoHome = useCallback(() => {
    window.history.pushState(null, '', window.location.pathname);
    setRoute({ view: 'home' });
    setSavedPotatoType(readSavedPotatoType());
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (route.view === 'quiz') {
    return (
      <PotatoQuizView
        initialResultType={route.resultType}
        onSyncResultRoute={handleSyncResultRoute}
        onResultSaved={handleSavePotatoType}
        onGoHome={handleGoHome}
      />
    );
  }

  if (route.view === 'malang') {
    return <MalangPotatoView onGoHome={handleGoHome} />;
  }

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#3A2A20]">
      <Navbar onOpenQuiz={handleOpenQuiz} />

      <main>
        {/* 0. 히어로 (#intro) */}
        <HeroSection
          savedPotatoType={savedPotatoType}
          onResetPotatoType={handleResetPotatoType}
          onOpenMalang={handleOpenMalang}
        />

        {/* 1. ① 오프닝 (#stay) */}
        <StaySlide />

        {/* 2. ② 춘천 회전문 (#revolving) */}
        <RevolvingSlide />

        {/* 3. ③-1 인터뷰 (#interview) */}
        <InterviewSlide />

        {/* 4. ③-2 설문 (#survey) */}
        <SurveySlide />

        {/* 5. ④ 문제 정의 (#pov) */}
        <PovSlide />

        {/* 6. ⑤ 아이디어 (#idea) */}
        <IdeaSlide />

        {/* 7. ⑥ 감자 키우기 시연 (1~7번 → #widget-watch → 8~11번) */}
        <DemoSlidesRange
          slides={DEMO_SLIDES_BEFORE_WATCH}
          markFirstAsDemoAnchor
        />
        <WidgetWatchSection />
        <DemoSlidesRange slides={DEMO_SLIDES_AFTER_WATCH} />

        {/* 8. ⑦ 테스트하고 바꾼 것 (#test) */}
        <TestSlide />

        {/* 9. ⑧ 한계, 다음 단계, 마무리 (#next) */}
        <NextSlide />

        {/* 10. 앱 자세히 보기 (질문 받을 때) */}
        <div
          id="app-details"
          data-slide-section="true"
          className="slide-snap scroll-mt-16 bg-[#FAF6EC] border-t-2 border-[#3A2A20]/15 py-10 sm:py-12"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center space-y-1.5">
            <p className="font-display text-sm sm:text-base text-[#3D7D47]">
              참고 자료 · Q&amp;A
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#3A2A20]">
              앱 자세히 보기 (질문 받을 때)
            </h2>
          </div>
        </div>
        <CoreFeaturesSection />
        <CareerLinkSection />
        <EvolutionSection />
        <IntroVideoSection />
        <QuizPromoBanner onStartQuiz={handleOpenQuiz} />

        {/* 11. 프로젝트 정보 (#project) */}
        <ProjectInfoSection />
      </main>
    </div>
  );
}
