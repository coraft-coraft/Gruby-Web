import { queryOptions } from '@tanstack/react-query'
import { digSimilarTracks } from '../api/digApi'

export const digQueries = {
  all: () => ['dig'] as const,

  similar: (trackId: string) =>
    queryOptions({
      queryKey: [...digQueries.all(), trackId],
      queryFn: () => digSimilarTracks(trackId),
    }),
}
