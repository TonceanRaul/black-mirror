import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";

export function useAvailableSlots(
  barberId: number | null,
  date: string | null,
) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<string[]>({
    queryKey: ["available-slots", barberId, date],
    queryFn: async () => {
      if (!actor || !barberId || !date) return [];
      return actor.getAvailableSlots(BigInt(barberId), date);
    },
    enabled: !!actor && !isFetching && !!barberId && !!date,
    staleTime: 0,
  });
}
