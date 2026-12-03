import * as stylex from '@stylexjs/stylex'
import { type ReactNode } from 'react'
import { bgColors } from '@/shared/tokens/colors.stylex'

type AppbarProps = {
  left?: ReactNode
  center?: ReactNode
  right?: ReactNode
}

export function Appbar({ left, center, right }: AppbarProps) {
  return (
    <nav {...stylex.props(s.appbar)}>
      <div {...stylex.props(s.slot, s.leftSlot)}>{left}</div>
      <div {...stylex.props(s.slot, s.centerSlot)}>{center}</div>
      <div {...stylex.props(s.slot, s.rightSlot)}>{right}</div>
    </nav>
  )
}

const s = stylex.create({
  appbar: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    display: 'grid',
    gridTemplateColumns: '1fr auto 1fr',
    alignItems: 'center',
    height: '56px',
    paddingInline: '24px',
    backgroundColor: bgColors.bgBase,
    borderBottom: `1px solid ${bgColors.surfaceHigh}`,
    flexShrink: 0,
  },
  slot: {
    display: 'flex',
    alignItems: 'center',
  },
  leftSlot: {
    justifyContent: 'flex-start',
  },
  centerSlot: {
    justifyContent: 'center',
  },
  rightSlot: {
    justifyContent: 'flex-end',
  },
})
