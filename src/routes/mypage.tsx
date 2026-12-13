import { createFileRoute, redirect } from '@tanstack/react-router'
import { PlaylistListPage } from '@/pages/playlist'
import { hasToken } from '@/shared/api'

export const Route = createFileRoute('/mypage')({
  beforeLoad: () => {
    if (!hasToken()) {
      throw redirect({ to: '/', search: { q: '' } })
    }
  },
  component: PlaylistListPage,
})
