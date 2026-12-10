import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import { setToken } from '@/shared/api/client'

export const Route = createFileRoute('/callback')({
  component: Callback,
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search.token === 'string' ? search.token : '',
  }),
})

function Callback() {
  const { token } = Route.useSearch()

  useEffect(() => {
    if (token) {
      setToken(token)
    }
    const returnTo = sessionStorage.getItem('returnTo') ?? '/'
    sessionStorage.removeItem('returnTo')
    window.location.replace(returnTo)
  }, [token])

  return null
}
