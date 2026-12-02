import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors } from '@/shared/tokens/colors.stylex'
import { fontWeight } from '@/shared/tokens/typography.stylex'

export function MeTopNav() {
  return (
    <nav {...stylex.props(s.topNav)}>
      <span {...stylex.props(s.navTitle)}>나</span>
      <img src="/icons/icon-settings.svg" alt="설정" {...stylex.props(s.settingsIcon)} />
    </nav>
  )
}

const s = stylex.create({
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
})
