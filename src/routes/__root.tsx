import { createRootRoute, Outlet } from '@tanstack/react-router'
import * as stylex from '@stylexjs/stylex'
import { BottomTabBar } from '@/widgets/bottomTabBar/ui/BottomTabBar'

export const Route = createRootRoute({
  component: Root,
})

function Root() {
  return (
    <>
      <div {...stylex.props(s.content)}>
        <Outlet />
      </div>
      <BottomTabBar />
    </>
  )
}

const s = stylex.create({
  content: {
    flex: 1,
    overflowY: 'auto',
    overflowX: 'hidden',
    overscrollBehavior: 'none',
    touchAction: 'pan-y',
    scrollbarWidth: 'none',
  },
})
