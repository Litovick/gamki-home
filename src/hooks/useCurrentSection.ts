import { useEffect, useState } from 'react';
import { PRESENTATION_NAV_ITEMS, type PresentationNavItem } from '../utils/presentationLogic';

/** 화면 위쪽 40% 선을 지난 마지막 발표 목차 항목. 첫 화면(히어로)에서는 null */
export function useCurrentSection(): PresentationNavItem | null {
  const [current, setCurrent] = useState<PresentationNavItem | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let found: PresentationNavItem | null = null;
      for (const item of PRESENTATION_NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) found = item;
      }
      setCurrent((prev) => (prev?.id === found?.id ? prev : found));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return current;
}
