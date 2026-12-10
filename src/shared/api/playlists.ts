import { apiFetch } from './client'

export type Playlist = {
  id: string
  name: string
  trackCount: number
  createdAt: string
}

export function getPlaylists(): Promise<Playlist[]> {
  return apiFetch('/playlists')
}

export function createPlaylist(name: string): Promise<Playlist> {
  return apiFetch('/playlists', {
    method: 'POST',
    body: JSON.stringify({ name }),
  })
}

export function addTrackToPlaylist(playlistId: string, trackId: string): Promise<{ success: boolean }> {
  return apiFetch(`/playlists/${playlistId}/tracks`, {
    method: 'POST',
    body: JSON.stringify({ trackId }),
  })
}
