import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '@/pages/home'

export const Route = createFileRoute('/')({
  component: HomePage,
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === 'string' ? search.q : '',
  }),
})
