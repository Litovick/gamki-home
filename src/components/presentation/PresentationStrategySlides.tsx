import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Mascot } from '../Mascot';
import { Reveal } from '../Reveal';
import { APP_LIVE_URL } from '../../utils/potatoLogic';
import { getRevealDelay } from '../../utils/revealLogic';
import StageTrail from './StageTrail';

const HMW_CARDS = [
  {
    text: '어떻게 하면 졸업 전에, 춘천에서 내 전공으로 일할 수 있는지 직접 알아보게 할까?',
    highlighted: true,
  },
  {
    text: '어떻게 하면 진로를 고를 때 춘천도 수도권과 나란히 후보에 오르게 할까?',
    highlighted: false,
  },
  {
    text: '어떻게 하면 “아직 준비 단계”라며 미루는 학생이 춘천 공고를 한 번이라도 찾아보게 할까?',
    highlighted: true,
  },
  {
    text: '어떻게 하면 “춘천엔 원하는 일자리도 대학원도 없다”는 학생도 남을 길을 찾게 할까?',
    highlighted: false,
  },
] as const;

const COMPARISON_ROWS = [
  {
    aspect: '지역',
    existing: '전국',
    ours: '춘천·강원 + 온라인',
  },
  {
    aspect: '누가 여나',
    existing: '이미 찾을 마음이 있는 사람',
    ours: '“아직 준비 단계”인 1~4학년',
  },
  {
    aspect: '다시 여는 이유',
    existing: '공고 알림',
    ours: '감자 (표정, 조르기, 위젯)',
  },
] as const;

const DUOLINGO_STEPS = [
  '캐릭터가 기다린다',
  '안 오면 조른다',
  '앱 아이콘 표정이 바뀐다',
] as const;

const QR_IMAGE_URL =
  'https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=https://gamja-kiugi.vercel.app/';

/**
 * ④ 문제 정의 (#pov)
 */
export function PovSlide() {
  return (
    <section
      id="pov"
      data-slide-section="true"
      aria-label="④ 문제 정의"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 short:py-4! bg-[#1A2747] text-[#FFFDF7] border-t-2 border-[#3A2A20]/20"
    >
      <div className="max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] w-full mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10 short:space-y-5!">
        <Reveal className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">
              ④ 문제 정의
            </p>
            <StageTrail stage="정의" tone="dark" />
          </div>
          <blockquote className="rounded-[14px] bg-[#FFFDF7] text-[#3A2A20] border-3 border-[#3A2A20] shadow-[0_3px_0_#0F172D] px-6 py-7 sm:px-10 sm:py-9 lg:py-6 short:py-5!">
            <p className="font-display text-xl sm:text-3xl lg:text-[1.8rem] leading-[1.45]">
              &ldquo;졸업 후 진로를 고민하는 춘천 대학생은 졸업하기 전에 춘천에서 내 전공으로
              일할 수 있는지 직접 확인해 볼 수 있어야 한다. 왜냐하면 춘천이 싫어서가 아니라,
              확인해 보기 전에 수도권이 기본 선택지가 되어 버리기 때문이다.&rdquo;
            </p>
          </blockquote>
          <dl className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-stretch gap-2 sm:gap-3 text-[#FFFDF7]">
            <div className="rounded-[12px] border-2 border-dashed border-[#FFFDF7]/45 px-4 py-2.5 lg:py-1.5">
              <dt className="text-sm text-[#FFFDF7]/65">겉으로 들린 문제</dt>
              <dd className="font-display text-lg sm:text-xl line-through decoration-[#FFFDF7]/50">&ldquo;춘천엔 일자리가 없다&rdquo;</dd>
            </div>
            <span aria-hidden="true" className="hidden sm:flex items-center font-display text-2xl text-[#E8C284]">→</span>
            <div className="rounded-[12px] border-2 border-[#E8C284] bg-[#E8C284]/10 px-4 py-2.5 lg:py-1.5">
              <dt className="text-sm text-[#E8C284]">진짜 문제 <span className="text-[#FFFDF7]/65">· 41명 중 30명이 춘천 공고를 본 적 없음</span></dt>
              <dd className="font-display text-lg sm:text-xl">찾아보기도 전에 수도권으로 정해 버린다</dd>
            </div>
          </dl>
          <p className="text-base sm:text-lg text-[#FFFDF7]/80 leading-snug">
            청년이 춘천을 떠나는 건 학생·학교·춘천시·기업이 얽힌 난제(wicked problem)라 한 번에
            풀 수 없다. 그래서 학생이 확인해 보기도 전에 정해 버리는 부분을 붙잡았다.
          </p>
        </Reveal>

        <div className="space-y-3">
          <p className="hand-note text-[#E8C284]">
            그래서 이렇게 물었다
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {HMW_CARDS.map((card, index) => (
              <Reveal key={card.text} delayMs={getRevealDelay(index)}>
                <article
                  className={`relative h-full rounded-[14px] p-5 sm:p-6 lg:py-4 flex flex-col justify-center gap-3 ${
                    card.highlighted
                      ? 'bg-[#FFFDF7] text-[#3A2A20] border-2 border-[#3A2A20] shadow-[0_3px_0_#0F172D] pr-24 sm:pr-28'
                      : 'bg-[#FFFDF7]/[0.06] text-[#FFFDF7]/85 border-2 border-dashed border-[#FFFDF7]/50'
                  }`}
                >
                  {card.highlighted && (
                    <span className="stamp stamp-in absolute top-3 right-3 bg-[#FFFDF7] text-sm sm:text-base">
                      이걸로!
                    </span>
                  )}
                  <p
                    className={`font-display text-lg sm:text-xl lg:text-2xl leading-snug ${
                      card.highlighted ? 'text-[#3A2A20]' : 'text-[#FFFDF7]/90'
                    }`}
                  >
                    {card.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * ⑤-2 다른 앱과 비교 (#idea)
 */
export function IdeaSlide() {
  return (
    <section
      id="idea"
      data-slide-section="true"
      aria-label="⑤-2 다른 앱과 비교"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 short:py-4! bg-[#FAF6EC] text-[#3A2A20] border-t-2 border-[#3A2A20]/12"
    >
      <div className="max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] w-full mx-auto px-4 sm:px-6 space-y-7 sm:space-y-8 lg:space-y-5">
        <Reveal className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">
              ⑤-2 다른 앱과 비교
            </p>
            <StageTrail stage="발상" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">
            처음엔 춘천판 커리어 앱을 생각했다
          </h2>
        </Reveal>

        {/* 비교표 */}
        <Reveal delayMs={60} className="space-y-2.5">
          <div className="rounded-[14px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[#3A2A20]/20 bg-[#F3ECDD] font-display text-base sm:text-xl">
                  <th className="py-3 px-4 sm:px-6 text-[#5B493E] w-[22%]">
                    구분
                  </th>
                  <th className="py-3 px-4 sm:px-6 text-[#5B493E] w-[36%]">
                    링커리어·잡코리아
                  </th>
                  <th className="py-3 px-4 sm:px-6 text-[#3A2A20] w-[42%]">
                    <span className="marker">감자 키우기</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3A2A20]/12 text-base sm:text-lg">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.aspect}>
                    <th className="py-3 px-4 sm:px-6 font-display text-[#3A2A20] align-middle">
                      {row.aspect}
                    </th>
                    <td className="py-3 px-4 sm:px-6 text-[#5B493E] align-middle">
                      {row.existing}
                    </td>
                    <td className="py-3 px-4 sm:px-6 font-display text-[#3A2A20] align-middle">
                      {row.ours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm sm:text-base text-[#5B493E] px-1">
            춘천시도 공고를 한곳에 모으는 C-HUB를 준비하고 있어서, 모아 주기만
            해서는 다를 게 없다
          </p>
        </Reveal>

        {/* 듀오링고에서 가져온 것 + 웃는 감자 */}
        <Reveal delayMs={120} className="space-y-3">
          <p className="font-display text-lg sm:text-xl text-[#3A2A20]">
            듀오링고(외국어 학습 앱)에서 가져온 것
          </p>

          <div className="flex flex-col lg:flex-row items-stretch gap-3">
            {DUOLINGO_STEPS.map((step, index) => (
              <div
                key={step}
                className="flex flex-col lg:flex-row items-center lg:items-stretch gap-3 flex-1"
              >
                <div className="w-full h-full px-1 py-2 flex items-center justify-center lg:justify-start gap-2.5">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="w-7 h-7 shrink-0">
                    <circle cx="12" cy="12" r="10" fill="none" stroke="#3D7D47" strokeWidth="2.2" strokeDasharray="56 8" />
                    <path d="M7 12.5 L10.5 16 L17 8.5" fill="none" stroke="#3D7D47" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <p className="font-display text-lg sm:text-xl text-[#3A2A20] leading-snug">
                    {step}
                  </p>
                </div>
                <div className="flex items-center justify-center shrink-0">
                  <ArrowRight
                    aria-hidden="true"
                    className="w-5 h-5 text-[#3A2A20]/40 rotate-90 lg:rotate-0"
                  />
                </div>
              </div>
            ))}

            {/* 화살표 끝: 웃는 감자 + 말풍선 */}
            <div className="rounded-[14px] bg-[#E9F3DF] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] px-5 py-4 flex items-center justify-center gap-4 shrink-0">
              <img
                src="/mascot/happy.webp"
                alt="웃는 감자"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain shrink-0 select-none"
              />
              <div className="text-left">
                <div className="rounded-2xl bg-[#FFFDF7] border-2 border-[#3A2A20] px-4 py-2.5 font-display text-base sm:text-lg text-[#3A2A20] whitespace-nowrap">
                  &ldquo;할 게 없다며? 여기 있는데.&rdquo;
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * ⑧ 한계, 다음 단계, 마무리 (#next)
 */
export function NextSlide() {
  const [qrImgFailed, setQrImgFailed] = useState(false);

  return (
    <section
      id="next"
      data-slide-section="true"
      aria-label="⑧ 한계, 다음 단계, 마무리"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 short:py-4! bg-[#1F2D52] text-[#FFFDF7] border-t-2 border-[#3A2A20]/25"
    >
      <div className="max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] w-full mx-auto px-4 sm:px-6 space-y-7 sm:space-y-8 lg:space-y-3.5">
        <Reveal className="space-y-1.5">
          <p className="tape-label">
            ⑧ 한계 · 다음 단계 · 마무리
          </p>
        </Reveal>

        {/* 한계 2장 + 다음 단계 3줄 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <Reveal delayMs={40} className="lg:col-span-6 flex flex-col gap-3">
            <h3 className="font-display text-xl text-[#E8C284]">한계</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
              <article className="sm:col-span-2 rounded-[14px] bg-[#FFFDF7]/10 border-2 border-[#FFFDF7]/22 px-5 py-4 space-y-2">
                <p className="font-display text-lg sm:text-xl text-[#FFFDF7] leading-snug">
                  없어서 못 남는 문제(일자리 자체)는 풀지 못한다
                </p>
                <p className="text-base sm:text-lg text-[#FFFDF7]/85 leading-snug border-t border-dashed border-[#FFFDF7]/25 pt-2.5">
                  대신 학생들이 고른 직무와 춘천 기회 수를 나란히 두면 빈 곳이
                  보인다. 강원도·춘천시에 내밀 근거는 될 수 있다.
                </p>
              </article>
              <article className="sm:col-span-2 rounded-[14px] bg-[#FFFDF7]/10 border-2 border-[#FFFDF7]/22 px-5 py-3 flex items-center">
                <p className="font-display text-lg sm:text-xl text-[#FFFDF7] leading-snug">
                  설문이 한림대·1~3학년 중심이다
                </p>
              </article>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-6 flex flex-col gap-3">
            <h3 className="font-display text-xl text-[#9BE09E]">다음 단계</h3>
            <ul className="rounded-[14px] bg-[#FFFDF7]/10 border-2 border-[#FFFDF7]/22 p-5 space-y-2.5 flex-1 flex flex-col justify-center font-display text-lg sm:text-xl text-[#FFFDF7]">
              <li>1. 기회 데이터 매주 새로 모으기</li>
              <li>
                2. 비어 있는 직무를 C-HUB·대학일자리플러스센터에 전하기
              </li>
              <li>3. 앱스토어 정식 출시</li>
            </ul>
          </Reveal>
        </div>

        {/* 마무리 문장 + QR + 꽃 핀 감자 */}
        <Reveal delayMs={120}>
          <div className="rounded-[14px] bg-[#FFFDF7] text-[#3A2A20] border-3 border-[#3A2A20] shadow-[0_3px_0_#0F172D] p-6 sm:p-8 lg:px-10 lg:py-4 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-5 items-center">
            <div className="lg:col-span-7 space-y-5 lg:space-y-3 text-center lg:text-left">
              <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.3rem] leading-[1.28] text-[#3A2A20]">
                떠나더라도, 춘천에서 할 수 있는 걸 알고 나서 정했으면
                합니다.
              </h2>
              <p className="text-base sm:text-lg text-[#4A3B31] leading-relaxed">
                춘천의 기회를 직접 보고 경험할수록 내 직무에 대한 관심이
                커지고, 그 관심이 모이면 춘천시와 강원도에 경각심을 주는
                계기가 됩니다.
              </p>

              <div className="flex justify-center lg:justify-start">
                <Mascot mood="happy" grow={4} size={84} animate />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center text-center gap-2">
              <div className="p-3.5 rounded-[14px] bg-[#FFFDF7] border-3 border-[#3A2A20] shadow-[0_3px_0_#3A2A20]">
                {!qrImgFailed ? (
                  <img
                    src={QR_IMAGE_URL}
                    alt="감자 키우기 앱 QR 코드"
                    width={216}
                    height={216}
                    referrerPolicy="no-referrer"
                    onError={() => setQrImgFailed(true)}
                    className="w-44 h-44 sm:w-52 sm:h-52 lg:w-40 lg:h-40 object-contain block"
                  />
                ) : (
                  <QRCodeSVG
                    value={APP_LIVE_URL}
                    size={160}
                    bgColor="#FFFDF7"
                    fgColor="#3A2A20"
                    level="M"
                    title="감자 키우기 앱 QR 코드"
                  />
                )}
              </div>
              <a
                href={APP_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-base sm:text-lg text-[#3D7D47] hover:underline underline-offset-4 break-all"
              >
                {APP_LIVE_URL}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** ⑦ 평가: 7명에게 앱을 써 보게 하고 들은 말 → 바꾼 것(12/17) */
const TEST_FIXED = [
  {
    heard: '온보딩을 봐도 조금 헷갈린다. 더 구체적으로 설명해 달라',
    note: '지켜보니 온보딩에서 멈춤',
    back: '프로토타입',
    fix: '온보딩을 그림 5장으로 다시 짜고, 탭마다 처음 열 때 자세한 안내 3단계 (물·햇빛·거름, 기운이 줄어드는 이유)',
  },
  {
    heard: '로그인할 때 관심 직무가 여러 개 있었으면 좋겠다',
    note: '묻지 않았는데 나온 말',
    back: '발상',
    fix: '모든 계열의 관심 직무를 3~4개로 늘림 (모두 40개, 직무마다 학년별 할 일·기회 연결)',
  },
  {
    heard: '기록이 메모처럼 한 줄이라 대충 쓰게 된다',
    note: '지켜보니 메모 칸에서 멈춤 (“이게 뭔 기능이지”)',
    back: '발상',
    fix: '칸이 나뉜 기록 양식 11가지(공모전·서포터즈·인턴·상담 등), 칸마다 예시',
  },
  {
    heard: '활동을 많이 하면 기록을 여러 개 남기고 싶다',
    back: '발상',
    fix: '할 일마다 “기록 추가”, 로드맵 밖 활동은 “활동 추가하기”',
  },
  {
    heard: '기록장이 길어지고 화면이 깨진다',
    back: '프로토타입',
    fix: '기록장은 한 화면 크기로 고정, 기록은 한 줄씩, 누르면 자세히 보기',
  },
  {
    heard: '모은 기록을 포트폴리오로 뽑고 싶다',
    back: '발상',
    fix: 'PDF·워드 포트폴리오 저장 (표지 · 프로필 · 활동 표 · 활동별 상세)',
  },
  {
    heard: '버튼 말이 어색하다, 휴대폰에서 버튼이 작다',
    back: '프로토타입',
    fix: '수정하기·삭제·추가 같은 익숙한 말로 통일, “활동 추가하기” 버튼 크게',
  },
] as const;

const TEST_PLAN = [
  { label: '누가', text: ['강원대 3학년 2명', '한림대 1·2·4학년 3명', '한림성심대 3학년 2명'] },
  { label: '어떻게', text: ['설명 없이 온보딩부터', '처음 쓰는 것처럼 직접 써 보게 함'] },
  { label: '확인하려던 가설', text: ['① 설명만 보고 헷갈리지 않나', '② 기록·포트폴리오를 쌓는 데 도움이 되나'] },
  { label: '좋았던 말', text: ['“감자 귀엽다”', '고친 뒤 다시: “포트폴리오로 남길 수 있어 확실히 좋아졌다”'] },
] as const;

function FeedbackRow({ heard, fix, done, note, back }: { heard: string; fix: string; done: boolean; note?: string; back?: string }) {
  return (
    <li className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto_7.25rem_minmax(0,1.2fr)] gap-x-3 gap-y-1 items-center py-3 lg:py-1.5 border-t border-dashed border-[#3A2A20]/20 first:border-t-0">
      <p className="text-base sm:text-lg leading-snug text-[#5B493E]">
        {heard}
        {note && <span className="block text-sm leading-tight text-[#8A7565]">{note}</span>}
      </p>
      <ArrowRight aria-hidden="true" className={`hidden sm:block w-5 h-5 ${done ? 'text-[#3D7D47]' : 'text-[#B8893A]'}`} />
      <span className="justify-self-start sm:justify-self-center whitespace-nowrap rounded-full border border-[#3D7D47]/50 px-2 py-px text-xs text-[#3D7D47]">
        {back ? `${back}으로` : ''}
      </span>
      <p className="font-display text-base sm:text-lg leading-snug text-[#3A2A20]">{fix}</p>
    </li>
  );
}

export function TestSlide() {
  return (
    <section
      id="test"
      data-slide-section="true"
      aria-label="⑦ 평가"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 short:py-4! bg-[#FAF6EC] border-t-2 border-[#3A2A20]/12"
    >
      <div className="max-w-6xl min-[1400px]:max-w-[min(calc(100vw-12rem),90rem)] w-full mx-auto px-4 sm:px-6 space-y-6 lg:space-y-3 short:space-y-3!">
        <Reveal className="space-y-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="tape-label">⑦ 평가</p>
            <StageTrail stage="평가" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3rem] leading-[1.15] text-[#3A2A20]">
            7명에게 앱을 맡겨 보고 들은 말
          </h2>
        </Reveal>

        <Reveal delayMs={20}>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[0.85fr_0.95fr_1.25fr_1.25fr] gap-3">
            {TEST_PLAN.map((item) => (
              <div key={item.label} className="rounded-[12px] border-2 border-dashed border-[#3A2A20]/30 px-4 py-2.5 lg:py-1.5">
                <dt className="text-sm text-[#8A7565]">{item.label}</dt>
                <dd className="font-display text-base sm:text-lg leading-snug text-[#3A2A20]">
                  {item.text.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delayMs={40}>
          <article className="rounded-[14px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] px-5 py-4 sm:px-7 sm:py-5">
            <div className="flex items-center justify-between gap-3 pb-2">
              <h3 className="font-display text-xl sm:text-2xl text-[#3A2A20]">
                들은 말 → 바로 바꾼 것
                <span className="ml-3 font-sans text-sm text-[#8A7565]">초록 칸: 들은 말에 따라 되돌아간 단계</span>
              </h3>
              <span className="rounded-full px-3 py-1 font-display text-sm bg-[#3D7D47] text-[#FFFDF7]">바꿨다</span>
            </div>
            <ul>
              {TEST_FIXED.map((item) => (
                <FeedbackRow key={item.heard} {...item} done />
              ))}
            </ul>
          </article>
        </Reveal>

      </div>
    </section>
  );
}
