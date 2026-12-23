import * as stylex from '@stylexjs/stylex'
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearch, useRouterState } from '@tanstack/react-router'
import { bgColors, neutralColors, rubyColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'
import { LoginModal } from '@/features/auth'
import { hasToken, clearToken } from '@/shared/api'

export function SearchAppbar() {
  const navigate = useNavigate()
  const { q = '' } = useSearch({ strict: false }) as { q?: string }
  const [input, setInput] = useState(q)
  const [loginOpen, setLoginOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const isLoggedIn = hasToken()
  const pathname = useRouterState({ select: s => s.location.pathname })
  const isMyPage = pathname.startsWith('/mypage')
  const isMounted = useRef(false)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true
      return
    }
    const timer = setTimeout(() => {
      navigate({ to: '/', search: { q: input } })
    }, 350)
    return () => clearTimeout(timer)
  }, [input, navigate])

  useEffect(() => {
    if (!dropdownOpen) return
    function handleOutsideClick(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [dropdownOpen])

  function handleLogout() {
    clearToken()
    setDropdownOpen(false)
    navigate({ to: '/', search: { q: '' } })
  }

  if (isMyPage) return null

  return (
    <>
      <nav {...stylex.props(s.appbar)}>
        <div {...stylex.props(s.inner)}>
          <a href="/" {...stylex.props(s.logo)}>
          <img src="/icons/gruby-logo.svg" alt="Gruby" {...stylex.props(s.logoImg)} />
        </a>
          <div {...stylex.props(s.searchWrap)}>
            <SearchIcon />
            <input
              {...stylex.props(s.input)}
              type="text"
              placeholder="아티스트, 앨범, 트랙 검색"
              value={input}
              onChange={e => setInput(e.target.value)}
            />
          </div>
          {isLoggedIn ? (
            <div {...stylex.props(s.profileWrap)} ref={profileRef}>
              <button {...stylex.props(s.profileButton)} onClick={() => setDropdownOpen(prev => !prev)}>
                <ProfileIcon />
              </button>
              {dropdownOpen && (
                <div {...stylex.props(s.dropdown)}>
                  <button
                    {...stylex.props(s.dropdownItem)}
                    onClick={() => { setDropdownOpen(false); navigate({ to: '/mypage' }) }}
                  >
                    내 플레이리스트
                  </button>
                  <button {...stylex.props(s.dropdownItem, s.dropdownItemLogout)} onClick={handleLogout}>
                    로그아웃
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button {...stylex.props(s.loginButton)} onClick={() => setLoginOpen(true)}>로그인</button>
          )}
        </div>
      </nav>
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  )
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="8" stroke="#808085" strokeWidth="2" />
      <path d="m21 21-4.35-4.35" stroke="#808085" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function ProfileIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="7" r="3.5" stroke="#C6C6CA" strokeWidth="1.5" />
      <path d="M3 17c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="#C6C6CA" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

const s = stylex.create({
  appbar: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    backgroundColor: bgColors.bgBase,
    flexShrink: 0,
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    gap: {
      default: '16px',
      '@media (max-width: 480px)': '8px',
    },
    height: '56px',
    maxWidth: '1200px',
    marginInline: 'auto',
    paddingInline: {
      default: '24px',
      '@media (max-width: 480px)': '12px',
    },
  },
  logo: {
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
  },
  logoImg: {
    height: '21px',
    width: 'auto',
  },
  searchWrap: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: bgColors.surface,
    borderRadius: '8px',
    paddingInline: '12px',
    height: '36px',
  },
  input: {
    flex: 1,
    background: 'none',
    border: 'none',
    outline: 'none',
    color: neutralColors.white,
    fontSize: fontSize.body,
    fontWeight: fontWeight.regular,
    '::placeholder': {
      color: neutralColors.gray400,
    },
  },
  loginButton: {
    flexShrink: 0,
    height: '34px',
    paddingInline: '16px',
    borderRadius: '6px',
    backgroundColor: rubyColors.ruby,
    color: neutralColors.white,
    fontSize: fontSize.body,
    fontWeight: fontWeight.semiBold,
  },
  profileWrap: {
    flexShrink: 0,
    position: 'relative',
  },
  profileButton: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: bgColors.surface,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: bgColors.surfaceHigh,
    },
  },
  dropdown: {
    position: 'absolute',
    top: 'calc(100% + 8px)',
    right: 0,
    minWidth: '148px',
    backgroundColor: bgColors.surface,
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
    zIndex: 20,
  },
  dropdownItem: {
    display: 'block',
    width: '100%',
    padding: '12px 16px',
    textAlign: 'left',
    fontSize: fontSize.body,
    fontWeight: fontWeight.regular,
    color: neutralColors.white,
    cursor: 'pointer',
    ':hover': {
      backgroundColor: bgColors.surfaceHigh,
    },
  },
  dropdownItemLogout: {
    color: rubyColors.ruby,
  },
})
