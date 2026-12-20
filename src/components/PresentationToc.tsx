import {
  PRESENTATION_NAV_ITEMS,
  scrollToSectionById,
  type PresentationNavItem,
} from '../utils/presentationLogic';

interface PresentationTocProps {
  current: PresentationNavItem | null;
}

/** ③-1처럼 번호가 갈라지는 장을 묶을 상위 목차 이름 */
const GROUP_LABELS: Record<string, string> = {
  '③': '사용자 조사',
  '⑤': '아이디어',
};

type GroupRow = { kind: 'group'; badge: string; label: string; first: PresentationNavItem; children: string[] };
type TocRow = { kind: 'item'; item: PresentationNavItem; sub: boolean } | GroupRow;

function buildRows(): TocRow[] {
  const rows: TocRow[] = [];
  let group = null as GroupRow | null;
  for (const item of PRESENTATION_NAV_ITEMS) {
    const parent = item.badge.split('-')[0];
    const sub = item.badge.includes('-') && parent in GROUP_LABELS;
    if (!sub) {
      group = null;
    } else if (group && group.badge === parent) {
      group.children.push(item.id);
    } else {
      const next: GroupRow = { kind: 'group', badge: parent, label: GROUP_LABELS[parent], first: item, children: [item.id] };
      group = next;
      rows.push(next);
    }
    rows.push({ kind: 'item', item, sub });
  }
  return rows;
}

const ROWS = buildRows();

/** 넓은 화면(1400px~)에서 왼쪽에 고정되는 발표 목차. 지금 보는 장은 진하게 + 왼쪽 줄 */
export function PresentationToc({ current }: PresentationTocProps) {
  return (
    <nav
      aria-label="발표 목차"
      className="hidden min-[1400px]:flex flex-col fixed left-0 top-16 bottom-0 w-56 z-30 bg-[#FFFDF7] border-r-2 border-[#3A2A20]/15 px-5 pt-8 pb-6 overflow-y-auto"
    >
      <p className="font-display text-sm text-[#8A796D] mb-3">목차</p>
      <ol className="border-l-2 border-[#3A2A20]/12">
        {ROWS.map((row) => {
          if (row.kind === 'group') {
            const inGroup = !!current && row.children.includes(current.id);
            return (
              <li key={`group-${row.badge}`}>
                <a
                  href={`#${row.first.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSectionById(row.first.id);
                  }}
                  className={`-ml-0.5 flex items-baseline gap-2 border-l-2 border-transparent py-1.5 pl-3.5 text-[14.5px] leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47] rounded-r-md ${
                    inGroup ? 'text-[#3A2A20] font-display' : 'text-[#8A796D] hover:text-[#3A2A20]'
                  }`}
                >
                  <span className="w-8 shrink-0 font-display text-xs tabular-nums">{row.badge}</span>
                  <span>{row.label}</span>
                </a>
              </li>
            );
          }

          const { item, sub } = row;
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
                className={`-ml-0.5 flex items-baseline gap-2 border-l-2 leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47] rounded-r-md ${
                  sub ? 'py-1 pl-8 text-[13.5px]' : 'py-1.5 pl-3.5 text-[14.5px]'
                } ${
                  on
                    ? 'border-[#3A2A20] text-[#3A2A20] font-display'
                    : 'border-transparent text-[#8A796D] hover:text-[#3A2A20]'
                }`}
              >
                <span className={`shrink-0 font-display text-xs tabular-nums ${sub ? 'w-7' : 'w-8'}`}>
                  {sub ? `-${item.badge.split('-')[1]}` : item.badge}
                </span>
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
