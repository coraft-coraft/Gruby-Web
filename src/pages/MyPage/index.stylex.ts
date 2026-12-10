import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors, borderColors, rubyColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'

export const s = stylex.create({
  page: {
    maxWidth: '720px',
    marginInline: 'auto',
    paddingInline: '24px',
    paddingBlock: '40px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  heading: {
    fontSize: fontSize.title,
    fontWeight: fontWeight.bold,
    color: neutralColors.white,
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  card: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px',
    borderRadius: '12px',
    backgroundColor: bgColors.surface,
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
  skeleton: {
    height: '56px',
    borderRadius: '12px',
    backgroundColor: bgColors.surfaceHigh,
    animationName: stylex.keyframes({
      '0%': { opacity: 0.5 },
      '50%': { opacity: 1 },
      '100%': { opacity: 0.5 },
    }),
    animationDuration: '1.4s',
    animationIterationCount: 'infinite',
  },
  empty: {
    fontSize: fontSize.body,
    color: neutralColors.gray400,
    textAlign: 'center',
    paddingBlock: '24px',
  },
  newButton: {
    width: '100%',
    height: '48px',
    borderRadius: '10px',
    border: `1px solid ${borderColors.default}`,
    fontSize: fontSize.body,
    fontWeight: fontWeight.medium,
    color: neutralColors.gray200,
    cursor: 'pointer',
    ':hover': {
      backgroundColor: bgColors.surfaceHigh,
    },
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
})
