import { createFileRoute, useNavigate } from '@tanstack/react-router'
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
  const navigate = useNavigate()

  useEffect(() => {
    if (token) {
      setToken(token)
    }
    const returnTo = sessionStorage.getItem('returnTo')
    sessionStorage.removeItem('returnTo')
    navigate({ to: returnTo ?? '/', replace: true })
  }, [token, navigate])

  return null
}
