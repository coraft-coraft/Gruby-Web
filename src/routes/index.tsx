import { createFileRoute } from '@tanstack/react-router'
import * as stylex from '@stylexjs/stylex'
import { HomeTopNav } from '@/widgets/home/ui/HomeTopNav'
import { StreakSection } from '@/widgets/home/ui/StreakSection'
import { RecordSection } from '@/widgets/home/ui/RecordSection'
import { BpmGrowthSection } from '@/widgets/home/ui/BpmGrowthSection'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <>
      <HomeTopNav />
      <main {...stylex.props(s.main)}>
        <StreakSection />
        <RecordSection />
        <BpmGrowthSection />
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
  bottomSpacer: {
    height: '24px',
  },
})
