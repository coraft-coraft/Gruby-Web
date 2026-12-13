import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { getPlaylists, createPlaylist } from '@/shared/api/playlists'
import { PageAppbar } from '@/shared/ui/PageAppbar'
import { Skeleton } from '@/shared/ui/Skeleton'
import { s } from './index.stylex'

export function MyPage() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)
  const [newName, setNewName] = useState('')
  const [formError, setFormError] = useState<string | null>(null)

  const { data: playlists = [], isPending, isError, refetch } = useQuery({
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
    <>
      <PageAppbar
        left={
          <button {...stylex.props(s.appbarBtn)} onClick={() => navigate({ to: '/', search: { q: '' } })} aria-label="이전 페이지">
            <ChevronLeftIcon />
          </button>
        }
        title="내 플레이리스트"
        right={
          <button {...stylex.props(s.appbarBtn)} onClick={() => setShowForm(true)} aria-label="플레이리스트 추가">
            <PlusIcon />
          </button>
        }
      />

      <div {...stylex.props(s.page)}>
        {isPending && <PlaylistSkeleton />}

        {isError && (
          <div {...stylex.props(s.errorBox)}>
            <p {...stylex.props(s.empty)}>플레이리스트를 불러오지 못했어요</p>
            <button {...stylex.props(s.cancelBtn)} onClick={() => refetch()}>다시 시도</button>
          </div>
        )}

        {!isPending && !isError && playlists.length === 0 && (
          <p {...stylex.props(s.empty)}>아직 플레이리스트가 없어요</p>
        )}

        {!isPending && !isError && playlists.length > 0 && (
          <ul {...stylex.props(s.list)}>
            {playlists.map(playlist => (
              <li
                key={playlist.id}
                {...stylex.props(s.card)}
                onClick={() => navigate({ to: '/mypage/$playlistId', params: { playlistId: playlist.id } })}
              >
                <span {...stylex.props(s.cardName)}>{playlist.name}</span>
                <span {...stylex.props(s.cardCount)}>{playlist.trackCount}</span>
              </li>
            ))}
          </ul>
        )}

        {showForm && (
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
        )}
      </div>
    </>
  )
}

const SKELETON_COUNT = 4

function PlaylistSkeleton() {
  return (
    <ul {...stylex.props(s.list)} aria-busy="true" aria-label="플레이리스트 불러오는 중">
      {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
        <li key={i} {...stylex.props(s.skeletonCard)}>
          <Skeleton style={s.skeletonName} />
          <Skeleton style={s.skeletonCount} />
        </li>
      ))}
    </ul>
  )
}

function ChevronLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
