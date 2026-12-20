import {
  PRESENTATION_NAV_ITEMS,
  scrollToSectionById,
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

/** 5 Elements 영어 이름. 목차에서 단계가 바뀌는 곳 위에 붙인다 */
const STAGE_EN: Record<DesignStage, string> = {
  공감화: 'Empathize',
  정의: 'Define',
  발상: 'Ideate',
  프로토타입: 'Prototype',
  평가: 'Test',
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

/** 넓은 화면(1400px~)에서 왼쪽에 고정되는 발표 목차. 단계별로 묶고, 지금 보는 장은 옅은 바탕으로 표시 */
export function PresentationToc({ current }: PresentationTocProps) {
  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSectionById(id);
  };
  const base =
    'flex items-baseline gap-2 rounded-lg px-2 leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7D47]';

  return (
    <nav
      aria-label="발표 목차"
      className="hidden min-[1400px]:flex flex-col fixed left-0 top-16 bottom-0 w-60 z-30 bg-[#FFFDF7] border-r-2 border-[#3A2A20]/15 px-4 pt-7 pb-6 overflow-y-auto"
    >
      <p className="px-2 font-display text-sm text-[#8A796D] mb-2">목차</p>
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
