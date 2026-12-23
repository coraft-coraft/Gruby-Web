import { apiFetch } from '@/shared/api'
import type { ExportPlatform, Playlist, PlaylistDetail } from '../model/types'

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

export function deletePlaylist(playlistId: string): Promise<void> {
  return apiFetch(`/playlists/${playlistId}`, {
    method: 'DELETE',
  })
}

export function exportPlaylist(playlistId: string, platform: ExportPlatform): Promise<{ url?: string }> {
  return apiFetch(`/export/${platform}`, {
    method: 'POST',
    body: JSON.stringify({ playlistId }),
  })
}
