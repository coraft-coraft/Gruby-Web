import { createFileRoute } from '@tanstack/react-router'
import { DigPage } from '@/pages/dig'

export const Route = createFileRoute('/dig/$trackId')({
  component: DigRoute,
})

function DigRoute() {
  const { trackId } = Route.useParams()
  return <DigPage trackId={trackId} />
}
