import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'
import { bgColors, neutralColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'

type PageAppbarProps = {
  left?: ReactNode
  title?: ReactNode
  right?: ReactNode
}

export function PageAppbar({ left, title, right }: PageAppbarProps) {
  return (
    <div {...stylex.props(s.appbar)}>
      <div {...stylex.props(s.slot)}>{left}</div>
      <div {...stylex.props(s.titleSlot)}>
        {typeof title === 'string' ? (
          <span {...stylex.props(s.title)}>{title}</span>
        ) : (
          title
        )}
      </div>
      <div {...stylex.props(s.slot, s.slotRight)}>{right}</div>
    </div>
  )
}

const s = stylex.create({
  appbar: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    display: 'flex',
    alignItems: 'center',
    height: '56px',
    backgroundColor: bgColors.bgBase,
    paddingInline: '8px',
  },
  slot: {
    width: '48px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexShrink: 0,
  },
  slotRight: {
    justifyContent: 'flex-end',
  },
  titleSlot: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 0,
  },
  title: {
    fontSize: fontSize.bodyLarge,
    fontWeight: fontWeight.semiBold,
    color: neutralColors.white,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
})
