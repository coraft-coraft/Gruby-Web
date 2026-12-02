import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors } from '@/shared/tokens/colors.stylex'
import { fontWeight } from '@/shared/tokens/typography.stylex'

export function ProfileSection() {
  return (
    <>
      <div {...stylex.props(s.profileSection)}>
        <div {...stylex.props(s.avatar)}>
          <span {...stylex.props(s.avatarInitial)}>유</span>
        </div>
        <div {...stylex.props(s.profileInfo)}>
          <span {...stylex.props(s.profileName)}>김유진</span>
          <span {...stylex.props(s.profileEmail)}>chodkdk@example.com</span>
        </div>
      </div>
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
    </>
  )
}

const s = stylex.create({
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
})
