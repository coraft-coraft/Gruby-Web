import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { getPlaylist, updatePlaylist, removeTrackFromPlaylist, type Playlist } from '@/shared/api/playlists'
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

      <div {...stylex.props(s.page)}>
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
    </>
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
