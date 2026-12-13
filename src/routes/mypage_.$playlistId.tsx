import { createFileRoute, redirect } from '@tanstack/react-router'
import { PlaylistDetailPage } from '@/pages/playlist'
import { hasToken } from '@/shared/api'

export const Route = createFileRoute('/mypage_/$playlistId')({
  beforeLoad: () => {
    if (!hasToken()) {
      throw redirect({ to: '/', search: { q: '' } })
    }
  },
  component: PlaylistDetailRoute,
})

function PlaylistDetailRoute() {
  const { playlistId } = Route.useParams()
  return <PlaylistDetailPage playlistId={playlistId} />
}
