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
    gap: '32px',
  },
  sourceSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  sourceCover: {
    width: '72px',
    height: '72px',
    borderRadius: '8px',
    objectFit: 'cover',
    flexShrink: 0,
    backgroundColor: bgColors.surfaceHigh,
  },
  sourceInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    minWidth: 0,
  },
  sourceLabel: {
    fontSize: fontSize.caption,
    fontWeight: fontWeight.medium,
    color: rubyColors.ruby,
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  sourceName: {
    fontSize: fontSize.title,
    fontWeight: fontWeight.bold,
    color: neutralColors.white,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  sourceArtist: {
    fontSize: fontSize.body,
    color: neutralColors.gray400,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  sectionTitle: {
    fontSize: fontSize.bodyLarge,
    fontWeight: fontWeight.semiBold,
    color: neutralColors.white,
    marginBottom: '16px',
  },
  message: {
    fontSize: fontSize.body,
    color: neutralColors.gray400,
    textAlign: 'center',
    paddingBlock: '48px',
  },
  errorMessage: {
    fontSize: fontSize.body,
    color: neutralColors.gray400,
    textAlign: 'center',
    paddingBlock: '48px',
  },
  divider: {
    width: '100%',
    height: '1px',
    backgroundColor: borderColors.default,
  },
  addedBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 14px',
    borderRadius: '10px',
    backgroundColor: bgColors.surface,
    border: `1px solid ${borderColors.default}`,
    marginBottom: '16px',
  },
  addedBannerCover: {
    width: '36px',
    height: '36px',
    borderRadius: '6px',
    objectFit: 'cover',
    flexShrink: 0,
  },
  addedBannerText: {
    fontSize: fontSize.body,
    color: neutralColors.gray400,
    minWidth: 0,
  },
  addedBannerTrack: {
    fontWeight: fontWeight.semiBold,
    color: neutralColors.white,
  },
  addedBannerPlaylist: {
    fontWeight: fontWeight.semiBold,
    color: rubyColors.ruby,
  },
})
