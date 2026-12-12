import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Modal } from './Modal'
import { getPlaylists, createPlaylist, addTrackToPlaylist } from '@/shared/api/playlists'
import { bgColors, neutralColors, borderColors, rubyColors } from '@/shared/tokens/colors.stylex'
import { fontSize, fontWeight } from '@/shared/tokens/typography.stylex'

type PlaylistSelectModalProps = {
  open: boolean
  onClose: () => void
  trackId: string
  onAdded: (trackId: string, playlistName: string) => void
}

type View = 'list' | 'create'

export function PlaylistSelectModal({ open, onClose, trackId, onAdded }: PlaylistSelectModalProps) {
  const [view, setView] = useState<View>('list')
  const [newName, setNewName] = useState('')
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const { data: playlists = [], isLoading } = useQuery({
    queryKey: ['playlists'],
    queryFn: getPlaylists,
    enabled: open,
  })

  function handleClose() {
    setView('list')
    setNewName('')
    setError(null)
    onClose()
  }

  async function handleSelectPlaylist(playlistId: string) {
    setLoadingId(playlistId)
    setError(null)
    try {
      await addTrackToPlaylist(playlistId, trackId)
      onAdded(trackId, playlists.find(p => p.id === playlistId)?.name ?? '')
      handleClose()
    } catch {
      setError('트랙 추가에 실패했어요')
    } finally {
      setLoadingId(null)
    }
  }

  async function handleCreateAndAdd() {
    if (!newName.trim()) return
    setLoadingId('new')
    setError(null)
    try {
      const playlist = await createPlaylist(newName.trim())
      await addTrackToPlaylist(playlist.id, trackId)
      onAdded(trackId, playlist.name)
      handleClose()
    } catch {
      setError('플레이리스트 생성에 실패했어요')
    } finally {
      setLoadingId(null)
    }
  }

  if (view === 'create') {
    return (
      <Modal open={open} onClose={handleClose}>
        <div {...stylex.props(s.container)}>
          <div {...stylex.props(s.header)}>
            <button {...stylex.props(s.backBtn)} onClick={() => setView('list')}>
              <BackIcon />
            </button>
            <h2 {...stylex.props(s.title)}>새 플레이리스트</h2>
          </div>
          <input
            {...stylex.props(s.input)}
            type="text"
            placeholder="플레이리스트 이름"
            value={newName}
            onChange={e => setNewName(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleCreateAndAdd() }}
            autoFocus
          />
          {error && <p {...stylex.props(s.error)}>{error}</p>}
          <button
            {...stylex.props(s.confirmBtn)}
            onClick={handleCreateAndAdd}
            disabled={!newName.trim() || loadingId === 'new'}
          >
            {loadingId === 'new' ? '만드는 중...' : '만들고 추가'}
          </button>
        </div>
      </Modal>
    )
  }

  return (
    <Modal open={open} onClose={handleClose}>
      <div {...stylex.props(s.container)}>
        <div {...stylex.props(s.header)}>
          <h2 {...stylex.props(s.title)}>플레이리스트에 추가</h2>
        </div>
        {isLoading && <p {...stylex.props(s.hint)}>불러오는 중...</p>}
        {!isLoading && playlists.length === 0 && (
          <p {...stylex.props(s.hint)}>플레이리스트가 없어요</p>
        )}
        {!isLoading && playlists.length > 0 && (
          <ul {...stylex.props(s.list)}>
            {playlists.map(playlist => (
              <li key={playlist.id}>
                <button
                  {...stylex.props(s.playlistItem)}
                  onClick={() => handleSelectPlaylist(playlist.id)}
                  disabled={loadingId !== null}
                >
                  <span {...stylex.props(s.playlistName)}>{playlist.name}</span>
                  <span {...stylex.props(s.trackCount)}>{playlist.trackCount}곡</span>
                  {loadingId === playlist.id && <span {...stylex.props(s.hint)}>추가 중...</span>}
                </button>
              </li>
            ))}
          </ul>
        )}
        {error && <p {...stylex.props(s.error)}>{error}</p>}
        <button {...stylex.props(s.newPlaylistBtn)} onClick={() => setView('create')}>
          + 새 플레이리스트 만들기
        </button>
      </div>
    </Modal>
  )
}

function BackIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const s = stylex.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  title: {
    fontSize: fontSize.title,
    fontWeight: fontWeight.bold,
    color: neutralColors.white,
  },
  backBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    color: neutralColors.gray200,
    cursor: 'pointer',
    ':hover': {
      backgroundColor: bgColors.surfaceHigh,
    },
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    maxHeight: '240px',
    overflowY: 'auto',
    scrollbarWidth: 'none',
  },
  playlistItem: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px',
    borderRadius: '10px',
    textAlign: 'left',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: bgColors.surfaceHigh,
    },
    ':disabled': {
      opacity: 0.6,
      cursor: 'default',
    },
  },
  playlistName: {
    flex: 1,
    fontSize: fontSize.bodyLarge,
    fontWeight: fontWeight.medium,
    color: neutralColors.white,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  trackCount: {
    fontSize: fontSize.caption,
    color: neutralColors.gray400,
    flexShrink: 0,
  },
  hint: {
    fontSize: fontSize.body,
    color: neutralColors.gray400,
    textAlign: 'center',
    paddingBlock: '8px',
  },
  error: {
    fontSize: fontSize.caption,
    color: rubyColors.rubyLight,
    textAlign: 'center',
  },
  newPlaylistBtn: {
    width: '100%',
    height: '44px',
    borderRadius: '10px',
    border: `1px solid ${borderColors.default}`,
    fontSize: fontSize.body,
    fontWeight: fontWeight.medium,
    color: neutralColors.gray200,
    cursor: 'pointer',
    ':hover': {
      backgroundColor: bgColors.surfaceHigh,
    },
  },
  input: {
    width: '100%',
    height: '48px',
    borderRadius: '10px',
    border: `1px solid ${borderColors.default}`,
    backgroundColor: bgColors.surfaceHigh,
    color: neutralColors.white,
    fontSize: fontSize.bodyLarge,
    paddingInline: '14px',
    outline: 'none',
    ':focus': {
      borderColor: rubyColors.ruby,
    },
  },
  confirmBtn: {
    width: '100%',
    height: '48px',
    borderRadius: '10px',
    backgroundColor: rubyColors.ruby,
    color: neutralColors.white,
    fontSize: fontSize.bodyLarge,
    fontWeight: fontWeight.semiBold,
    cursor: 'pointer',
    ':hover': {
      backgroundColor: rubyColors.rubyDark,
    },
    ':disabled': {
      opacity: 0.5,
      cursor: 'default',
    },
  },
})
