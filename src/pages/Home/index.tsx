import * as stylex from '@stylexjs/stylex'
import { Appbar } from '@/shared/ui/Appbar'
import { StreakSection } from '@/widgets/home/ui/StreakSection'
import { RecordSection } from '@/widgets/home/ui/RecordSection'
import { BpmGrowthSection } from '@/widgets/home/ui/BpmGrowthSection'
import { s } from './index.stylex'

export function Home() {
  return (
    <>
      <Appbar
        left={<img src="/icons/gruby-logo.svg" alt="Gruby" {...stylex.props(s.grubyLogo)} />}
        right={<img src="/icons/icon-bell.svg" alt="알림" {...stylex.props(s.bellIcon)} />}
      />
      <main {...stylex.props(s.main)}>
        <StreakSection />
        <RecordSection />
        <BpmGrowthSection />
        <div {...stylex.props(s.bottomSpacer)} />
      </main>
    </>
  )
}
