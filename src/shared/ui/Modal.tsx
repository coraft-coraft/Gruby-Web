import * as stylex from '@stylexjs/stylex'
import { type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { bgColors } from '@/shared/tokens/colors.stylex'

type ModalProps = {
  open: boolean
  onClose: () => void
  children: ReactNode
}

export function Modal({ open, onClose, children }: ModalProps) {
  if (!open) return null
  return createPortal(
    <div {...stylex.props(s.backdrop)} onClick={onClose}>
      <div {...stylex.props(s.card)} onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body,
  )
}

const s = stylex.create({
  backdrop: {
    position: 'fixed',
    inset: 0,
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  card: {
    backgroundColor: bgColors.surface,
    borderRadius: '20px',
    padding: '32px',
    width: '100%',
    maxWidth: '440px',
    marginInline: '20px',
  },
})
