import { apiFetch } from './client'
import type { Track } from './tracks'

export type Playlist = {
  id: string
  name: string
  trackCount: number
  createdAt: string
}

export type PlaylistDetail = Playlist & {
  tracks: Track[]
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

export function getPlaylist(playlistId: string): Promise<PlaylistDetail> {
  return apiFetch(`/playlists/${playlistId}`)
}

export function updatePlaylist(playlistId: string, name: string): Promise<Playlist> {
  return apiFetch(`/playlists/${playlistId}`, {
    method: 'PUT',
    body: JSON.stringify({ name }),
  })
}

export function removeTrackFromPlaylist(playlistId: string, trackId: string): Promise<{ success: boolean }> {
  return apiFetch(`/playlists/${playlistId}/tracks/${trackId}`, {
    method: 'DELETE',
  })
}

export type ExportPlatform = 'spotify' | 'youtube-music' | 'apple-music'

export function exportPlaylist(playlistId: string, platform: ExportPlatform): Promise<{ url?: string }> {
  return apiFetch(`/export/${platform}`, {
    method: 'POST',
    body: JSON.stringify({ playlistId }),
  })
}
