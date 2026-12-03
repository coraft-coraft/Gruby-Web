import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors } from '@/shared/tokens/colors.stylex'
import { fontWeight } from '@/shared/tokens/typography.stylex'

export const s = stylex.create({
  navTitle: {
    fontSize: '20px',
    fontWeight: fontWeight.bold,
    color: neutralColors.white,
  },
  settingsIcon: {
    width: '24px',
    height: '24px',
  },
  main: {
    display: 'flex',
    flexDirection: 'column',
  },
  sectionDivider: {
    height: '1px',
    backgroundColor: bgColors.surfaceHigh,
    marginInline: '24px',
  },
  bottomSpacer: {
    height: '24px',
  },
})
