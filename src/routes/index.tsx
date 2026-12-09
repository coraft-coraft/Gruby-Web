import { createFileRoute } from '@tanstack/react-router'
import { Home } from '@/pages/Home'

export const Route = createFileRoute('/')({
  component: Home,
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === 'string' ? search.q : '',
  }),
})
