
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

/** 맨 아래 한 줄: 만든 도구 */
export function SiteFooter() {
  return (
    <footer className="bg-[#FFFDF7] border-t-2 border-[#3A2A20]/15 py-9">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div className="font-display text-lg text-[#3A2A20]">
          감자 키우기 · 프로젝트 홈페이지
        </div>
        <div className="text-xs sm:text-sm text-[#3A2A20] leading-relaxed text-center sm:text-right">
          <p>개발 : Claude Code, GitHub, Vercel, Xcode, Google AI Studio</p>
          <p>기획 : Figma</p>
        </div>
      </div>
    </footer>
  );
}
