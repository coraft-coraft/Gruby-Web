import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors, borderColors, rubyColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'


export const s = stylex.create({
  main: {
    minHeight: '100%',
    backgroundColor: bgColors.bgBase,
  },
  inner: {
    maxWidth: '1200px',
    marginInline: 'auto',
    paddingInline: '24px',
    paddingBlock: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  genreScroll: {
    display: 'flex',
    gap: '8px',
    overflowX: 'auto',
    scrollbarWidth: 'none',
    paddingBottom: '2px',
  },
  chip: {
    flexShrink: 0,
    height: '32px',
    paddingInline: '14px',
    borderRadius: '100px',
    fontSize: fontSize.body,
    fontWeight: fontWeight.medium,
    color: neutralColors.gray200,
    backgroundColor: bgColors.surface,
    border: `1px solid ${borderColors.default}`,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  chipActive: {
    color: neutralColors.white,
    backgroundColor: rubyColors.ruby,
    borderColor: rubyColors.ruby,
  },
  resultCount: {
    fontSize: fontSize.body,
    color: neutralColors.gray400,
  },
  resultQuery: {
    color: neutralColors.white,
    fontWeight: fontWeight.semiBold,
  },
  message: {
    fontSize: fontSize.body,
    color: neutralColors.gray400,
    textAlign: 'center',
    paddingBlock: '48px',
  },
  skeletonChip: {
    flexShrink: 0,
    height: '32px',
    width: '64px',
    borderRadius: '100px',
  },
  carouselSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  carouselLabel: {
    fontSize: fontSize.body,
    fontWeight: fontWeight.semiBold,
    color: neutralColors.white,
  },
  carouselScroll: {
    display: 'flex',
    gap: '8px',
    overflowX: 'auto',
    scrollbarWidth: 'none',
    paddingBottom: '2px',
  },
  carouselCard: {
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    width: '120px',
    padding: '12px',
    borderRadius: '10px',
    backgroundColor: bgColors.surface,
    cursor: 'pointer',
    textAlign: 'left',
    ':hover': {
      backgroundColor: bgColors.surfaceHigh,
    },
  },
  carouselCardName: {
    fontSize: fontSize.body,
    fontWeight: fontWeight.medium,
    color: neutralColors.white,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  carouselCardCount: {
    fontSize: fontSize.caption,
    color: neutralColors.gray400,
  },
})
