import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'

const COMPARE_CARDS = [
  { name: '크로매틱 운지', firstBpm: 60, latestBpm: 80 },
  { name: 'Am→G 코드', firstBpm: 70, latestBpm: 84 },
  { name: '스케일 운지', firstBpm: 55, latestBpm: 72 },
]

export function RecordSection() {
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

const s = stylex.create({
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
})
