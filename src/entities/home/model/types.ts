import type { Track } from '@/shared/api'

export type Genre = {
  id: string
  name: string
  query: string
}

export type TrackPage = {
  items: Track[]
  total: number
  offset: number
  limit: number
}
