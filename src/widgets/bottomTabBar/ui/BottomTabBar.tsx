import { Link, useLocation } from '@tanstack/react-router'
import * as stylex from '@stylexjs/stylex'
import { bgColors, rubyColors, neutralColors } from '@/shared/tokens/colors.stylex'
import { fontWeight } from '@/shared/tokens/typography.stylex'

export function BottomTabBar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const isPractice = pathname === '/practice'
  const isMe = pathname === '/me'

  return (
    <nav {...stylex.props(s.tabBar)}>
      <div {...stylex.props(s.tabBarBorder)} />
      <div {...stylex.props(s.tabBarInner)}>
        <Link to="/" {...stylex.props(s.tabItem, isHome && s.tabItemActive)}>
          <HomeIcon />
          <span {...stylex.props(s.tabLabel, isHome && s.tabLabelActive)}>홈</span>
        </Link>
        <div {...stylex.props(s.fabSpace)} />
        <Link to="/me" {...stylex.props(s.tabItem, isMe && s.tabItemActive)}>
          <PersonIcon />
          <span {...stylex.props(s.tabLabel, isMe && s.tabLabelActive)}>나</span>
        </Link>
      </div>
      <Link to="/practice" {...stylex.props(s.fabWrapper)}>
        <img src="/icons/fab-shadow.svg" alt="" {...stylex.props(s.fabShadow)} />
        <div {...stylex.props(s.fab, isPractice && s.fabActive)}>
          <img src="/icons/fab-icon.svg" alt="연습하기" {...stylex.props(s.fabIcon)} />
        </div>
        <span {...stylex.props(s.fabLabel, isPractice && s.fabLabelActive)}>연습하기</span>
      </Link>
    </nav>
  )
}

function HomeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 20V14H14V20H19V12H22L12 3L2 12H5V20H10Z" fill="currentColor" />
    </svg>
  )
}

function PersonIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="currentColor" />
    </svg>
  )
}

const s = stylex.create({
  tabBar: {
    position: 'sticky',
    bottom: 0,
    left: 0,
    right: 0,
    height: '83px',
    backgroundColor: bgColors.bgBase,
    flexShrink: 0,
    zIndex: 10,
    touchAction: 'none',
  },
  tabBarBorder: {
    height: '1px',
    backgroundColor: '#2A2A2A',
  },
  tabBarInner: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingInline: '40px',
    paddingTop: '12px',
  },
  tabItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    minWidth: '48px',
    color: neutralColors.gray400,
  },
  tabItemActive: {
    color: rubyColors.ruby,
  },
  tabLabel: {
    fontSize: '11px',
    fontWeight: fontWeight.regular,
  },
  tabLabelActive: {
    fontWeight: fontWeight.semiBold,
  },
  fabSpace: {
    width: '72px',
  },
  fabWrapper: {
    position: 'absolute',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  fabShadow: {
    position: 'absolute',
    top: '-8px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '72px',
    height: '72px',
    pointerEvents: 'none',
  },
  fab: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    backgroundColor: '#E63028',
    zIndex: 1,
  },
  fabIcon: {
    width: '18px',
    height: '18px',
  },
  fabActive: {
    backgroundColor: rubyColors.rubyDark,
  },
  fabLabel: {
    marginTop: '4px',
    fontSize: '10px',
    fontWeight: fontWeight.medium,
    color: neutralColors.gray400,
    textAlign: 'center',
  },
  fabLabelActive: {
    color: rubyColors.ruby,
    fontWeight: fontWeight.semiBold,
  },
})
