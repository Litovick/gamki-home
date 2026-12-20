import {
  PRESENTATION_NAV_ITEMS,
  scrollToSectionById,
  type PresentationNavItem,
} from '../utils/presentationLogic';

interface PresentationTocProps {
  current: PresentationNavItem | null;
}

/** 넓은 화면(1400px~)에서 왼쪽에 고정되는 발표 목차. 지금 보는 장은 진하게 + 왼쪽 줄 */
export function PresentationToc({ current }: PresentationTocProps) {
  return (
    <nav
      aria-label="발표 목차"
      className="hidden min-[1400px]:flex flex-col fixed left-0 top-16 bottom-0 w-56 z-30 bg-[#FFFDF7] border-r-2 border-[#3A2A20]/15 px-5 pt-8 pb-6 overflow-y-auto"
    >
      <p className="font-display text-sm text-[#8A796D] mb-3">목차</p>
      <ol className="border-l-2 border-[#3A2A20]/12">
        {PRESENTATION_NAV_ITEMS.map((item) => {
          const on = current?.id === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSectionById(item.id);
                }}
                className={`-ml-0.5 flex items-baseline gap-2 border-l-2 py-1.5 pl-3.5 text-[14.5px] leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47] rounded-r-md ${
                  on
                    ? 'border-[#3A2A20] text-[#3A2A20] font-display'
                    : 'border-transparent text-[#8A796D] hover:text-[#3A2A20]'
                }`}
              >
                <span className="w-8 shrink-0 font-display text-xs tabular-nums">{item.badge}</span>
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
