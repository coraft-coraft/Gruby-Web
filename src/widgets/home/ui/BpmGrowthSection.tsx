import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'

type Trend = 'up' | 'flat'

const BPM_ROWS: { name: string; from: number; to: number; trend: Trend; sparkline: string | null }[] = [
  { name: '크로매틱 운지', from: 60, to: 80, trend: 'up', sparkline: '/icons/sparkline-up.svg' },
  { name: 'Am→G 코드', from: 70, to: 70, trend: 'flat', sparkline: null },
  { name: '스케일 운지', from: 55, to: 72, trend: 'up', sparkline: '/icons/sparkline-up2.svg' },
]

const FILTER_CHIPS = ['전체', '기타', '베이스', '드럼', '건반', '보컬']

export function BpmGrowthSection() {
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
  section: {
    paddingInline: '22px',
    marginTop: '16px',
  },
  sectionTitle: {
    fontSize: '15px',
    fontWeight: fontWeight.semiBold,
    color: neutralColors.white,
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
