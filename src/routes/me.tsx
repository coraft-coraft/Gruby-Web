import { createFileRoute } from '@tanstack/react-router'
import * as stylex from '@stylexjs/stylex'
import { bgColors } from '@/shared/tokens/colors.stylex'
import { MeTopNav } from '@/widgets/me/ui/MeTopNav'
import { ProfileSection } from '@/widgets/me/ui/ProfileSection'
import { PracticeCalendar } from '@/widgets/me/ui/PracticeCalendar'
import { SettingsSection } from '@/widgets/me/ui/SettingsSection'

export const Route = createFileRoute('/me')({
  component: MePage,
})

function MePage() {
  return (
    <>
      <MeTopNav />
      <main {...stylex.props(s.main)}>
        <ProfileSection />
        <div {...stylex.props(s.sectionDivider)} />
        <PracticeCalendar />
        <div {...stylex.props(s.sectionDivider)} />
        <SettingsSection />
        <div {...stylex.props(s.bottomSpacer)} />
      </main>
    </>
  )
}

const s = stylex.create({
  main: {
    display: 'flex',
    flexDirection: 'column',
  },
  sectionDivider: {
    height: '1px',
    backgroundColor: bgColors.surfaceHigh,
    marginInline: '24px',
  },
  bottomSpacer: {
    height: '24px',
  },
})
