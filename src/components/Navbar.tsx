import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PresentationToc } from './PresentationToc';
import {
  PRESENTATION_NAV_ITEMS,
  STAGE_EASY,
  STAGE_EN,
  scrollToSectionById,
  type PresentationNavItem,
} from '../utils/presentationLogic';

interface NavbarProps {
  /** 지금 보고 있는 발표 장. 헤더 로고 옆에 고정 표시 */
  current?: PresentationNavItem | null;
}

export function Navbar({ current = null }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const handleJumpSection = (sectionId: string) => {
    setMenuOpen(false);
    scrollToSectionById(sectionId);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#FFFDF7]/92 backdrop-blur-md border-b-2 border-[#3A2A20]/15">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-5">
        {/* 좌측 로고 */}
        <a
          href="#intro"
          onClick={(e) => {
            e.preventDefault();
            handleJumpSection('intro');
          }}
          className="inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 rounded-xl py-1 pr-1 sm:pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47]"
        >
          <span className="inline-flex items-center justify-center w-9 h-10 shrink-0">
            <img
              src="/mascot/happy.webp"
              alt="감자 키우기 로고 아이콘"
              referrerPolicy="no-referrer"
              className="w-9 h-10 object-contain"
            />
          </span>
          <span className="font-display text-xl sm:text-2xl tracking-tight text-[#3A2A20]">
            감자 키우기
          </span>
        </a>

        {/* 접이식 발표 목차: 버튼에 지금 장 이름 */}
        <PresentationToc current={current} />

        {/* 지금 보고 있는 장 */}
        <p
          aria-live="polite"
          className={`mr-auto min-w-0 hidden lg:flex items-baseline gap-2 border-l-2 border-[#3A2A20]/15 pl-4 font-display text-lg text-[#3A2A20] transition-opacity duration-200 ${
            current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* 지금 장이 속한 단계(상위 목차). 단계가 없는 ①·⑧은 장 이름 */}
          {current &&
            (current.stage ? (
              <>
                <span className="shrink-0 text-[#3D7D47]">{STAGE_EN[current.stage]} 단계</span>
                <span className="truncate font-sans text-base text-[#5B493E]">
                  ({STAGE_EASY[current.stage]})
                </span>
              </>
            ) : (
              <span className="truncate">{current.label}</span>
            ))}
        </p>

        {/* 모바일 우측: 짧은 알약 버튼 + 메뉴 버튼 */}
        <div className="md:hidden flex items-center gap-2 shrink-0">

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border-2 border-[#3A2A20]/20 bg-[#FFFDF7] text-[#3A2A20] hover:bg-[#F3EEE2] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* 모바일 드롭다운 메뉴 */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="모바일 주요 메뉴"
          className="md:hidden border-t border-[#3A2A20]/10 bg-[#FFFDF7] px-4 py-3 shadow-md max-h-[80vh] overflow-y-auto"
        >
          <div>
            <p className="px-3 pb-1.5 font-display text-xs text-[#5B493E]">
              발표 목차 (①~⑧)
            </p>
            <div className="grid grid-cols-2 gap-1">
              {PRESENTATION_NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJumpSection(item.id)}
                  className="text-left flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-[#3A2A20] hover:bg-[#F3ECDD] transition-colors cursor-pointer"
                >
                  <span className="font-display text-[#8A796D] shrink-0">
                    {item.badge}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

        </nav>
      )}
    </header>
  );
}
