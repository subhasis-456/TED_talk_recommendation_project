import { queryOptions } from "@tanstack/react-query";

import { getRecommendations, getTalk, getTalks } from "./client";

export const talksQueryOptions = () =>
  queryOptions({ queryKey: ["talks"], queryFn: getTalks, staleTime: 5 * 60_000 });

export const talkQueryOptions = (talkId: string) =>
  queryOptions({
    queryKey: ["talks", talkId],
    queryFn: () => getTalk(talkId),
    staleTime: 5 * 60_000,
  });

export const recommendationsQueryOptions = (talkId: string, k = 5) =>
  queryOptions({
    queryKey: ["recommendations", talkId, k],
    queryFn: () => getRecommendations(talkId, k),
    staleTime: 5 * 60_000,
  });
