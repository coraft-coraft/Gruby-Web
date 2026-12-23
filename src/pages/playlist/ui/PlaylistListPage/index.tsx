import * as stylex from '@stylexjs/stylex'
import { useState, useRef } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { createPlaylist, deletePlaylist, playlistQueries } from '@/entities/playlist'
import { ChevronLeftIcon, PageAppbar, Skeleton } from '@/shared/ui'
import { clearToken } from '@/shared/api'
import { s } from './index.stylex'

const DELETE_BTN_WIDTH = 72
const SWIPE_THRESHOLD = 40

export function PlaylistListPage() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)
  const [newName, setNewName] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [swipedId, setSwipedId] = useState<string | null>(null)
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [dragDelta, setDragDelta] = useState(0)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const pointerStartX = useRef(0)
  const pointerStartY = useRef(0)
  const isHorizontalDrag = useRef(false)

  const { data: playlists = [], isPending, isError, refetch } = useQuery(playlistQueries.list())

  const createMutation = useMutation({
    mutationFn: (name: string) => createPlaylist(name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: playlistQueries.list().queryKey })
      setNewName('')
      setShowForm(false)
      setFormError(null)
    },
    onError: () => {
      setFormError('플레이리스트 생성에 실패했어요')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (playlistId: string) => deletePlaylist(playlistId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: playlistQueries.list().queryKey })
      setSwipedId(null)
      setDeleteError(null)
    },
    onError: () => {
      setDeleteError('플레이리스트 삭제에 실패했어요')
      setSwipedId(null)
    },
  })

  function handleConfirm() {
    if (!newName.trim()) return
    createMutation.mutate(newName.trim())
  }

  function handleCancel() {
    setNewName('')
    setShowForm(false)
    setFormError(null)
  }

  function handleLogout() {
    clearToken()
    navigate({ to: '/', search: { q: '' } })
  }

  function handlePointerDown(e: React.PointerEvent, id: string) {
    pointerStartX.current = e.clientX
    pointerStartY.current = e.clientY
    isHorizontalDrag.current = false
    setDraggingId(id)
    setDragDelta(0)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function handlePointerMove(e: React.PointerEvent, id: string) {
    if (draggingId !== id) return
    const deltaX = e.clientX - pointerStartX.current
    const deltaY = e.clientY - pointerStartY.current
    if (!isHorizontalDrag.current) {
      if (Math.abs(deltaY) > Math.abs(deltaX)) {
        setDraggingId(null)
        return
      }
      if (Math.abs(deltaX) > 5) isHorizontalDrag.current = true
    }
    if (!isHorizontalDrag.current) return
    e.preventDefault()
    const clamped = Math.max(-DELETE_BTN_WIDTH, Math.min(0, deltaX + (swipedId === id ? -DELETE_BTN_WIDTH : 0)))
    setDragDelta(clamped)
  }

  function handlePointerUp(id: string) {
    if (draggingId !== id) return
    const isOpen = swipedId === id
    const threshold = isOpen ? -(DELETE_BTN_WIDTH - SWIPE_THRESHOLD) : -SWIPE_THRESHOLD
    if (dragDelta <= threshold) {
      setSwipedId(id)
    } else {
      setSwipedId(null)
    }
    setDraggingId(null)
    setDragDelta(0)
  }

  function getTranslateX(id: string): number {
    if (draggingId === id) return dragDelta
    if (swipedId === id) return -DELETE_BTN_WIDTH
    return 0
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

        {deleteError && <p {...stylex.props(s.errorText)}>{deleteError}</p>}

        {!isPending && !isError && playlists.length > 0 && (
          <ul {...stylex.props(s.list)}>
            {playlists.map(playlist => {
              const translateX = getTranslateX(playlist.id)
              const isTransitioning = draggingId !== playlist.id
              return (
                <li key={playlist.id} {...stylex.props(s.swipeWrapper)}>
                  <div
                    {...stylex.props(s.swipeTrack)}
                    style={{
                      transform: `translateX(${translateX}px)`,
                      transition: isTransitioning ? 'transform 0.2s ease' : 'none',
                    }}
                    onPointerDown={e => handlePointerDown(e, playlist.id)}
                    onPointerMove={e => handlePointerMove(e, playlist.id)}
                    onPointerUp={() => handlePointerUp(playlist.id)}
                    onPointerCancel={() => handlePointerUp(playlist.id)}
                  >
                    <div
                      {...stylex.props(s.card)}
                      onClick={() => {
                        if (swipedId === playlist.id) {
                          setSwipedId(null)
                          return
                        }
                        navigate({ to: '/mypage/$playlistId', params: { playlistId: playlist.id } })
                      }}
                    >
                      <span {...stylex.props(s.cardName)}>{playlist.name}</span>
                      <span {...stylex.props(s.cardCount)}>{playlist.trackCount}</span>
                    </div>
                    <button
                      {...stylex.props(s.deleteBtn)}
                      onPointerDown={e => e.stopPropagation()}
                      onClick={() => {
                        setDeleteError(null)
                        deleteMutation.mutate(playlist.id)
                      }}
                      disabled={deleteMutation.isPending}
                      aria-label={`${playlist.name} 삭제`}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </li>
              )
            })}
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
                disabled={!newName.trim() || createMutation.isPending}
              >
                {createMutation.isPending ? '만드는 중...' : '만들기'}
              </button>
              <button {...stylex.props(s.cancelBtn)} onClick={handleCancel}>취소</button>
            </div>
          </div>
        )}

        <button {...stylex.props(s.logoutBtn)} onClick={handleLogout}>로그아웃</button>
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

function PlusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 5h14M8 5V3h4v2M6 5l1 12h6l1-12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
