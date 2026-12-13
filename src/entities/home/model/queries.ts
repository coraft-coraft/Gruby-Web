import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query'
import { getGenres, getGenreTracks, searchTracks } from '../api/homeApi'
import type { TrackPage } from './types'

const TRACK_CACHE_TIME = 60 * 60 * 1000

const trackCacheOptions = {
  staleTime: TRACK_CACHE_TIME,
  gcTime: TRACK_CACHE_TIME,
  refetchOnMount: false,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
} as const

function getNextOffset(lastPage: TrackPage): number | undefined {
  const next = lastPage.offset + lastPage.limit
  return next < lastPage.total ? next : undefined
}

export const homeQueries = {
  all: () => ['tracks'] as const,

  genres: () =>
    queryOptions({
      queryKey: [...homeQueries.all(), 'genres'],
      queryFn: getGenres,
      ...trackCacheOptions,
    }),

  genreTracks: (genreId: string) =>
    infiniteQueryOptions({
      queryKey: [...homeQueries.all(), 'genre', genreId],
      queryFn: ({ pageParam }) => getGenreTracks(genreId, pageParam),
      initialPageParam: 0,
      getNextPageParam: getNextOffset,
      ...trackCacheOptions,
    }),

  search: (q: string) =>
    infiniteQueryOptions({
      queryKey: [...homeQueries.all(), 'search', q],
      queryFn: ({ pageParam }) => searchTracks(q, pageParam),
      initialPageParam: 0,
      getNextPageParam: getNextOffset,
      ...trackCacheOptions,
    }),
}
