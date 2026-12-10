import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getPlaylists, createPlaylist } from '@/shared/api/playlists'
import { s } from './index.stylex'

export function MyPage() {
  const queryClient = useQueryClient()
  const [showForm, setShowForm] = useState(false)
  const [newName, setNewName] = useState('')
  const [formError, setFormError] = useState<string | null>(null)

  const { data: playlists = [], isLoading } = useQuery({
    queryKey: ['playlists'],
    queryFn: getPlaylists,
  })

  const mutation = useMutation({
    mutationFn: (name: string) => createPlaylist(name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playlists'] })
      setNewName('')
      setShowForm(false)
      setFormError(null)
    },
    onError: () => {
      setFormError('플레이리스트 생성에 실패했어요')
    },
  })

  function handleConfirm() {
    if (!newName.trim()) return
    mutation.mutate(newName.trim())
  }

  function handleCancel() {
    setNewName('')
    setShowForm(false)
    setFormError(null)
  }

  return (
    <div {...stylex.props(s.page)}>
      <h1 {...stylex.props(s.heading)}>내 플레이리스트</h1>

      {isLoading && (
        <div {...stylex.props(s.list)}>
          <div {...stylex.props(s.skeleton)} />
          <div {...stylex.props(s.skeleton)} />
          <div {...stylex.props(s.skeleton)} />
        </div>
      )}

      {!isLoading && playlists.length === 0 && (
        <p {...stylex.props(s.empty)}>아직 플레이리스트가 없어요</p>
      )}

      {!isLoading && playlists.length > 0 && (
        <ul {...stylex.props(s.list)}>
          {playlists.map(playlist => (
            <li key={playlist.id} {...stylex.props(s.card)}>
              <span {...stylex.props(s.cardName)}>{playlist.name}</span>
              <span {...stylex.props(s.cardCount)}>{playlist.trackCount}곡</span>
            </li>
          ))}
        </ul>
      )}

      {showForm ? (
        <div {...stylex.props(s.inlineForm)}>
          <input
            {...stylex.props(s.input)}
            type="text"
            placeholder="플레이리스트 이름"
            value={newName}
            onChange={e => setNewName(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleConfirm() }}
            autoFocus
          />
          {formError && <p {...stylex.props(s.errorText)}>{formError}</p>}
          <div {...stylex.props(s.formRow)}>
            <button
              {...stylex.props(s.confirmBtn)}
              onClick={handleConfirm}
              disabled={!newName.trim() || mutation.isPending}
            >
              {mutation.isPending ? '만드는 중...' : '만들기'}
            </button>
            <button {...stylex.props(s.cancelBtn)} onClick={handleCancel}>취소</button>
          </div>
        </div>
      ) : (
        <button {...stylex.props(s.newButton)} onClick={() => setShowForm(true)}>
          + 새 플레이리스트 만들기
        </button>
      )}
    </div>
  )
}
