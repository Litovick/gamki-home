import { DESIGN_STAGES, type DesignStage } from '../../utils/presentationLogic';

interface StageTrailProps {
  readonly stage: DesignStage;
  /** 지금 모드 옆 괄호 설명 (예: 배경 조사) */
  readonly detail?: string;
  /** 어두운 바탕(남색 장)에서는 'dark' */
  readonly tone?: 'light' | 'dark';
}

/**
 * 장 이름표 옆에 붙는 디자인씽킹 모드 표시: 공감화 › 정의 › 발상 › 프로토타입 › 평가
 * 지금 장의 모드만 진하게 밑줄, 나머지는 흐리게
 */
export default function StageTrail({ stage, detail, tone = 'light' }: StageTrailProps) {
  const dark = tone === 'dark';
  return (
    <span
      aria-label={`디자인씽킹 모드: ${stage}${detail ? ` (${detail})` : ''}`}
      className="inline-flex items-center gap-1.5 align-middle font-display text-sm sm:text-base"
    >
      {DESIGN_STAGES.map((name, index) => {
        const current = name === stage;
        return (
          <span key={name} aria-hidden="true" className="inline-flex items-center gap-1.5">
            {index > 0 && (
              <span className={dark ? 'text-[#FFFDF7]/35' : 'text-[#8A796D]/60'}>›</span>
            )}
            <span
              className={
                current
                  ? `underline decoration-2 underline-offset-4 ${
                      dark ? 'text-[#FFFDF7] decoration-[#E8C284]' : 'text-[#3A2A20] decoration-[#C45C3B]'
                    }`
                  : dark
                    ? 'text-[#FFFDF7]/45'
                    : 'text-[#8A796D]'
              }
            >
              {name}
            </span>
            {current && detail && (
              <span className={dark ? 'text-[#FFFDF7]/80' : 'text-[#5B493E]'}>({detail})</span>
            )}
          </span>
        );
      })}
    </span>
  );
}
