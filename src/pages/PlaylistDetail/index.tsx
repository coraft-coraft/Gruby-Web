import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { getPlaylist, updatePlaylist, removeTrackFromPlaylist, exportPlaylist, type Playlist, type ExportPlatform } from '@/shared/api/playlists'
import { PageAppbar } from '@/shared/ui/PageAppbar'
import { s } from './index.stylex'

type PlaylistDetailProps = {
  playlistId: string
}

export function PlaylistDetail({ playlistId }: PlaylistDetailProps) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [editMode, setEditMode] = useState(false)
  const [editingName, setEditingName] = useState(false)
  const [nameInput, setNameInput] = useState('')

  const { data: playlist, isLoading, isPlaceholderData } = useQuery({
    queryKey: ['playlist', playlistId],
    queryFn: () => getPlaylist(playlistId),
    placeholderData: () => {
      const cached = queryClient.getQueryData<Playlist[]>(['playlists'])
      const found = cached?.find(p => p.id === playlistId)
      if (!found) return undefined
      return { ...found, tracks: [] }
    },
  })

  const tracks = playlist?.tracks

  const renameMutation = useMutation({
    mutationFn: (name: string) => updatePlaylist(playlistId, name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playlist', playlistId] })
      queryClient.invalidateQueries({ queryKey: ['playlists'] })
      setEditingName(false)
    },
  })

  const removeMutation = useMutation({
    mutationFn: (trackId: string) => removeTrackFromPlaylist(playlistId, trackId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playlist', playlistId] })
      queryClient.invalidateQueries({ queryKey: ['playlists'] })
    },
  })

  const exportMutation = useMutation({
    mutationFn: (platform: ExportPlatform) => exportPlaylist(playlistId, platform),
    onSuccess: data => {
      if (data.url) window.open(data.url, '_blank')
    },
  })

  function handleEditToggle() {
    setEditMode(prev => !prev)
    setEditingName(false)
  }

  function handleStartRename() {
    setNameInput(playlist?.name ?? '')
    setEditingName(true)
  }

  function handleConfirmRename() {
    if (!nameInput.trim() || nameInput.trim() === playlist?.name) {
      setEditingName(false)
      return
    }
    renameMutation.mutate(nameInput.trim())
  }

  function handleCancelRename() {
    setEditingName(false)
  }

  return (
    <>
      <PageAppbar
        left={
          <button {...stylex.props(s.appbarBtn)} onClick={() => navigate({ to: '/mypage' })} aria-label="이전 페이지">
            <ChevronLeftIcon />
          </button>
        }
        title={
          editMode ? (
            <button {...stylex.props(s.appbarTitleEditBtn)} onClick={handleStartRename}>
              {playlist?.name ?? ''}
            </button>
          ) : (playlist?.name ?? '')
        }
        right={
          <button
            {...stylex.props(s.appbarEditBtn, editMode && s.appbarEditBtnActive)}
            onClick={handleEditToggle}
          >
            {editMode ? '완료' : '편집'}
          </button>
        }
      />

      <div {...stylex.props(s.page, s.pageWithExportBar)}>
        {editingName && (
          <div {...stylex.props(s.nameEditRow)}>
            <input
              {...stylex.props(s.nameInput)}
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') handleConfirmRename()
                if (e.key === 'Escape') handleCancelRename()
              }}
              autoFocus
            />
            <button
              {...stylex.props(s.nameConfirmBtn)}
              onClick={handleConfirmRename}
              disabled={!nameInput.trim() || renameMutation.isPending}
            >
              확인
            </button>
            <button {...stylex.props(s.nameCancelBtn)} onClick={handleCancelRename}>
              취소
            </button>
          </div>
        )}

        {(isLoading || isPlaceholderData) && (
          <div {...stylex.props(s.list)}>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} {...stylex.props(s.skeleton)} />
            ))}
          </div>
        )}

        {!isLoading && !isPlaceholderData && tracks?.length === 0 && (
          <p {...stylex.props(s.empty)}>아직 트랙이 없어요</p>
        )}

        {!isLoading && !isPlaceholderData && tracks && tracks.length > 0 && (
          <ul {...stylex.props(s.list)}>
            {tracks.map(track => (
              <li key={track.id} {...stylex.props(s.trackItem)}>
                {track.albumCover ? (
                  <img src={track.albumCover} alt={track.name} {...stylex.props(s.cover)} />
                ) : (
                  <div {...stylex.props(s.coverPlaceholder)} />
                )}
                <div {...stylex.props(s.trackInfo)}>
                  <span {...stylex.props(s.trackName)}>{track.name}</span>
                  <span {...stylex.props(s.trackArtist)}>{track.artist}</span>
                </div>
                {editMode && (
                  <button
                    {...stylex.props(s.deleteBtn)}
                    onClick={() => removeMutation.mutate(track.id)}
                    aria-label="트랙 삭제"
                  >
                    <TrashIcon />
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div {...stylex.props(s.exportBar)}>
        {(
          [
            { platform: 'spotify' as ExportPlatform, label: 'Spotify', icon: <SpotifyIcon /> },
            { platform: 'youtube-music' as ExportPlatform, label: 'YouTube Music', icon: <YoutubeMusicIcon /> },
            { platform: 'apple-music' as ExportPlatform, label: 'Apple Music', icon: <AppleMusicIcon /> },
          ] as const
        ).map(({ platform, label, icon }) => {
          const isLoading = exportMutation.isPending && exportMutation.variables === platform
          return (
            <button
              key={platform}
              {...stylex.props(s.exportBtn)}
              onClick={() => exportMutation.mutate(platform)}
              disabled={exportMutation.isPending}
              aria-label={`${label}로 내보내기`}
            >
              <span {...stylex.props(s.exportBtnIcon, isLoading && s.exportBtnIconHidden)}>{icon}</span>
              {isLoading && <span {...stylex.props(s.exportSpinner)} />}
              <span {...stylex.props(s.exportBtnLabel)}>{label}</span>
            </button>
          )
        })}
      </div>
    </>
  )
}

function SpotifyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1DB954" />
      <path d="M17.09 16.47a.75.75 0 0 1-1.03.25c-2.82-1.73-6.37-2.12-10.55-1.16a.75.75 0 1 1-.33-1.46c4.57-1.04 8.49-.59 11.66 1.34.35.21.46.68.25 1.03Zm1.44-3.21a.94.94 0 0 1-1.29.31c-3.23-1.98-8.14-2.56-11.95-1.4a.94.94 0 1 1-.55-1.8c4.36-1.33 9.78-.69 13.48 1.6.44.27.58.84.31 1.29Zm.12-3.35C15.08 7.6 8.5 7.37 4.78 8.5a1.12 1.12 0 1 1-.65-2.14C8.52 5.1 15.78 5.37 19.52 7.74a1.12 1.12 0 0 1-1.07 1.97l.1-.8Z" fill="white" />
    </svg>
  )
}

function YoutubeMusicIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#FF0000" />
      <circle cx="12" cy="12" r="4.5" fill="white" />
      <circle cx="12" cy="12" r="2" fill="#FF0000" />
    </svg>
  )
}

function AppleMusicIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#FC3C44" />
      <path d="M16.5 7.5v7.25a2 2 0 1 1-1.5-1.94V9.5l-5 1.17v5.08a2 2 0 1 1-1.5-1.94V8.5L16.5 7.5Z" fill="white" />
    </svg>
  )
}

function ChevronLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 4h12M5 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1M6 7v5M10 7v5M3 4l1 9a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1l1-9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
