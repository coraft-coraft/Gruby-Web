import { createFileRoute, redirect } from '@tanstack/react-router'
import { MyPage } from '@/pages/MyPage'

export const Route = createFileRoute('/mypage')({
  beforeLoad: () => {
    if (!localStorage.getItem('token')) {
      throw redirect({ to: '/', search: { q: '' } })
    }
  },
  component: MyPage,
})
