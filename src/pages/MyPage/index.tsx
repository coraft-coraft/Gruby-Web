import * as stylex from '@stylexjs/stylex'
import { Appbar } from '@/shared/ui/Appbar'
import { ProfileSection } from '@/widgets/me/ui/ProfileSection'
import { PracticeCalendar } from '@/widgets/me/ui/PracticeCalendar'
import { SettingsSection } from '@/widgets/me/ui/SettingsSection'
import { s } from './index.stylex'

export function MyPage() {
  return (
    <>
      <Appbar
        left={<span {...stylex.props(s.navTitle)}>나</span>}
        right={<img src="/icons/icon-settings.svg" alt="설정" {...stylex.props(s.settingsIcon)} />}
      />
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
