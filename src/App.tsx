import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { IntroVideoSection } from './components/IntroVideoSection';
import { WidgetWatchSection } from './components/WidgetWatchSection';
import { SiteFooter } from './components/ProjectInfoSection';
import { PresentationToc } from './components/PresentationToc';
import { useCurrentSection } from './hooks/useCurrentSection';
import {
  InterviewSlide,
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

export default function App() {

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

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#3A2A20]">
      <Navbar current={currentSection} />
      <PresentationToc current={currentSection} />

      <main className="min-[1400px]:pl-60">
        {/* 1. ① 오프닝 (#stay) */}
        <StaySlide />

        {/* 2. ② 춘천 회전문 (#revolving) */}
        <RevolvingSlide />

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

        {/* 7. ⑥ 감자 키우기: 40초 소개 영상 → 시연 1~7번 → #widget-watch → 8~11번 */}
        <IntroVideoSection />
        <DemoSlidesRange
          slides={DEMO_SLIDES_BEFORE_WATCH}
          markFirstAsDemoAnchor
        />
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
