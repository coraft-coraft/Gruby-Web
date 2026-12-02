import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors } from '@/shared/tokens/colors.stylex'
import { fontWeight } from '@/shared/tokens/typography.stylex'

const SETTINGS_ITEMS: { label: string; value: string | null }[] = [
  { label: '리마인드 시간 설정', value: '오후 8:00' },
  { label: '녹음 내려받기', value: null },
  { label: '악기 변경', value: '기타' },
]

export function SettingsSection() {
  return (
    <div {...stylex.props(s.settingsSection)}>
      {SETTINGS_ITEMS.map((item) => (
        <div key={item.label}>
          <button {...stylex.props(s.settingsRow)}>
            <span {...stylex.props(s.settingsLabel)}>{item.label}</span>
            <div {...stylex.props(s.settingsRight)}>
              {item.value && <span {...stylex.props(s.settingsValue)}>{item.value}</span>}
              <img src="/icons/icon-chevron.svg" alt="" {...stylex.props(s.chevronIcon)} />
            </div>
          </button>
          <div {...stylex.props(s.settingsDivider)} />
        </div>
      ))}
      <button {...stylex.props(s.deleteAccount)}>계정 삭제</button>
    </div>
  )
}

const s = stylex.create({
  settingsSection: {
    paddingTop: '8px',
    paddingBottom: '8px',
  },
  settingsRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingInline: '24px',
    paddingBlock: '16px',
  },
  settingsLabel: {
    fontSize: '15px',
    fontWeight: fontWeight.regular,
    color: neutralColors.white,
  },
  settingsRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  settingsValue: {
    fontSize: '15px',
    fontWeight: fontWeight.regular,
    color: neutralColors.gray400,
  },
  chevronIcon: {
    width: '20px',
    height: '20px',
  },
  settingsDivider: {
    height: '1px',
    backgroundColor: bgColors.surfaceHigh,
    marginInline: '24px',
  },
  deleteAccount: {
    paddingInline: '24px',
    paddingBlock: '16px',
    fontSize: '15px',
    fontWeight: fontWeight.regular,
    color: neutralColors.gray600,
  },
})
