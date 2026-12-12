import { createFileRoute, redirect } from '@tanstack/react-router'
import { PlaylistDetail } from '@/pages/PlaylistDetail'

export const Route = createFileRoute('/mypage_/$playlistId')({
  beforeLoad: () => {
    if (!localStorage.getItem('token')) {
      throw redirect({ to: '/', search: { q: '' } })
    }
  },
  component: PlaylistDetailPage,
})

function PlaylistDetailPage() {
  const { playlistId } = Route.useParams()
  return <PlaylistDetail playlistId={playlistId} />
}
