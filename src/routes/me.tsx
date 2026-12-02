import { createFileRoute } from '@tanstack/react-router'
import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors, rubyColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'

export const Route = createFileRoute('/me')({
  component: MePage,
})

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

const PRACTICED_DAYS = new Set([3, 5, 7, 10, 12, 14, 17, 19, 21, 24, 26, 28, 29])

const CAL_DAYS: number[] = Array.from({ length: 30 }, (_, i) => i + 1)

const SETTINGS_ITEMS: { label: string; value: string | null }[] = [
  { label: '리마인드 시간 설정', value: '오후 8:00' },
  { label: '녹음 내려받기', value: null },
  { label: '악기 변경', value: '기타' },
]

function MePage() {
  return (
    <>
      <TopNav />
      <main {...stylex.props(s.main)}>
        <ProfileSection />
        <StatsRow />
        <div {...stylex.props(s.sectionDivider)} />
        <CalendarSection />
        <div {...stylex.props(s.sectionDivider)} />
        <SettingsSection />
        <div {...stylex.props(s.bottomSpacer)} />
      </main>
    </>
  )
}

function TopNav() {
  return (
    <nav {...stylex.props(s.topNav)}>
      <span {...stylex.props(s.navTitle)}>나</span>
      <img src="/icons/icon-settings.svg" alt="설정" {...stylex.props(s.settingsIcon)} />
    </nav>
  )
}

function ProfileSection() {
  return (
    <div {...stylex.props(s.profileSection)}>
      <div {...stylex.props(s.avatar)}>
        <span {...stylex.props(s.avatarInitial)}>유</span>
      </div>
      <div {...stylex.props(s.profileInfo)}>
        <span {...stylex.props(s.profileName)}>김유진</span>
        <span {...stylex.props(s.profileEmail)}>chodkdk@example.com</span>
      </div>
    </div>
  )
}

function StatsRow() {
  return (
    <div {...stylex.props(s.statsRow)}>
      <div {...stylex.props(s.statItem)}>
        <span {...stylex.props(s.statValue)}>21</span>
        <span {...stylex.props(s.statLabel)}>연속일</span>
      </div>
      <div {...stylex.props(s.statItem)}>
        <span {...stylex.props(s.statValue)}>47</span>
        <span {...stylex.props(s.statLabel)}>총 연습</span>
      </div>
      <div {...stylex.props(s.statItem)}>
        <span {...stylex.props(s.statValue)}>120</span>
        <span {...stylex.props(s.statLabel)}>최고 BPM</span>
      </div>
    </div>
  )
}

function CalendarSection() {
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

function SettingsSection() {
  return (
    <div {...stylex.props(s.settingsSection)}>
      {SETTINGS_ITEMS.map((item) => (
        <div key={item.label}>
          <button {...stylex.props(s.settingsRow)}>
            <span {...stylex.props(s.settingsLabel)}>{item.label}</span>
            <div {...stylex.props(s.settingsRight)}>
              {item.value && <span {...stylex.props(s.settingsValue)}>{item.value}</span>}
              <img src="/icons/icon-chevron.svg" alt="" {...stylex.props(s.chevronIcon)} />
            </div>
          </button>
          <div {...stylex.props(s.settingsDivider)} />
        </div>
      ))}
      <button {...stylex.props(s.deleteAccount)}>계정 삭제</button>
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
  navTitle: {
    fontSize: '20px',
    fontWeight: fontWeight.bold,
    color: neutralColors.white,
  },
  settingsIcon: {
    width: '24px',
    height: '24px',
  },

  profileSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    paddingInline: '24px',
    paddingTop: '20px',
    paddingBottom: '16px',
  },
  avatar: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: bgColors.surfaceHigh,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  avatarInitial: {
    fontSize: '24px',
    fontWeight: fontWeight.bold,
    color: neutralColors.gray200,
  },
  profileInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  profileName: {
    fontSize: '20px',
    fontWeight: fontWeight.bold,
    color: neutralColors.white,
  },
  profileEmail: {
    fontSize: '13px',
    fontWeight: fontWeight.regular,
    color: neutralColors.gray400,
  },

  statsRow: {
    display: 'flex',
    paddingInline: '24px',
    paddingBottom: '20px',
  },
  statItem: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
  },
  statValue: {
    fontSize: '24px',
    fontWeight: fontWeight.bold,
    color: neutralColors.white,
  },
  statLabel: {
    fontSize: '12px',
    fontWeight: fontWeight.regular,
    color: neutralColors.gray400,
  },

  sectionDivider: {
    height: '1px',
    backgroundColor: bgColors.surfaceHigh,
    marginInline: '24px',
  },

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

  settingsSection: {
    paddingTop: '8px',
    paddingBottom: '8px',
  },
  settingsRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingInline: '24px',
    paddingBlock: '16px',
  },
  settingsLabel: {
    fontSize: '15px',
    fontWeight: fontWeight.regular,
    color: neutralColors.white,
  },
  settingsRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  settingsValue: {
    fontSize: '15px',
    fontWeight: fontWeight.regular,
    color: neutralColors.gray400,
  },
  chevronIcon: {
    width: '20px',
    height: '20px',
  },
  settingsDivider: {
    height: '1px',
    backgroundColor: bgColors.surfaceHigh,
    marginInline: '24px',
  },
  deleteAccount: {
    paddingInline: '24px',
    paddingBlock: '16px',
    fontSize: '15px',
    fontWeight: fontWeight.regular,
    color: neutralColors.gray600,
  },
})
