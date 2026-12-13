import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors, rubyColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'

export const s = stylex.create({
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
    display: 'grid',
    gap: '8px',
    textAlign: 'left',
    width: '100%',
  },
  coverWrap: {
    position: 'relative',
    width: '100%',
    height: '0',
    paddingBottom: '100%',
    borderRadius: '8px',
    overflow: 'hidden',
    backgroundColor: bgColors.surfaceHigh,
  },
  albumCoverImg: {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  addBtn: {
    position: 'absolute',
    top: '8px',
    right: '8px',
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    color: neutralColors.white,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    opacity: 0,
    transition: 'opacity 0.15s',
    ':hover': {
      backgroundColor: rubyColors.ruby,
    },
  },
  addBtnVisible: {
    opacity: 1,
  },
  trackInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    minWidth: 0,
  },
  trackText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    minWidth: 0,
    flex: 1,
  },
  previewBtn: {
    flexShrink: 0,
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: bgColors.surfaceHigh,
    color: neutralColors.white,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: bgColors.surface,
    },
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
  skeletonCover: {
    position: 'absolute',
    inset: '0',
  },
  skeletonTitle: {
    height: '14px',
    width: '75%',
    borderRadius: '4px',
  },
  skeletonArtist: {
    height: '12px',
    width: '50%',
    borderRadius: '4px',
  },
})
