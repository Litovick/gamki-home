import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Mascot } from '../Mascot';
import { Reveal } from '../Reveal';
import { APP_LIVE_URL } from '../../utils/potatoLogic';
import { getRevealDelay } from '../../utils/revealLogic';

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
    text: '어떻게 하면 "아직 준비 단계"라며 미루는 학생이 춘천 공고를 한 번이라도 찾아보게 할까?',
    highlighted: true,
  },
  {
    text: '어떻게 하면 "춘천엔 원하는 일자리도 대학원도 없다"는 학생도 남을 길을 찾게 할까?',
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
    ours: '"아직 준비 단계"인 1~4학년',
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
  '앱 밖(아이콘·위젯)에서도 표정이 바뀐다',
] as const;

const TEST_CHANGES = [
  {
    heard: '"보고 끝날 것 같다"',
    changed: '"지원했어요" 버튼과 마감 조르기 추가',
    isPlaceholder: false,
  },
  {
    heard: '[팀이 채우기]',
    changed: '[팀이 채우기]',
    isPlaceholder: true,
  },
  {
    heard: '[팀이 채우기]',
    changed: '[팀이 채우기]',
    isPlaceholder: true,
  },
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
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 bg-[#1A2747] text-[#FFFDF7] border-t-2 border-[#3A2A20]/20"
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
        <Reveal className="space-y-4">
          <p className="tape-label">
            ④ 문제 정의
          </p>
          <blockquote className="m-0 rounded-[14px] bg-[#FFFDF7] text-[#3A2A20] border-3 border-[#3A2A20] shadow-[0_3px_0_#0F172D] px-6 py-7 sm:px-10 sm:py-9">
            <p className="font-display text-xl sm:text-3xl lg:text-[2.1rem] leading-[1.45]">
              &ldquo;춘천 대학생은 졸업 전에, 춘천에서 내 전공으로 일할 수 있는지
              직접 확인해 볼 수 있어야 한다. 지금은 확인해 보기도 전에 &lsquo;취업은
              수도권&rsquo;으로 정해 버리기 때문이다.&rdquo;
            </p>
          </blockquote>
        </Reveal>

        <div className="space-y-3">
          <p className="hand-note text-[#E8C284]">
            그래서 이렇게 물었다
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {HMW_CARDS.map((card, index) => (
              <Reveal key={card.text} delayMs={getRevealDelay(index)}>
                <article
                  className={`relative h-full rounded-[14px] p-5 sm:p-6 flex flex-col justify-center gap-3 ${
                    card.highlighted
                      ? 'bg-[#FFFDF7] text-[#3A2A20] border-2 border-[#3A2A20] shadow-[0_3px_0_#0F172D]'
                      : 'bg-transparent text-[#FFFDF7]/55 border-2 border-dashed border-[#FFFDF7]/22'
                  }`}
                >
                  {card.highlighted && (
                    <span className="stamp stamp-in absolute -top-3 right-4 bg-[#FFFDF7] text-sm sm:text-base">
                      이걸로!
                    </span>
                  )}
                  <p
                    className={`font-display text-lg sm:text-xl lg:text-2xl leading-snug ${
                      card.highlighted ? 'text-[#3A2A20]' : 'text-[#FFFDF7]/60'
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
 * ⑤ 아이디어 (#idea)
 */
export function IdeaSlide() {
  return (
    <section
      id="idea"
      data-slide-section="true"
      aria-label="⑤ 아이디어"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 bg-[#FAF6EC] text-[#3A2A20] border-t-2 border-[#3A2A20]/12"
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 space-y-7 sm:space-y-8">
        <Reveal className="space-y-2">
          <p className="tape-label">
            ⑤ 아이디어
          </p>
          <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">
            처음엔 춘천판 커리어 앱을 생각했다
          </h2>
        </Reveal>

        {/* 비교표 */}
        <Reveal delayMs={60} className="space-y-2.5">
          <div className="rounded-[14px] bg-[#FFFDF7] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[#3A2A20]/20 bg-[#F5EFE0] font-display text-base sm:text-xl">
                  <th className="py-3.5 px-4 sm:px-6 text-[#6B584B] w-[22%]">
                    구분
                  </th>
                  <th className="py-3.5 px-4 sm:px-6 text-[#574539] w-[36%]">
                    링커리어·잡코리아
                  </th>
                  <th className="py-3.5 px-4 sm:px-6 text-[#3A2A20] w-[42%]">
                    <span className="marker">감자 키우기</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3A2A20]/12 text-base sm:text-lg">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.aspect}>
                    <th className="py-3.5 px-4 sm:px-6 font-display text-[#3A2A20] align-middle">
                      {row.aspect}
                    </th>
                    <td className="py-3.5 px-4 sm:px-6 text-[#574539] align-middle">
                      {row.existing}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 font-display text-[#1F1712] align-middle">
                      {row.ours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm sm:text-base text-[#574539] px-1">
            춘천시도 공고를 한곳에 모으는 C-HUB를 준비하고 있어서, 모아 주기만
            해서는 다를 게 없다
          </p>
        </Reveal>

        {/* 듀오링고에서 가져온 것 + 웃는 감자 */}
        <Reveal delayMs={120} className="space-y-3">
          <p className="font-display text-lg sm:text-xl text-[#3A2A20]">
            듀오링고에서 가져온 것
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

            {/* 화살표 끝: 웃는 감자 + 말풍선 + B급 감성 */}
            <div className="rounded-[14px] bg-[#E9F3DF] border-2 border-[#3A2A20] shadow-[0_3px_0_#3A2A20] px-5 py-4 flex items-center justify-center gap-4 shrink-0">
              <img
                src="/mascot/happy.webp"
                alt="웃는 감자"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain shrink-0 select-none"
              />
              <div className="space-y-1.5 text-left">
                <div className="rounded-2xl bg-[#FFFDF7] border-2 border-[#3A2A20] px-4 py-2.5 font-display text-base sm:text-lg text-[#3A2A20] whitespace-nowrap">
                  &ldquo;할 게 없다며? 여기 있는데.&rdquo;
                </div>
                <span className="inline-block font-display text-xs sm:text-sm text-[#3D7D47] pl-1">
                  B급 감성
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * ⑦ 테스트하고 바꾼 것 (#test)
 */
export function TestSlide() {
  return (
    <section
      id="test"
      data-slide-section="true"
      aria-label="⑦ 테스트하고 바꾼 것"
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 bg-[#FAF6EC] text-[#3A2A20] border-t-2 border-[#3A2A20]/12"
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
        <Reveal className="space-y-2">
          <p className="tape-label">
            ⑦ 테스트하고 바꾼 것
          </p>
          <h2 className="font-display text-3xl sm:text-5xl text-[#3A2A20]">
            직접 써 보게 하고 바꾼 것
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {TEST_CHANGES.map((item, idx) => (
            <Reveal key={idx} delayMs={getRevealDelay(idx)} className="flex">
              <article
                className={`relative w-full p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                  item.isPlaceholder
                    ? 'rounded-[14px] border-2 bg-[#FFFDF7]/75 border-dashed border-[#3A2A20]/45'
                    : 'sticky-note'
                }`}
                style={item.isPlaceholder ? undefined : { transform: `rotate(${[-1.6, 1.2, -0.8][idx % 3]}deg)` }}
              >
                {!item.isPlaceholder && <span aria-hidden="true" className="sticky-tape" />}
                <div className="space-y-2">
                  <span className="hand-note text-[#6B584B]">
                    들은 말
                  </span>
                  <p
                    className={`font-display text-xl sm:text-2xl leading-snug ${
                      item.isPlaceholder ? 'text-[#8C7A6B]' : 'text-[#3A2A20]'
                    }`}
                  >
                    {item.heard}
                  </p>
                </div>

                <div className="pt-5 border-t-2 border-dashed border-[#3A2A20]/15 space-y-2">
                  <span className="hand-note text-[#3D7D47]">
                    그래서 바꾼 것
                  </span>
                  <p
                    className={`font-display text-xl sm:text-2xl leading-snug ${
                      item.isPlaceholder ? 'text-[#8C7A6B]' : 'text-[#3D7D47]'
                    }`}
                  >
                    {item.changed}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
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
      className="slide-snap scroll-mt-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-16 lg:py-8 bg-[#1F2D52] text-[#FFFDF7] border-t-2 border-[#3A2A20]/25"
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 space-y-7 sm:space-y-8 lg:space-y-5">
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
              <article className="sm:col-span-2 rounded-[14px] bg-[#FFFDF7]/10 border-2 border-[#FFFDF7]/22 p-5 space-y-2.5">
                <p className="font-display text-lg sm:text-xl text-[#FFFDF7] leading-snug">
                  없어서 못 남는 문제(일자리 자체)는 풀지 못한다
                </p>
                <p className="text-[15px] sm:text-base text-[#FFFDF7]/80 leading-relaxed border-t border-dashed border-[#FFFDF7]/25 pt-2.5">
                  대신 학생들이 고른 직무와 춘천 기회 수를 나란히 두면 빈 곳이
                  보인다. 강원도·춘천시에 내밀 근거는 될 수 있다.
                </p>
              </article>
              <article className="sm:col-span-2 rounded-[14px] bg-[#FFFDF7]/10 border-2 border-[#FFFDF7]/22 px-5 py-4 flex items-center">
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
              <li>2. 비어 있는 직무를 C-HUB·대학일자리플러스센터에 전하기</li>
              <li>3. 앱스토어 정식 출시</li>
            </ul>
          </Reveal>
        </div>

        {/* 마무리 문장 + QR + 꽃 핀 감자 */}
        <Reveal delayMs={120}>
          <div className="rounded-[14px] bg-[#FFFDF7] text-[#3A2A20] border-3 border-[#3A2A20] shadow-[0_8px_0_#0F172D] p-6 sm:p-8 lg:px-10 lg:py-6 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-5 items-center">
            <div className="lg:col-span-7 space-y-5 lg:space-y-3 text-center lg:text-left">
              <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.3rem] leading-[1.28] text-[#3A2A20]">
                떠나더라도, 춘천에서 뭘 할 수 있는지 한 번은 보고 정했으면
                좋겠습니다.
              </h2>

              <div className="flex justify-center lg:justify-start">
                <Mascot mood="happy" grow={4} size={112} animate />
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
