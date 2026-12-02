import * as stylex from '@stylexjs/stylex'
import { neutralColors, rubyColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']
const PRACTICED_DAYS = new Set([3, 5, 7, 10, 12, 14, 17, 19, 21, 24, 26, 28, 29])
const CAL_DAYS: number[] = Array.from({ length: 30 }, (_, i) => i + 1)

export function PracticeCalendar() {
  return (
    <div {...stylex.props(s.calSection)}>
      <div {...stylex.props(s.calHeader)}>
        <span {...stylex.props(s.calMonth)}>2026년 11월</span>
        <div {...stylex.props(s.calNavRow)}>
          <button>
            <img src="/icons/icon-cal-back.svg" alt="이전 달" {...stylex.props(s.calNavIcon)} />
          </button>
          <button>
            <img src="/icons/icon-cal-fwd.svg" alt="다음 달" {...stylex.props(s.calNavIcon)} />
          </button>
        </div>
      </div>
      <div {...stylex.props(s.calGrid)}>
        {WEEKDAYS.map((w) => (
          <span key={w} {...stylex.props(s.weekdayLabel)}>{w}</span>
        ))}
        {CAL_DAYS.map((day) => {
          const practiced = PRACTICED_DAYS.has(day)
          return (
            <div key={day} {...stylex.props(s.dayCell)}>
              {practiced && <div {...stylex.props(s.dayHighlight)} />}
              <span {...stylex.props(s.dayNumber, practiced && s.dayNumberPracticed)}>
                {day}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const s = stylex.create({
  calSection: {
    paddingInline: '22px',
    paddingTop: '16px',
    paddingBottom: '8px',
  },
  calHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '16px',
  },
  calMonth: {
    fontSize: '16px',
    fontWeight: fontWeight.semiBold,
    color: neutralColors.white,
  },
  calNavRow: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
  calNavIcon: {
    width: '20px',
    height: '20px',
    display: 'block',
  },
  calGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
  },
  weekdayLabel: {
    textAlign: 'center',
    fontSize: fontSize.overline,
    fontWeight: fontWeight.regular,
    color: neutralColors.gray400,
    paddingBlock: '8px',
  },
  dayCell: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '44px',
  },
  dayHighlight: {
    position: 'absolute',
    top: '6px',
    bottom: '6px',
    left: '0',
    right: '0',
    borderRadius: '8px',
    backgroundColor: rubyColors.ruby,
  },
  dayNumber: {
    position: 'relative',
    zIndex: 1,
    fontSize: '13px',
    fontWeight: fontWeight.regular,
    color: neutralColors.gray400,
  },
  dayNumberPracticed: {
    fontWeight: fontWeight.semiBold,
    color: neutralColors.white,
  },
})
