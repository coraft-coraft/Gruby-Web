import { createFileRoute } from '@tanstack/react-router'
import { Dig } from '@/pages/Dig'

export const Route = createFileRoute('/dig/$trackId')({
  component: DigPage,
})

function DigPage() {
  const { trackId } = Route.useParams()
  return <Dig trackId={trackId} />
}
