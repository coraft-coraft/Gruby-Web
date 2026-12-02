import * as stylex from '@stylexjs/stylex'
import { neutralColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'

const DAYS = [
  { label: '월', practiced: true },
  { label: '화', practiced: true },
  { label: '수', practiced: true },
  { label: '목', practiced: true },
  { label: '금', practiced: true },
  { label: '토', practiced: false },
  { label: '일', practiced: true },
]

export function StreakSection() {
  return (
    <>
      <section {...stylex.props(s.streakSection)}>
        <div {...stylex.props(s.streakTitle)}>
          <img src="/icons/streak-icon.svg" alt="" {...stylex.props(s.streakIcon)} />
          <span {...stylex.props(s.streakText)}>3주 연속</span>
        </div>
        <p {...stylex.props(s.streakSub)}>오늘은 연습하는 날이에요!</p>
      </section>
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
    </>
  )
}

const s = stylex.create({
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
})
