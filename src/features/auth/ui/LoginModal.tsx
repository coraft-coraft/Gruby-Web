import * as stylex from '@stylexjs/stylex'
import { Modal } from '@/shared/ui'
import { bgColors, neutralColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'

type LoginModalProps = {
  open: boolean
  onClose: () => void
}

const KAKAO_LOGIN_URL = 'https://kauth.kakao.com/oauth/authorize?client_id=c6bfb8bbcdb6aaee5bb539c4541e18ca&redirect_uri=https://gruby-server-production.up.railway.app/auth/kakao/callback&response_type=code'

export function LoginModal({ open, onClose }: LoginModalProps) {
  function handleKakaoLogin() {
    sessionStorage.setItem('returnTo', window.location.pathname + window.location.search)
    window.location.href = KAKAO_LOGIN_URL
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div {...stylex.props(s.container)}>
        <img src="/icons/app-icon.png" alt="Gruby" {...stylex.props(s.avatar)} />

        <h2 {...stylex.props(s.title)}>Welcome to Gruby</h2>
        <p {...stylex.props(s.subtitle)}>카카오 계정으로 간편하게 시작하세요.</p>

        <div {...stylex.props(s.divider)} />

        <button {...stylex.props(s.kakaoButton)} onClick={handleKakaoLogin}>
          <KakaoIcon />
          카카오로 로그인
        </button>

        <p {...stylex.props(s.notice)}>
          로그인 시 Gruby의 서비스 이용약관 및 개인정보 처리방침에 동의하게 됩니다.
        </p>
      </div>
    </Modal>
  )
}

function KakaoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3C6.477 3 2 6.477 2 10.846c0 2.717 1.613 5.104 4.058 6.572L5.1 21l4.277-2.286A11.3 11.3 0 0 0 12 18.692c5.523 0 10-3.477 10-7.846C22 6.477 17.523 3 12 3Z"
        fill="#3A1A00"
      />
    </svg>
  )
}

const s = stylex.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  avatar: {
    width: '72px',
    height: '72px',
    borderRadius: '18px',
    marginBottom: '16px',
  },
  title: {
    fontSize: fontSize.title,
    fontWeight: fontWeight.bold,
    color: neutralColors.white,
    marginBottom: '6px',
  },
  subtitle: {
    fontSize: fontSize.body,
    color: neutralColors.gray400,
    marginBottom: '24px',
  },
  divider: {
    width: '100%',
    height: '1px',
    backgroundColor: bgColors.surfaceHigh,
    marginBottom: '24px',
  },
  kakaoButton: {
    width: '100%',
    height: '52px',
    borderRadius: '10px',
    backgroundColor: '#FEE500',
    color: '#3A1A00',
    fontSize: fontSize.bodyLarge,
    fontWeight: fontWeight.semiBold,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    marginBottom: '16px',
  },
  notice: {
    fontSize: fontSize.caption,
    color: neutralColors.gray600,
    textAlign: 'center',
    lineHeight: '1.6',
  },
})
