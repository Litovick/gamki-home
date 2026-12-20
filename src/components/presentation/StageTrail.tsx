import type { DesignStage } from '../../utils/presentationLogic';

interface StageTrailProps {
  /** 이 장이 속한 단계 (헤더·왼쪽 목차가 보여 주므로 여기서는 화면에 안 씀) */
  readonly stage: DesignStage;
  /** 이 장에서 쓴 디자인씽킹 도구 이름 (예: 서비스 사파리) */
  readonly detail?: string;
  /** 어두운 바탕(남색 장)에서는 'dark' */
  readonly tone?: 'light' | 'dark';
}

/**
 * 장 이름표 옆에 붙는 도구 이름. 단계는 헤더와 왼쪽 목차에 나오므로 도구가 있는 장만 표시
 */
export default function StageTrail({ detail, tone = 'light' }: StageTrailProps) {
  if (!detail) return null;
  const dark = tone === 'dark';
  return (
    <span
      className={`inline-flex items-center gap-1.5 align-middle font-display text-sm sm:text-base ${
        dark ? 'text-[#FFFDF7]/80' : 'text-[#5B493E]'
      }`}
    >
      <span aria-hidden="true" className={dark ? 'text-[#FFFDF7]/40' : 'text-[#8A796D]/70'}>
        ·
      </span>
      {detail}
    </span>
  );
}
