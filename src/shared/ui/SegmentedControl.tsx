import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors } from '@/shared/tokens/colors.stylex'
import { fontWeight } from '@/shared/tokens/typography.stylex'

interface SegmentedControlProps {
  tabs: string[]
  selectedIndex: number
  onChange: (index: number) => void
}

export function SegmentedControl({ tabs, selectedIndex, onChange }: SegmentedControlProps) {
  return (
    <div {...stylex.props(s.container)}>
      {tabs.map((tab, index) => (
        <button
          key={tab}
          {...stylex.props(s.tab, index === selectedIndex && s.tabSelected)}
          onClick={() => {
            if (index === selectedIndex) return
            onChange(index)
          }}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

const s = stylex.create({
  container: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: bgColors.surface,
    borderRadius: '10px',
    height: '40px',
    paddingInline: '2px',
  },
  tab: {
    flex: 1,
    height: '36px',
    borderRadius: '8px',
    fontWeight: fontWeight.regular,
    color: neutralColors.gray400,
    backgroundColor: 'transparent',
    cursor: 'pointer',
  },
  tabSelected: {
    backgroundColor: bgColors.surfaceHigh,
    fontWeight: fontWeight.semiBold,
    color: neutralColors.white,
  },
})
