import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors } from '@/shared/tokens/colors.stylex'
import { fontWeight } from '@/shared/tokens/typography.stylex'

export const s = stylex.create({
  page: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100%',
  },
  segmentedControlWrapper: {
    marginInline: '24px',
    marginTop: '16px',
  },
  section: {
    marginTop: '40px',
    paddingInline: '24px',
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  sectionTitle: {
    fontWeight: fontWeight.semiBold,
    fontSize: '16px',
    color: neutralColors.white,
  },
  sectionCount: {
    fontWeight: fontWeight.regular,
    fontSize: '14px',
    color: neutralColors.gray400,
  },
  sectionSubLabel: {
    fontWeight: fontWeight.regular,
    fontSize: '13px',
    color: neutralColors.gray400,
  },
  cardList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginTop: '11px',
  },
  divider: {
    height: '1px',
    backgroundColor: bgColors.surfaceHigh,
    marginInline: '24px',
    marginBlock: '20px',
  },
  songSection: {
    paddingInline: '24px',
  },
  emptyCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: bgColors.surface,
    borderRadius: '16px',
    height: '80px',
    marginTop: '11px',
  },
  emptyCardIcon: {
    width: '24px',
    height: '24px',
    backgroundColor: bgColors.surfaceHigh,
    borderRadius: '4px',
  },
  emptyCardText: {
    fontWeight: fontWeight.regular,
    fontSize: '14px',
    color: neutralColors.gray400,
    marginTop: '8px',
  },
})
