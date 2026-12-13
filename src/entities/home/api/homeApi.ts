import { apiFetch } from '@/shared/api'
import type { Genre, TrackPage } from '../model/types'

export function getGenres(): Promise<Genre[]> {
  return apiFetch('/tracks/genres')
}

export function getGenreTracks(genre: string, offset = 0): Promise<TrackPage> {
  const params = new URLSearchParams({ genre, offset: String(offset) })
  return apiFetch(`/tracks/search?${params}`)
}

export function searchTracks(q: string, offset = 0): Promise<TrackPage> {
  const params = new URLSearchParams({ q, offset: String(offset) })
  return apiFetch(`/tracks/search?${params}`)
}
