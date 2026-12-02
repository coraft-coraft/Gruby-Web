import * as stylex from '@stylexjs/stylex'
import { bgColors } from '@/shared/tokens/colors.stylex'

export function HomeTopNav() {
  return (
    <nav {...stylex.props(s.topNav)}>
      <img src="/icons/gruby-logo.svg" alt="Gruby" {...stylex.props(s.grubyLogo)} />
      <img src="/icons/icon-bell.svg" alt="알림" {...stylex.props(s.bellIcon)} />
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
  grubyLogo: {
    height: '21px',
    width: 'auto',
  },
  bellIcon: {
    width: '24px',
    height: '24px',
  },
})
