import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ListOrdered } from 'lucide-react';
import {
  PRESENTATION_NAV_ITEMS,
  scrollToSectionById,
  STAGE_EASY,
  STAGE_EN,
  type DesignStage,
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

type StageRow = { kind: 'stage'; stage: DesignStage | null };
type GroupRow = { kind: 'group'; badge: string; label: string; first: PresentationNavItem; children: string[] };
type TocRow = { kind: 'item'; item: PresentationNavItem; sub: boolean } | GroupRow | StageRow;

function buildRows(): TocRow[] {
  const rows: TocRow[] = [];
  let group = null as GroupRow | null;
  let stage: DesignStage | undefined;
  for (const item of PRESENTATION_NAV_ITEMS) {
    if (item.stage !== stage && (item.stage || stage)) rows.push({ kind: 'stage', stage: item.stage ?? null });
    stage = item.stage;
    const parent = item.badge.split('-')[0];
    const sub = parent in GROUP_LABELS;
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

/**
 * 헤더 로고 옆에 붙은 접이식 발표 목차. 버튼에 지금 장 이름이 나오고, 헤더와 함께 스크롤을 따라다닌다.
 * 단계별로 묶고, 지금 보는 장은 옅은 바탕으로 표시
 */
export function PresentationToc({ current }: PresentationTocProps) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);

  // 바깥을 누르거나 Esc를 누르면 접기
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToSectionById(id);
  };
  const base =
    'flex items-baseline gap-2 rounded-lg px-2 leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47]';

  return (
    <div ref={boxRef} className="relative hidden md:block shrink-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="presentation-toc"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#3A2A20]/25 hover:border-[#3A2A20] bg-[#FFFDF7]/95 backdrop-blur px-3 py-1.5 font-display text-sm text-[#3A2A20] shadow-[0_2px_0_rgba(58,42,32,0.25)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47]"
      >
        <ListOrdered aria-hidden="true" className="w-4 h-4 text-[#3D7D47] shrink-0" />
        목차
        {current && (
          <>
            <span aria-hidden="true" className="text-[#3A2A20]/30">|</span>
            <span className="max-w-[16rem] truncate">
              <span className="text-[#8A796D] mr-1">{current.badge}</span>
              {current.label}
            </span>
          </>
        )}
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-[#8A796D] transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <nav
          id="presentation-toc"
          aria-label="발표 목차"
          className="absolute left-0 top-full mt-2 w-60 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] px-3 py-3"
        >
          <ol className="flex flex-col gap-0.5">
            {ROWS.map((row) => {
              if (row.kind === 'stage') {
                if (!row.stage) return <li key="stage-end" aria-hidden="true" className="h-3" />;
                const here = current?.stage === row.stage;
                return (
                  <li
                    key={`stage-${row.stage}`}
                    className={`mt-3 mb-0.5 px-2 font-display text-xs transition-colors ${
                      here ? 'text-[#3D7D47]' : 'text-[#3D7D47]/55'
                    }`}
                  >
                    {STAGE_EN[row.stage]} 단계
                    <span className="block font-sans text-[11.5px] leading-tight">{STAGE_EASY[row.stage]}</span>
                  </li>
                );
              }
    
              if (row.kind === 'group') {
                const inGroup = !!current && row.children.includes(current.id);
                return (
                  <li key={`group-${row.badge}`}>
                    <a
                      href={`#${row.first.id}`}
                      onClick={jump(row.first.id)}
                      className={`${base} py-1.5 text-[14.5px] ${
                        inGroup ? 'text-[#3A2A20] font-display' : 'text-[#8A796D] hover:text-[#3A2A20]'
                      }`}
                    >
                      <span className="w-6 shrink-0 font-display text-xs tabular-nums">{row.badge}</span>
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
                    onClick={jump(item.id)}
                    className={`${base} ${sub ? 'ml-6 py-1 text-[13.5px]' : 'py-1.5 text-[14.5px]'} ${
                      on
                        ? 'bg-[#3A2A20]/[0.07] text-[#3A2A20] font-display'
                        : 'text-[#8A796D] hover:text-[#3A2A20] hover:bg-[#3A2A20]/[0.03]'
                    }`}
                  >
                    <span className={`shrink-0 font-display text-xs tabular-nums ${sub ? 'w-5' : 'w-6'}`}>
                      {sub ? (item.badge.includes('-') ? `-${item.badge.split('-')[1]}` : '·') : item.badge}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      )}
    </div>
  );
}
