import * as stylex from '@stylexjs/stylex'
import { useEffect, useState } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { bgColors, neutralColors, rubyColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'
import { LoginModal } from './LoginModal'

export function SearchAppbar() {
  const navigate = useNavigate()
  const { q = '' } = useSearch({ strict: false }) as { q?: string }
  const [input, setInput] = useState(q)
  const [loginOpen, setLoginOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate({ to: '/', search: { q: input } })
    }, 350)
    return () => clearTimeout(timer)
  }, [input, navigate])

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
          <button {...stylex.props(s.loginButton)} onClick={() => setLoginOpen(true)}>로그인</button>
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
    gap: '16px',
    height: '56px',
    maxWidth: '1200px',
    marginInline: 'auto',
    paddingInline: '24px',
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
})
