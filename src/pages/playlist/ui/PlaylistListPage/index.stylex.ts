import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors, borderColors, rubyColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'

export const s = stylex.create({
  page: {
    maxWidth: '720px',
    marginInline: 'auto',
    paddingInline: '24px',
    paddingBlock: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  appbarBtn: {
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    color: neutralColors.gray200,
    cursor: 'pointer',
    ':hover': {
      backgroundColor: bgColors.surfaceHigh,
    },
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  swipeWrapper: {
    overflow: 'hidden',
    borderRadius: '12px',
  },
  swipeTrack: {
    display: 'flex',
    alignItems: 'stretch',
    willChange: 'transform',
  },
  card: {
    flexShrink: 0,
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px',
    borderRadius: '12px',
    backgroundColor: bgColors.surface,
    cursor: 'pointer',
    ':hover': {
      backgroundColor: bgColors.surfaceHigh,
    },
  },
  deleteBtn: {
    flexShrink: 0,
    width: '72px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: rubyColors.ruby,
    color: neutralColors.white,
    cursor: 'pointer',
    ':hover': {
      backgroundColor: rubyColors.rubyDark,
    },
    ':disabled': {
      opacity: 0.5,
      cursor: 'default',
    },
  },
  cardName: {
    fontSize: fontSize.bodyLarge,
    fontWeight: fontWeight.medium,
    color: neutralColors.white,
  },
  cardCount: {
    fontSize: fontSize.caption,
    color: neutralColors.gray400,
  },
  empty: {
    fontSize: fontSize.body,
    color: neutralColors.gray400,
    textAlign: 'center',
    paddingBlock: '24px',
  },
  inlineForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  input: {
    width: '100%',
    height: '48px',
    borderRadius: '10px',
    border: `1px solid ${borderColors.default}`,
    backgroundColor: bgColors.surfaceHigh,
    color: neutralColors.white,
    fontSize: fontSize.bodyLarge,
    paddingInline: '14px',
    outline: 'none',
    ':focus': {
      borderColor: rubyColors.ruby,
    },
  },
  formRow: {
    display: 'flex',
    gap: '8px',
  },
  confirmBtn: {
    flex: 1,
    height: '48px',
    borderRadius: '10px',
    backgroundColor: rubyColors.ruby,
    color: neutralColors.white,
    fontSize: fontSize.body,
    fontWeight: fontWeight.semiBold,
    cursor: 'pointer',
    ':hover': {
      backgroundColor: rubyColors.rubyDark,
    },
    ':disabled': {
      opacity: 0.5,
      cursor: 'default',
    },
  },
  cancelBtn: {
    height: '48px',
    paddingInline: '16px',
    borderRadius: '10px',
    border: `1px solid ${borderColors.default}`,
    color: neutralColors.gray400,
    fontSize: fontSize.body,
    cursor: 'pointer',
    ':hover': {
      backgroundColor: bgColors.surfaceHigh,
    },
  },
  errorText: {
    fontSize: fontSize.caption,
    color: rubyColors.rubyLight,
  },
  errorBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
  },
  logoutBtn: {
    alignSelf: 'center',
    marginBlockStart: 'auto',
    paddingBlock: '8px',
    paddingInline: '16px',
    borderRadius: '6px',
    fontSize: fontSize.body,
    fontWeight: fontWeight.regular,
    color: neutralColors.gray400,
    cursor: 'pointer',
    ':hover': {
      color: rubyColors.ruby,
    },
  },
  skeletonCard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px',
    borderRadius: '12px',
    backgroundColor: bgColors.surface,
  },
  skeletonName: {
    height: '18px',
    width: '40%',
    borderRadius: '4px',
  },
  skeletonCount: {
    height: '14px',
    width: '24px',
    borderRadius: '4px',
  },
})
