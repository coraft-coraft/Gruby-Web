import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { Modal } from './Modal'
import { bgColors, neutralColors, rubyColors, borderColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'

type LoginModalProps = {
  open: boolean
  onClose: () => void
}

export function LoginModal({ open, onClose }: LoginModalProps) {
  const [id, setId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [keepLoggedIn, setKeepLoggedIn] = useState(false)

  return (
    <Modal open={open} onClose={onClose}>
      <div {...stylex.props(s.container)}>
        <div {...stylex.props(s.avatar)}>
          <span {...stylex.props(s.avatarText)}>G</span>
        </div>

        <h2 {...stylex.props(s.title)}>Welcome to Gruby</h2>
        <p {...stylex.props(s.subtitle)}>Enter your details to login.</p>

        <div {...stylex.props(s.divider)} />

        <div {...stylex.props(s.fields)}>
          <div {...stylex.props(s.field)}>
            <label {...stylex.props(s.label)}>아이디</label>
            <div {...stylex.props(s.inputWrap)}>
              <PersonIcon />
              <input
                {...stylex.props(s.input)}
                type="text"
                placeholder="아이디를 입력하세요"
                value={id}
                onChange={e => setId(e.target.value)}
              />
            </div>
          </div>

          <div {...stylex.props(s.field)}>
            <label {...stylex.props(s.label)}>비밀번호</label>
            <div {...stylex.props(s.inputWrap)}>
              <LockIcon />
              <input
                {...stylex.props(s.input)}
                type={showPassword ? 'text' : 'password'}
                placeholder="비밀번호를 입력하세요"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button {...stylex.props(s.eyeButton)} onClick={() => setShowPassword(v => !v)}>
                <EyeIcon visible={showPassword} />
              </button>
            </div>
          </div>
        </div>

        <div {...stylex.props(s.row)}>
          <label {...stylex.props(s.checkLabel)}>
            <input
              {...stylex.props(s.checkbox)}
              type="checkbox"
              checked={keepLoggedIn}
              onChange={e => setKeepLoggedIn(e.target.checked)}
            />
            로그인 상태 유지
          </label>
          <button {...stylex.props(s.forgotButton)}>비밀번호 찾기</button>
        </div>

        <button {...stylex.props(s.loginButton)}>로그인</button>

        <p {...stylex.props(s.registerText)}>
          계정이 없으신가요?{' '}
          <button {...stylex.props(s.registerButton)}>회원가입</button>
        </p>
      </div>
    </Modal>
  )
}

function PersonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="4" stroke="#808085" strokeWidth="1.8" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#808085" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" stroke="#808085" strokeWidth="1.8" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="#808085" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function EyeIcon({ visible }: { visible: boolean }) {
  return visible ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" stroke="#808085" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3" stroke="#808085" strokeWidth="1.8" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M17.9 17.9A10 10 0 0 1 12 19c-6.4 0-10-7-10-7a17.6 17.6 0 0 1 4.1-5.1M9.9 4.2A9.8 9.8 0 0 1 12 4c6.4 0 10 7 10 7a17.6 17.6 0 0 1-2 3M3 3l18 18" stroke="#808085" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

const s = stylex.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0px',
  },
  avatar: {
    width: '72px',
    height: '72px',
    borderRadius: '50%',
    background: `linear-gradient(135deg, ${rubyColors.rubyLight}, ${rubyColors.rubyDark})`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  avatarText: {
    fontSize: fontSize.headline2,
    fontWeight: fontWeight.bold,
    color: neutralColors.white,
  },
  title: {
    fontSize: fontSize.title,
    fontWeight: fontWeight.bold,
    color: neutralColors.white,
    marginBottom: '6px',
  },
  subtitle: {
    fontSize: fontSize.body,
    fontWeight: fontWeight.regular,
    color: neutralColors.gray400,
    marginBottom: '24px',
  },
  divider: {
    width: '100%',
    height: '1px',
    backgroundColor: borderColors.default,
    marginBottom: '24px',
  },
  fields: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginBottom: '16px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    width: '100%',
  },
  label: {
    fontSize: fontSize.body,
    fontWeight: fontWeight.semiBold,
    color: neutralColors.white,
    cursor: 'default',
  },
  inputWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: bgColors.surfaceHigh,
    borderRadius: '10px',
    paddingInline: '14px',
    height: '48px',
    border: `1px solid ${borderColors.default}`,
  },
  input: {
    flex: 1,
    fontSize: fontSize.body,
    color: neutralColors.white,
    '::placeholder': {
      color: neutralColors.gray600,
    },
  },
  eyeButton: {
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
  },
  row: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '24px',
  },
  checkLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: fontSize.body,
    color: neutralColors.gray200,
    cursor: 'pointer',
  },
  checkbox: {
    width: '16px',
    height: '16px',
    accentColor: rubyColors.ruby,
    cursor: 'pointer',
  },
  forgotButton: {
    fontSize: fontSize.body,
    fontWeight: fontWeight.semiBold,
    color: neutralColors.gray200,
  },
  loginButton: {
    width: '100%',
    height: '52px',
    borderRadius: '10px',
    backgroundColor: rubyColors.ruby,
    color: neutralColors.white,
    fontSize: fontSize.bodyLarge,
    fontWeight: fontWeight.semiBold,
    marginBottom: '20px',
  },
  registerText: {
    fontSize: fontSize.body,
    color: neutralColors.gray400,
  },
  registerButton: {
    fontSize: fontSize.body,
    fontWeight: fontWeight.bold,
    color: neutralColors.white,
  },
})
