import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import {
  PRESENTATION_NAV_ITEMS,
  scrollToSectionById,
  type PresentationNavItem,
} from '../utils/presentationLogic';

const NAV_ITEMS = [
  { id: 'intro', label: '소개' },
  { id: 'stay', label: '문제' },
  { id: 'idea', label: '아이디어' },
  { id: 'intro-video', label: '시연' },
  { id: 'next', label: '다음 단계' },
  { id: 'project', label: '프로젝트 정보' },
] as const;

interface NavbarProps {
  onOpenQuiz: () => void;
  /** 지금 보고 있는 발표 장. 헤더 로고 옆에 고정 표시 */
  current?: PresentationNavItem | null;
}

export function Navbar({ onOpenQuiz, current = null }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [presentationOpen, setPresentationOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!presentationOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setPresentationOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPresentationOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [presentationOpen]);

  const handleJumpSection = (sectionId: string) => {
    setMenuOpen(false);
    setPresentationOpen(false);
    scrollToSectionById(sectionId);
  };

  const handleQuizClick = () => {
    setMenuOpen(false);
    setPresentationOpen(false);
    onOpenQuiz();
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#FFFDF7]/92 backdrop-blur-md border-b-2 border-[#3A2A20]/15">
      <div className="max-w-6xl min-[1400px]:max-w-none min-[1400px]:pl-6 min-[1400px]:pr-8 mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-5">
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

        {/* 지금 보고 있는 장 */}
        <p
          aria-live="polite"
          className={`mr-auto min-w-0 hidden lg:flex items-baseline gap-2 border-l-2 border-[#3A2A20]/15 pl-4 font-display text-lg text-[#3A2A20] transition-opacity duration-200 ${
            current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {current && (
            <>
              <span className="shrink-0 text-[#3D7D47]">{current.badge}</span>
              <span className="truncate">{current.label}</span>
            </>
          )}
        </p>

        {/* 우측 데스크톱 메뉴 + 발표 드롭다운 + 감자 유형 테스트 알약 버튼 */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          <nav
            aria-label="주요 메뉴"
            className="flex items-center gap-4 lg:gap-6 text-[16px] text-[#3A2A20]"
          >
            {/* 발표 ①~⑧ 드롭다운: 왼쪽 목차가 나오는 1400px~에서는 숨김 */}
            <div ref={dropdownRef} className="relative min-[1400px]:hidden">
              <button
                type="button"
                data-testid="presentation-dropdown-btn"
                aria-expanded={presentationOpen}
                aria-haspopup="menu"
                onClick={() => setPresentationOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1.5 px-2.5 rounded-xl bg-[#E9F3DF] hover:bg-[#DCECCB] border-2 border-[#3A2A20]/25 hover:border-[#3A2A20] font-display text-[15.5px] text-[#3A2A20] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47]"
              >
                <span>발표</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-4 h-4 text-[#3D7D47] transition-transform duration-150 ${
                    presentationOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {presentationOpen && (
                <div
                  role="menu"
                  data-testid="presentation-dropdown-menu"
                  aria-label="발표 목차 바로가기"
                  className="absolute right-0 lg:left-0 mt-2 w-80 rounded-2xl bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] p-2 z-50"
                >
                  {PRESENTATION_NAV_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleJumpSection(item.id)}
                      className="w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-[#3A2A20] hover:bg-[#F3ECDD] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47]"
                    >
                      <span className="font-display text-[#8A796D] w-9 shrink-0 whitespace-nowrap">
                        {item.badge}
                      </span>
                      <span className="font-display truncate">{item.label}</span>
                      {item.stage && (
                        <span className="ml-auto shrink-0 text-xs text-[#8A796D]">
                          {item.stage}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleJumpSection(item.id);
                }}
                className="whitespace-nowrap shrink-0 py-1.5 border-b-2 border-transparent hover:border-[#3D7D47] hover:text-[#3A2A20] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47] rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleQuizClick}
            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#3D7D47] hover:bg-[#32693B] active:translate-y-0.5 text-[#FFFDF7] font-display text-sm border-2 border-[#3A2A20] shadow-[0_2px_0_#3A2A20] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47] focus-visible:ring-offset-1"
          >
            감자 테스트
          </button>
        </div>

        {/* 모바일 우측: 짧은 알약 버튼 + 메뉴 버튼 */}
        <div className="md:hidden flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleQuizClick}
            className="inline-flex items-center justify-center px-3 py-1.5 rounded-full bg-[#3D7D47] hover:bg-[#32693B] text-[#FFFDF7] font-display text-xs border-2 border-[#3A2A20] shadow-[0_2px_0_#3A2A20] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47]"
          >
            감자 테스트
          </button>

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
          <div className="pb-2.5 mb-2.5 border-b border-dashed border-[#3A2A20]/18">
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

          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleJumpSection(item.id)}
                  className="w-full text-left block px-3 py-2.5 rounded-xl text-base text-[#3A2A20] hover:bg-[#F3ECDD] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
