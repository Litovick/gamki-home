import { DEV_STACK, PLAN_STACK, type StackIcon } from './stackIcons';


export interface TeamMember {
  readonly studentId: string;
  readonly major: string;
  readonly name: string;
  readonly isClass22?: boolean;
}

export const TEAM_MEMBERS: readonly TeamMember[] = [
  { studentId: '20222594', major: '디지털미디어콘텐츠', name: '황도영', isClass22: true },
  { studentId: '20221043', major: '철학전공', name: '백승우', isClass22: true },
  { studentId: '20252517', major: '디지털미디어콘텐츠', name: '김서연' },
  { studentId: '20266638', major: '미래융합스쿨', name: '정세영' },
  { studentId: '20269110', major: '자율전공학부', name: '김서진' },
];

export function SproutPotatoBadge({ className = 'w-12 h-12 shrink-0' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="48"
      height="48"
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M48 32 C66 32 82 48 84 65 C85 78 74 88 52 88 C30 88 17 83 17 67 C17 48 30 32 48 32 Z"
        fill="#CFA75C"
        stroke="#111111"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <ellipse
        cx="73"
        cy="69"
        rx="3.2"
        ry="4.5"
        transform="rotate(28 73 69)"
        fill="#111111"
      />
      <ellipse
        cx="64"
        cy="77"
        rx="2.6"
        ry="3.8"
        transform="rotate(38 64 77)"
        fill="#111111"
      />
      <path
        d="M50 32 C50 25 50 22 50 18"
        stroke="#628E4C"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M50 19 C44 11 33 10 32 17 C31 23 42 24 50 19 Z"
        fill="#C6EA9F"
        stroke="#628E4C"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M50 19 C56 11 67 10 68 17 C69 23 58 24 50 19 Z"
        fill="#C6EA9F"
        stroke="#628E4C"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StackGroup({ title, items }: { title: string; items: readonly StackIcon[] }) {
  return (
    <div>
      <h3 className="font-display text-2xl sm:text-3xl text-[#3A2A20] text-center">
        {title}
      </h3>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-8">
        {items.map((item) => (
          <li key={item.name} className="w-36 flex flex-col items-center gap-3 text-center">
            <span className="size-20 sm:size-24 rounded-[14px] bg-white border-3 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] grid place-items-center">
              <svg viewBox="0 0 24 24" fillRule="evenodd" aria-hidden="true" className="size-11 sm:size-14">
                {item.paths.map((path) => (
                  <path key={path.d} d={path.d} fill={path.fill} />
                ))}
              </svg>
            </span>
            <div className="space-y-1 break-keep">
              <p className="font-display text-lg leading-snug text-[#3A2A20]">{item.name}</p>
              <p className="text-base leading-snug text-[#4A3B31] whitespace-pre-line">{item.use}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 맨 아래: 만든 도구 (개발·기획) */
export function SiteFooter() {
  return (
    <footer className="bg-[#FFFDF7] border-t-2 border-[#3A2A20]/15 py-12 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col xl:flex-row items-center xl:items-start justify-center gap-12 xl:gap-16">
          <StackGroup title="개발" items={DEV_STACK} />
          <StackGroup title="기획" items={PLAN_STACK} />
        </div>
        <p className="mt-12 font-display text-lg text-center text-[#3A2A20]">
          감자 키우기 · 프로젝트 홈페이지
        </p>
      </div>
    </footer>
  );
}
