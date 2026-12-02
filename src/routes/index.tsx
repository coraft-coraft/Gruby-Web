import { createFileRoute } from '@tanstack/react-router'
import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'

export const Route = createFileRoute('/')({
  component: Home,
})

const DAYS = [
  { label: '월', practiced: true },
  { label: '화', practiced: true },
  { label: '수', practiced: true },
  { label: '목', practiced: true },
  { label: '금', practiced: true },
  { label: '토', practiced: false },
  { label: '일', practiced: true },
]

const COMPARE_CARDS = [
  { name: '크로매틱 운지', firstBpm: 60, latestBpm: 80 },
  { name: 'Am→G 코드', firstBpm: 70, latestBpm: 84 },
  { name: '스케일 운지', firstBpm: 55, latestBpm: 72 },
]

type Trend = 'up' | 'flat'
const BPM_ROWS: { name: string; from: number; to: number; trend: Trend; sparkline: string | null }[] = [
  { name: '크로매틱 운지', from: 60, to: 80, trend: 'up', sparkline: '/icons/sparkline-up.svg' },
  { name: 'Am→G 코드', from: 70, to: 70, trend: 'flat', sparkline: null },
  { name: '스케일 운지', from: 55, to: 72, trend: 'up', sparkline: '/icons/sparkline-up2.svg' },
]

const FILTER_CHIPS = ['전체', '기타', '베이스', '드럼', '건반', '보컬']

function Home() {
  return (
    <>
      <TopNav />
      <main {...stylex.props(s.main)}>
        <StreakHeader />
        <WeeklyDots />
        <RecordSection />
        <BpmSection />
        <div {...stylex.props(s.bottomSpacer)} />
      </main>
    </>
  )
}

function TopNav() {
  return (
    <nav {...stylex.props(s.topNav)}>
      <img src="/icons/gruby-logo.svg" alt="Gruby" {...stylex.props(s.grubyLogo)} />
      <img src="/icons/icon-bell.svg" alt="알림" {...stylex.props(s.bellIcon)} />
    </nav>
  )
}

function StreakHeader() {
  return (
    <section {...stylex.props(s.streakSection)}>
      <div {...stylex.props(s.streakTitle)}>
        <img src="/icons/streak-icon.svg" alt="" {...stylex.props(s.streakIcon)} />
        <span {...stylex.props(s.streakText)}>3주 연속</span>
      </div>
      <p {...stylex.props(s.streakSub)}>오늘은 연습하는 날이에요!</p>
    </section>
  )
}

function WeeklyDots() {
  return (
    <div {...stylex.props(s.dotsRow)}>
      {DAYS.map((day) => (
        <div key={day.label} {...stylex.props(s.dayItem)}>
          <img
            src={day.practiced ? '/icons/dot-practiced.svg' : '/icons/dot-today.svg'}
            alt=""
            {...stylex.props(s.dayDot)}
          />
          <span {...stylex.props(s.dayLabel)}>{day.label}</span>
        </div>
      ))}
    </div>
  )
}

function RecordSection() {
  return (
    <section {...stylex.props(s.section)}>
      <div {...stylex.props(s.sectionHeader)}>
        <span {...stylex.props(s.sectionTitle)}>지난 기록 듣기</span>
        <span {...stylex.props(s.sectionMore)}>전체보기</span>
      </div>
      <div {...stylex.props(s.cardsScroll)}>
        {COMPARE_CARDS.map((card) => (
          <CompareCard key={card.name} {...card} />
        ))}
      </div>
    </section>
  )
}

function CompareCard({ name, firstBpm, latestBpm }: { name: string; firstBpm: number; latestBpm: number }) {
  return (
    <div {...stylex.props(s.compareCard)}>
      <span {...stylex.props(s.cardName)}>{name}</span>
      <div {...stylex.props(s.dotRow)}>
        <img src="/icons/ellipse-gray.svg" alt="" {...stylex.props(s.dotSmall)} />
        <span {...stylex.props(s.dotRowLabel)}>처음</span>
        <span {...stylex.props(s.dotRowBpm)}>{firstBpm} BPM</span>
      </div>
      <div {...stylex.props(s.dotRow)}>
        <img src="/icons/ellipse-red.svg" alt="" {...stylex.props(s.dotSmall)} />
        <span {...stylex.props(s.dotRowLabel, s.dotRowLabelWhite)}>최신</span>
        <span {...stylex.props(s.dotRowBpm, s.dotRowBpmWhite)}>{latestBpm} BPM</span>
      </div>
      <div {...stylex.props(s.cardSpacer)} />
      <button {...stylex.props(s.compareBtn)}>같이 비교하기</button>
    </div>
  )
}

function BpmSection() {
  return (
    <section {...stylex.props(s.section)}>
      <span {...stylex.props(s.sectionTitle)}>BPM 성장</span>
      <div {...stylex.props(s.chipRow)}>
        {FILTER_CHIPS.map((chip, i) => (
          <div key={chip} {...stylex.props(s.chip, i === 0 && s.chipActive)}>
            <span {...stylex.props(s.chipText, i === 0 && s.chipTextActive)}>{chip}</span>
          </div>
        ))}
      </div>
      <div {...stylex.props(s.bpmCard)}>
        {BPM_ROWS.map((row, i) => (
          <div key={row.name}>
            <BpmRow {...row} />
            {i < BPM_ROWS.length - 1 && <div {...stylex.props(s.bpmDivider)} />}
          </div>
        ))}
      </div>
    </section>
  )
}

function BpmRow({ name, from, to, trend, sparkline }: typeof BPM_ROWS[number]) {
  const isUp = trend === 'up'
  return (
    <div {...stylex.props(s.bpmDataRow)}>
      <span {...stylex.props(s.bpmDataName)}>{name}</span>
      <div {...stylex.props(s.bpmDataRight)}>
        {sparkline ? (
          <img src={sparkline} alt="" {...stylex.props(s.sparkline)} />
        ) : (
          <div {...stylex.props(s.sparklineFlat)} />
        )}
        <span {...stylex.props(s.bpmDataValue, isUp ? s.bpmValueGreen : s.bpmValueNeutral)}>
          {from} → {to}
        </span>
      </div>
    </div>
  )
}

const s = stylex.create({
  main: {
    display: 'flex',
    flexDirection: 'column',
  },
  bottomSpacer: {
    height: '24px',
  },
  topNav: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '56px',
    paddingInline: '24px',
    backgroundColor: bgColors.bgBase,
    borderBottom: `1px solid ${bgColors.surfaceHigh}`,
    flexShrink: 0,
  },
  grubyLogo: {
    height: '21px',
    width: 'auto',
  },
  bellIcon: {
    width: '24px',
    height: '24px',
  },
  streakSection: {
    paddingInline: '24px',
    paddingTop: '20px',
    paddingBottom: '12px',
  },
  streakTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '6px',
  },
  streakIcon: {
    width: '20px',
    height: '20px',
  },
  streakText: {
    fontSize: fontSize.headline2,
    fontWeight: fontWeight.bold,
    color: neutralColors.white,
  },
  streakSub: {
    margin: 0,
    fontSize: fontSize.caption,
    fontWeight: fontWeight.regular,
    color: '#888888',
  },
  dotsRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingInline: '16px',
    paddingBlock: '12px',
  },
  dayItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    flex: 1,
  },
  dayDot: {
    width: '36px',
    height: '36px',
  },
  dayLabel: {
    fontSize: fontSize.overline,
    fontWeight: fontWeight.regular,
    color: neutralColors.gray400,
    textAlign: 'center',
  },
  section: {
    paddingInline: '22px',
    marginTop: '16px',
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: '12px',
  },
  sectionTitle: {
    fontSize: '15px',
    fontWeight: fontWeight.semiBold,
    color: neutralColors.white,
  },
  sectionMore: {
    fontSize: fontSize.caption,
    fontWeight: fontWeight.regular,
    color: '#888888',
  },
  cardsScroll: {
    display: 'flex',
    gap: '8px',
    overflowX: 'auto',
    scrollbarWidth: 'none',
    marginInline: '-22px',
    paddingInline: '22px',
    paddingBottom: '4px',
  },
  compareCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flexShrink: 0,
    width: '150px',
    backgroundColor: bgColors.surface,
    borderRadius: '12px',
    paddingTop: '14px',
    paddingBottom: '12px',
    paddingInline: '12px',
  },
  cardName: {
    fontSize: '13px',
    fontWeight: fontWeight.semiBold,
    color: neutralColors.white,
    whiteSpace: 'nowrap',
  },
  dotRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  },
  dotSmall: {
    width: '12px',
    height: '12px',
    flexShrink: 0,
  },
  dotRowLabel: {
    fontSize: '11px',
    fontWeight: fontWeight.regular,
    color: '#888888',
    whiteSpace: 'nowrap',
  },
  dotRowLabelWhite: {
    color: neutralColors.white,
  },
  dotRowBpm: {
    fontSize: '12px',
    fontWeight: fontWeight.medium,
    color: '#888888',
    whiteSpace: 'nowrap',
  },
  dotRowBpmWhite: {
    color: neutralColors.white,
  },
  cardSpacer: {
    flex: 1,
    minHeight: '10px',
  },
  compareBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '30px',
    width: '100%',
    backgroundColor: '#E63028',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: fontWeight.medium,
    color: neutralColors.white,
    whiteSpace: 'nowrap',
  },
  chipRow: {
    display: 'flex',
    gap: '8px',
    marginTop: '12px',
    marginBottom: '12px',
    overflowX: 'auto',
    scrollbarWidth: 'none',
    marginInline: '-22px',
    paddingInline: '22px',
  },
  chip: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    paddingInline: '12px',
    paddingBlock: '5px',
    borderRadius: '999px',
    backgroundColor: '#2A2A2A',
    border: '1px solid #3A3A3A',
  },
  chipActive: {
    backgroundColor: '#E63028',
    border: 'none',
  },
  chipText: {
    fontSize: fontSize.caption,
    fontWeight: fontWeight.medium,
    color: '#C7C7C7',
    whiteSpace: 'nowrap',
  },
  chipTextActive: {
    color: neutralColors.white,
  },
  bpmCard: {
    backgroundColor: bgColors.surface,
    borderRadius: '12px',
    paddingInline: '16px',
    paddingBlock: '4px',
  },
  bpmDataRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBlock: '14px',
  },
  bpmDataName: {
    flex: 1,
    fontSize: fontSize.body,
    fontWeight: fontWeight.medium,
    color: neutralColors.white,
    minWidth: 0,
  },
  bpmDataRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexShrink: 0,
  },
  sparkline: {
    width: '48px',
    height: '24px',
    objectFit: 'contain',
  },
  sparklineFlat: {
    width: '48px',
    height: '2px',
    borderRadius: '1px',
    backgroundColor: '#888888',
  },
  bpmDataValue: {
    fontSize: '13px',
    fontWeight: fontWeight.semiBold,
    whiteSpace: 'nowrap',
  },
  bpmValueGreen: {
    color: '#48CB6E',
  },
  bpmValueNeutral: {
    color: '#888888',
  },
  bpmDivider: {
    height: '1px',
    backgroundColor: '#2E2E2E',
  },
})
