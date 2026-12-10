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
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
    '@media (min-width: 640px)': {
      gridTemplateColumns: 'repeat(3, 1fr)',
    },
    '@media (min-width: 1024px)': {
      gridTemplateColumns: 'repeat(4, 1fr)',
    },
  },
  albumItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    textAlign: 'left',
    cursor: 'pointer',
  },
  albumCover: {
    width: '100%',
    aspectRatio: '1',
    borderRadius: '8px',
    backgroundColor: 'var(--bg)',
  },
  albumTitle: {
    fontSize: fontSize.body,
    fontWeight: fontWeight.semiBold,
    color: neutralColors.white,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  albumArtist: {
    fontSize: fontSize.caption,
    fontWeight: fontWeight.regular,
    color: neutralColors.gray400,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  albumCoverImg: {
    width: '100%',
    aspectRatio: '1',
    borderRadius: '8px',
    objectFit: 'cover',
  },
  albumCoverFallback: {
    width: '100%',
    aspectRatio: '1',
    borderRadius: '8px',
    backgroundColor: bgColors.surfaceHigh,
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
  loadMore: {
    alignSelf: 'center',
    height: '40px',
    paddingInline: '24px',
    borderRadius: '100px',
    fontSize: fontSize.body,
    fontWeight: fontWeight.medium,
    color: neutralColors.white,
    backgroundColor: bgColors.surface,
    border: `1px solid ${borderColors.default}`,
    cursor: 'pointer',
    ':disabled': {
      opacity: 0.5,
      cursor: 'default',
    },
  },
})
