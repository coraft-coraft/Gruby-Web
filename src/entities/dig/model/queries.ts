import { infiniteQueryOptions } from '@tanstack/react-query'
import { digSimilarTracks, type DigPage } from '../api/digApi'

export const digQueries = {
  all: () => ['dig'] as const,

  similar: (trackId: string) =>
    infiniteQueryOptions({
      queryKey: [...digQueries.all(), trackId],
      queryFn: ({ pageParam }) => digSimilarTracks(trackId, pageParam),
      initialPageParam: 0,
      getNextPageParam: (lastPage: DigPage) => lastPage.nextOffset ?? undefined,
    }),
}
